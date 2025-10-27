'use client'

import { useState, useEffect } from 'react'
import IDE from './components/IDE'
import { ProjectProvider } from './contexts/ProjectContext'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-screen bg-editor-bg">
        <div className="text-white">Loading CipherStudio...</div>
      </div>
    )
  }

  return (
    <ProjectProvider>
      <main className="h-screen overflow-hidden">
        <IDE />
      </main>
    </ProjectProvider>
  )
}