'use client'

import { Save, FolderOpen, Plus, Settings } from 'lucide-react'
import { useProject } from '../contexts/ProjectContext'

export default function Header() {
  const { saveProject, loadProject, createNewProject, currentProjectId } = useProject()

  const handleSave = async () => {
    try {
      const projectName = prompt('Enter project name:', 'My Project')
      if (projectName) {
        const savedProjectId = await saveProject(projectName)
        if (savedProjectId) {
          alert(`Project saved with ID: ${savedProjectId}`)
        } else {
          alert('Project saved to localStorage only (database unavailable)')
        }
      }
    } catch (error) {
      alert('Failed to save project: ' + error.message)
    }
  }

  const handleLoad = async () => {
    try {
      const projectId = prompt('Enter project ID (leave empty for localStorage):')
      if (projectId !== null) {
        await loadProject(projectId || 'localStorage')
        alert('Project loaded successfully!')
      }
    } catch (error) {
      alert('Failed to load project: ' + error.message)
    }
  }

  const handleNew = () => {
    if (confirm('Create a new project? Unsaved changes will be lost.')) {
      createNewProject()
    }
  }

  return (
    <header className="bg-tab-bg border-b border-border-color px-4 py-2 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-bold text-white">CipherStudio</h1>
        {currentProjectId && (
          <span className="text-sm text-gray-400">Project: {currentProjectId}</span>
        )}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleNew}
            className="flex items-center space-x-1 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition-colors"
          >
            <Plus size={16} />
            <span>New</span>
          </button>
          <button
            onClick={handleLoad}
            className="flex items-center space-x-1 px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white rounded text-sm transition-colors"
          >
            <FolderOpen size={16} />
            <span>Load</span>
          </button>
          <button
            onClick={handleSave}
            className="flex items-center space-x-1 px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-sm transition-colors"
          >
            <Save size={16} />
            <span>Save</span>
          </button>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <button className="p-2 hover:bg-gray-700 rounded transition-colors">
          <Settings size={16} className="text-gray-400" />
        </button>
      </div>
    </header>
  )
}