'use client'

import { useMemo } from 'react'
import { Sandpack } from '@codesandbox/sandpack-react'
import { useProject } from '../contexts/ProjectContext'

export default function Preview() {
  const { state } = useProject()

  const sandpackFiles = useMemo(() => {
    const files: Record<string, string> = {}
    
    state.files.forEach(file => {
      if (file.type === 'file' && file.content !== undefined) {
        // Map file names to Sandpack expected structure
        let filePath = `/${file.name}`
        
        // Handle special cases for React app structure
        if (file.name === 'App.js') {
          filePath = '/App.js'
        } else if (file.name === 'App.css') {
          filePath = '/App.css'
        } else if (file.name === 'index.js') {
          filePath = '/index.js'
        }
        
        files[filePath] = file.content
      }
    })

    // Ensure we have the required files for a React app
    if (!files['/index.js']) {
      files['/index.js'] = `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);`
    }

    if (!files['/App.js']) {
      files['/App.js'] = `import React from 'react';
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
    }

    if (!files['/App.css']) {
      files['/App.css'] = `.App {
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
    }

    return files
  }, [state.files])

  return (
    <div className="h-full flex flex-col">
      <div className="bg-gray-100 px-4 py-2 border-b border-gray-300">
        <h3 className="text-sm font-semibold text-gray-700">Preview</h3>
      </div>
      
      <div className="flex-1">
        <Sandpack
          template="react"
          files={sandpackFiles}
          theme="dark"
          options={{
            showNavigator: false,
            showTabs: false,
            showLineNumbers: false,
            showInlineErrors: true,
            wrapContent: true,
            editorHeight: 0,
            layout: 'preview'
          }}
          customSetup={{
            dependencies: {
              'react': '^18.2.0',
              'react-dom': '^18.2.0'
            }
          }}
        />
      </div>
    </div>
  )
}