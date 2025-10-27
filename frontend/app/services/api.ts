import axios from 'axios'
import { Project, FileNode } from '../types'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface CreateProjectRequest {
  name: string
  files: FileNode[]
}

export interface UpdateProjectRequest {
  name: string
  files: FileNode[]
}

export const projectAPI = {
  // Get all projects
  getProjects: async (): Promise<Project[]> => {
    try {
      const response = await api.get('/projects')
      return response.data
    } catch (error) {
      console.error('Failed to fetch projects:', error)
      throw new Error('Failed to fetch projects')
    }
  },

  // Get project by ID
  getProject: async (id: string): Promise<Project> => {
    try {
      const response = await api.get(`/projects/${id}`)
      return response.data
    } catch (error) {
      console.error('Failed to fetch project:', error)
      throw new Error('Failed to fetch project')
    }
  },

  // Create new project
  createProject: async (data: CreateProjectRequest): Promise<{ id: string }> => {
    try {
      const response = await api.post('/projects', data)
      return response.data
    } catch (error) {
      console.error('Failed to create project:', error)
      throw new Error('Failed to create project')
    }
  },

  // Update project
  updateProject: async (id: string, data: UpdateProjectRequest): Promise<void> => {
    try {
      await api.put(`/projects/${id}`, data)
    } catch (error) {
      console.error('Failed to update project:', error)
      throw new Error('Failed to update project')
    }
  },

  // Delete project
  deleteProject: async (id: string): Promise<void> => {
    try {
      await api.delete(`/projects/${id}`)
    } catch (error) {
      console.error('Failed to delete project:', error)
      throw new Error('Failed to delete project')
    }
  },

  // Health check
  healthCheck: async (): Promise<{ status: string; message: string }> => {
    try {
      const response = await api.get('/health')
      return response.data
    } catch (error) {
      console.error('Health check failed:', error)
      throw new Error('API is not available')
    }
  },
}

export default api