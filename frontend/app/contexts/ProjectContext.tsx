'use client'

import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { FileNode, Tab, EditorState } from '../types'
import { projectAPI } from '../services/api'
import { v4 as uuidv4 } from 'uuid'

interface ProjectContextType {
  state: EditorState
  dispatch: React.Dispatch<ProjectAction>
  saveProject: (projectName?: string) => Promise<string | null>
  loadProject: (projectId: string) => Promise<void>
  createNewProject: () => void
  currentProjectId: string | null
}

type ProjectAction =
  | { type: 'SET_FILES'; payload: FileNode[] }
  | { type: 'ADD_FILE'; payload: { name: string; parentId?: string } }
  | { type: 'ADD_FOLDER'; payload: { name: string; parentId?: string } }
  | { type: 'DELETE_FILE'; payload: string }
  | { type: 'RENAME_FILE'; payload: { id: string; name: string } }
  | { type: 'UPDATE_FILE_CONTENT'; payload: { id: string; content: string } }
  | { type: 'OPEN_FILE'; payload: string }
  | { type: 'CLOSE_TAB'; payload: string }
  | { type: 'SET_ACTIVE_FILE'; payload: string }
  | { type: 'MARK_TAB_DIRTY'; payload: { id: string; isDirty: boolean } }

