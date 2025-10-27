'use client'

import { useState } from 'react'
import { 
  File, 
  Folder, 
  FolderOpen, 
  Plus, 
  MoreHorizontal,
  Trash2,
  Edit3
} from 'lucide-react'
import { useProject } from '../contexts/ProjectContext'
import { FileNode } from '../types'

export default function Sidebar() {
  const { state, dispatch } = useProject()
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set())
  const [contextMenu, setContextMenu] = useState<{
    x: number
    y: number
    fileId: string
  } | null>(null)

  const toggleFolder = (folderId: string) => {
    const newExpanded = new Set(expandedFolders)
    if (newExpanded.has(folderId)) {
      newExpanded.delete(folderId)
    } else {
      newExpanded.add(folderId)
    }
    setExpandedFolders(newExpanded)
  }

  const handleFileClick = (fileId: string) => {
    dispatch({ type: 'OPEN_FILE', payload: fileId })
  }

  const handleContextMenu = (e: React.MouseEvent, fileId: string) => {
    e.preventDefault()
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      fileId
    })
  }

  const handleAddFile = () => {
    const name = prompt('Enter file name:')
    if (name) {
      dispatch({ type: 'ADD_FILE', payload: { name } })
    }
    setContextMenu(null)
  }

  const handleAddFolder = () => {
    const name = prompt('Enter folder name:')
    if (name) {
      dispatch({ type: 'ADD_FOLDER', payload: { name } })
    }
    setContextMenu(null)
  }

  const handleRename = () => {
    if (!contextMenu) return
    const file = state.files.find(f => f.id === contextMenu.fileId)
    if (!file) return
    
    const newName = prompt('Enter new name:', file.name)
    if (newName && newName !== file.name) {
      dispatch({ type: 'RENAME_FILE', payload: { id: file.id, name: newName } })
    }
    setContextMenu(null)
  }

  const handleDelete = () => {
    if (!contextMenu) return
    const file = state.files.find(f => f.id === contextMenu.fileId)
    if (!file) return
    
    if (confirm(`Delete ${file.name}?`)) {
      dispatch({ type: 'DELETE_FILE', payload: contextMenu.fileId })
    }
    setContextMenu(null)
  }

  const renderFileNode = (file: FileNode, depth = 0) => {
    const isExpanded = expandedFolders.has(file.id)
    const isActive = state.activeFileId === file.id

    return (
      <div key={file.id}>
        <div
          className={`flex items-center px-2 py-1 cursor-pointer hover:bg-gray-700 ${
            isActive ? 'bg-blue-600' : ''
          }`}
          style={{ paddingLeft: `${8 + depth * 16}px` }}
          onClick={() => {
            if (file.type === 'folder') {
              toggleFolder(file.id)
            } else {
              handleFileClick(file.id)
            }
          }}
          onContextMenu={(e) => handleContextMenu(e, file.id)}
        >
          {file.type === 'folder' ? (
            isExpanded ? (
              <FolderOpen size={16} className="mr-2 text-blue-400" />
            ) : (
              <Folder size={16} className="mr-2 text-blue-400" />
            )
          ) : (
            <File size={16} className="mr-2 text-gray-400" />
          )}
          <span className="text-sm text-white truncate">{file.name}</span>
        </div>
        
        {file.type === 'folder' && isExpanded && file.children && (
          <div>
            {file.children.map(child => renderFileNode(child, depth + 1))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-3 border-b border-border-color">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">EXPLORER</h2>
          <div className="flex space-x-1">
            <button
              onClick={handleAddFile}
              className="p-1 hover:bg-gray-700 rounded"
              title="New File"
            >
              <Plus size={14} className="text-gray-400" />
            </button>
            <button
              onClick={handleAddFolder}
              className="p-1 hover:bg-gray-700 rounded"
              title="New Folder"
            >
              <Folder size={14} className="text-gray-400" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {state.files.map(file => renderFileNode(file))}
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setContextMenu(null)}
          />
          <div
            className="fixed z-50 bg-gray-800 border border-gray-600 rounded shadow-lg py-1 min-w-[120px]"
            style={{
              left: contextMenu.x,
              top: contextMenu.y
            }}
          >
            <button
              onClick={handleRename}
              className="w-full px-3 py-1 text-left text-sm text-white hover:bg-gray-700 flex items-center"
            >
              <Edit3 size={14} className="mr-2" />
              Rename
            </button>
            <button
              onClick={handleDelete}
              className="w-full px-3 py-1 text-left text-sm text-red-400 hover:bg-gray-700 flex items-center"
            >
              <Trash2 size={14} className="mr-2" />
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  )
}