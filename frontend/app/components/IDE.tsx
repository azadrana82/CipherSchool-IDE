'use client'

import { useState } from 'react'
import Sidebar from './Sidebar'
import Editor from './Editor'
import Preview from './Preview'
import Header from './Header'
import { useProject } from '../contexts/ProjectContext'

export default function IDE() {
  const [sidebarWidth, setSidebarWidth] = useState(250)
  const [previewWidth, setPreviewWidth] = useState(400)
  const { state } = useProject()

  return (
    <div className="flex flex-col h-screen bg-editor-bg">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div 
          className="bg-sidebar-bg border-r border-border-color flex-shrink-0"
          style={{ width: sidebarWidth }}
        >
          <Sidebar />
        </div>

        {/* Resize handle for sidebar */}
        <div 
          className="w-1 bg-border-color cursor-col-resize hover:bg-blue-500 transition-colors"
          onMouseDown={(e) => {
            const startX = e.clientX
            const startWidth = sidebarWidth

            const handleMouseMove = (e: MouseEvent) => {
              const newWidth = Math.max(200, Math.min(500, startWidth + (e.clientX - startX)))
              setSidebarWidth(newWidth)
            }

            const handleMouseUp = () => {
              document.removeEventListener('mousemove', handleMouseMove)
              document.removeEventListener('mouseup', handleMouseUp)
            }

            document.addEventListener('mousemove', handleMouseMove)
            document.addEventListener('mouseup', handleMouseUp)
          }}
        />

        {/* Editor */}
        <div className="flex-1 flex flex-col min-w-0">
          <Editor />
        </div>

        {/* Resize handle for preview */}
        <div 
          className="w-1 bg-border-color cursor-col-resize hover:bg-blue-500 transition-colors"
          onMouseDown={(e) => {
            const startX = e.clientX
            const startWidth = previewWidth

            const handleMouseMove = (e: MouseEvent) => {
              const newWidth = Math.max(300, Math.min(800, startWidth - (e.clientX - startX)))
              setPreviewWidth(newWidth)
            }

            const handleMouseUp = () => {
              document.removeEventListener('mousemove', handleMouseMove)
              document.removeEventListener('mouseup', handleMouseUp)
            }

            document.addEventListener('mousemove', handleMouseMove)
            document.addEventListener('mouseup', handleMouseUp)
          }}
        />

        {/* Preview */}
        <div 
          className="bg-white flex-shrink-0"
          style={{ width: previewWidth }}
        >
          <Preview />
        </div>
      </div>
    </div>
  )
}