const initialState: EditorState = {
  activeFileId: null,
  openTabs: [],
  files: [
    {
      id: 'app-js',
      name: 'App.js',
      type: 'file',
      content: `import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to CipherStudio</h1>
        <p>Start editing to see your changes live!</p>
      </header>
    </div>
  );
}

export default App;`
    },
    {
      id: 'app-css',
      name: 'App.css',
      type: 'file',
      content: `.App {
  text-align: center;
}

.App-header {
  background-color: #282c34;
  padding: 20px;
  color: white;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: calc(10px + 2vmin);
}

h1 {
  margin-bottom: 20px;
}

p {
  font-size: 18px;
}`
    },
    {
      id: 'index-js',
      name: 'index.js',
      type: 'file',
      content: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);`
    }
  ]
}

function projectReducer(state: EditorState, action: ProjectAction): EditorState {
  switch (action.type) {
    case 'SET_FILES':
      return { ...state, files: action.payload }
    
    case 'ADD_FILE': {
      const newFile: FileNode = {
        id: uuidv4(),
        name: action.payload.name,
        type: 'file',
        content: '',
        parent: action.payload.parentId
      }
      return { ...state, files: [...state.files, newFile] }
    }
    
    case 'ADD_FOLDER': {
      const newFolder: FileNode = {
        id: uuidv4(),
        name: action.payload.name,
        type: 'folder',
        children: [],
        parent: action.payload.parentId
      }
      return { ...state, files: [...state.files, newFolder] }
    }
    
    case 'DELETE_FILE': {
      const updatedFiles = state.files.filter(file => file.id !== action.payload)
      const updatedTabs = state.openTabs.filter(tab => tab.id !== action.payload)
      const newActiveFileId = state.activeFileId === action.payload 
        ? (updatedTabs.length > 0 ? updatedTabs[0].id : null)
        : state.activeFileId
      
      return {
        ...state,
        files: updatedFiles,
        openTabs: updatedTabs,
        activeFileId: newActiveFileId
      }
    }
    
    case 'RENAME_FILE': {
      const updatedFiles = state.files.map(file =>
        file.id === action.payload.id ? { ...file, name: action.payload.name } : file
      )
      const updatedTabs = state.openTabs.map(tab =>
        tab.id === action.payload.id ? { ...tab, name: action.payload.name } : tab
      )
      return { ...state, files: updatedFiles, openTabs: updatedTabs }
    }
    
    case 'UPDATE_FILE_CONTENT': {
      const updatedFiles = state.files.map(file =>
        file.id === action.payload.id ? { ...file, content: action.payload.content } : file
      )
      const updatedTabs = state.openTabs.map(tab =>
        tab.id === action.payload.id ? { ...tab, content: action.payload.content, isDirty: true } : tab
      )
      return { ...state, files: updatedFiles, openTabs: updatedTabs }
    }
    
    case 'OPEN_FILE': {
      const file = state.files.find(f => f.id === action.payload)
      if (!file || file.type !== 'file') return state
      
      const existingTab = state.openTabs.find(tab => tab.id === action.payload)
      if (existingTab) {
        return { ...state, activeFileId: action.payload }
      }
      
      const newTab: Tab = {
        id: file.id,
        name: file.name,
        content: file.content || '',
        isDirty: false
      }
      
      return {
        ...state,
        openTabs: [...state.openTabs, newTab],
        activeFileId: action.payload
      }
    }
    
    case 'CLOSE_TAB': {
      const updatedTabs = state.openTabs.filter(tab => tab.id !== action.payload)
      const newActiveFileId = state.activeFileId === action.payload 
        ? (updatedTabs.length > 0 ? updatedTabs[0].id : null)
        : state.activeFileId
      
      return {
        ...state,
        openTabs: updatedTabs,
        activeFileId: newActiveFileId
      }
    }
    
    case 'SET_ACTIVE_FILE':
      return { ...state, activeFileId: action.payload }
    
    case 'MARK_TAB_DIRTY': {
      const updatedTabs = state.openTabs.map(tab =>
        tab.id === action.payload.id ? { ...tab, isDirty: action.payload.isDirty } : tab
      )
      return { ...state, openTabs: updatedTabs }
    }
    
    default:
      return state
  }
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined)

export function ProjectProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(projectReducer, initialState)
  const [currentProjectId, setCurrentProjectId] = React.useState<string | null>(null)

  const saveProject = async (projectName = 'My Project'): Promise<string | null> => {
    try {
      const projectData = {
        name: projectName,
        files: state.files
      }
      
      // Always save to localStorage as backup
      localStorage.setItem('cipherstudio-project', JSON.stringify(projectData))
      
      // Try to save to MongoDB via API
      try {
        if (currentProjectId) {
          // Update existing project
          await projectAPI.updateProject(currentProjectId, projectData)
          console.log('Project updated in database')
          return currentProjectId
        } else {
          // Create new project
          const result = await projectAPI.createProject(projectData)
          setCurrentProjectId(result.id)
          console.log('Project saved to database with ID:', result.id)
          return result.id
        }
      } catch (apiError) {
        console.warn('Failed to save to database, saved to localStorage only:', apiError)
        return null
      }
    } catch (error) {
      console.error('Failed to save project:', error)
      throw error
    }
  }

  const loadProject = async (projectId: string) => {
    try {
      if (projectId === 'localStorage') {
        // Load from localStorage
        const savedProject = localStorage.getItem('cipherstudio-project')
        if (savedProject) {
          const projectData = JSON.parse(savedProject)
          dispatch({ type: 'SET_FILES', payload: projectData.files })
          setCurrentProjectId(null)
          console.log('Project loaded from localStorage')
        }
      } else {
        // Load from MongoDB via API
        try {
          const project = await projectAPI.getProject(projectId)
          dispatch({ type: 'SET_FILES', payload: project.files })
          setCurrentProjectId(projectId)
          console.log('Project loaded from database')
        } catch (apiError) {
          console.error('Failed to load from database:', apiError)
          throw new Error('Failed to load project from database')
        }
      }
    } catch (error) {
      console.error('Failed to load project:', error)
      throw error
    }
  }

  const createNewProject = () => {
    dispatch({ type: 'SET_FILES', payload: initialState.files })
    setCurrentProjectId(null)
  }

  return (
    <ProjectContext.Provider value={{
      state,
      dispatch,
      saveProject,
      loadProject,
      createNewProject,
      currentProjectId
    }}>
      {children}
    </ProjectContext.Provider>
  )
}

export function useProject() {
  const context = useContext(ProjectContext)
  if (context === undefined) {
    throw new Error('useProject must be used within a ProjectProvider')
  }
  return context
}