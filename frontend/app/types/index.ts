export interface FileNode {
  id: string
  name: string
  type: 'file' | 'folder'
  content?: string
  children?: FileNode[]
  parent?: string
}

export interface Project {
  id: string
  name: string
  files: FileNode[]
  createdAt: Date
  updatedAt: Date
}

export interface Tab {
  id: string
  name: string
  content: string
  isDirty: boolean
}

export interface EditorState {
  activeFileId: string | null
  openTabs: Tab[]
  files: FileNode[]
}