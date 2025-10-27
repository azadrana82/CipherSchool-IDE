'use client'

import { useEffect, useRef } from 'react'
import MonacoEditor from '@monaco-editor/react'
import { X } from 'lucide-react'
import { useProject } from '../contexts/ProjectContext'

export default function Editor() {
  const { state, dispatch } = useProject()
  const editorRef = useRef<any>(null)

  const activeTab = state.openTabs.find(tab => tab.id === state.activeFileId)

  const handleEditorDidMount = (editor: any, monaco: any) => {
    editorRef.current = editor
    
    // Configure Monaco Editor
    monaco.editor.defineTheme('cipherstudio-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [],
      colors: {
        'editor.background': '#1e1e1e',
        'editor.foreground': '#d4d4d4',
        'editorLineNumber.foreground': '#858585',
        'editor.selectionBackground': '#264f78',
        'editor.inactiveSelectionBackground': '#3a3d41',
      }
    })
    
    monaco.editor.setTheme('cipherstudio-dark')
  }

  const handleEditorChange = (value: string | undefined) => {
    if (activeTab && value !== undefined) {
      dispatch({
        type: 'UPDATE_FILE_CONTENT',
        payload: { id: activeTab.id, content: value }
      })
    }
  }

  const getLanguage = (filename: string) => {
    const ext = filename.split('.').pop()?.toLowerCase()
    switch (ext) {
      case 'js':
      case 'jsx':
        return 'javascript'
      case 'ts':
      case 'tsx':
        return 'typescript'
      case 'css':
        return 'css'
      case 'html':
        return 'html'
      case 'json':
        return 'json'
      case 'md':
        return 'markdown'
      default:
        return 'plaintext'
    }
  }

  const handleTabClick = (tabId: string) => {
    dispatch({ type: 'SET_ACTIVE_FILE', payload: tabId })
  }

  const handleTabClose = (e: React.MouseEvent, tabId: string) => {
    e.stopPropagation()
    dispatch({ type: 'CLOSE_TAB', payload: tabId })
  }

  return (
    <div className="flex flex-col h-full">
      {/* Tabs */}
      <div className="flex bg-tab-bg border-b border-border-color overflow-x-auto">
        {state.openTabs.map(tab => (
          <div
            key={tab.id}
            className={`flex items-center px-3 py-2 border-r border-border-color cursor-pointer min-w-0 ${
              tab.id === state.activeFileId
                ? 'bg-editor-bg text-white'
                : 'bg-tab-bg text-gray-300 hover:bg-gray-700'
            }`}
            onClick={() => handleTabClick(tab.id)}
          >
            <span className="text-sm truncate mr-2">
              {tab.name}
              {tab.isDirty && <span className="ml-1 text-orange-400">•</span>}
            </span>
            <button
              onClick={(e) => handleTabClose(e, tab.id)}
              className="p-1 hover:bg-gray-600 rounded"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>

      {/* Editor */}
      <div className="flex-1">
        {activeTab ? (
          <MonacoEditor
            height="100%"
            language={getLanguage(activeTab.name)}
            value={activeTab.content}
            onChange={handleEditorChange}
            onMount={handleEditorDidMount}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'on',
              roundedSelection: false,
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 2,
              insertSpaces: true,
              wordWrap: 'on',
              theme: 'cipherstudio-dark'
            }}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <div className="text-center">
              <h3 className="text-lg mb-2">Welcome to CipherStudio</h3>
              <p>Select a file from the explorer to start editing</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}