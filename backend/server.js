const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const { v4: uuidv4 } = require('uuid')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json({ limit: '10mb' }))

// MongoDB connection
const connectDB = async () => {
  try {
    if (process.env.MONGODB_URI) {
      await mongoose.connect(process.env.MONGODB_URI)
      console.log('MongoDB connected successfully')
    } else {
      console.log('MongoDB URI not provided, running without database')
    }
  } catch (error) {
    console.error('MongoDB connection error:', error)
    console.log('Running without database connection')
  }
}

// Project Schema
const projectSchema = new mongoose.Schema({
  id: { type: String, unique: true, required: true },
  name: { type: String, required: true },
  files: { type: Array, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
})

const Project = mongoose.model('Project', projectSchema)

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'CipherStudio API is running' })
})

// Get all projects
app.get('/api/projects', async (req, res) => {
  try {
    if (!mongoose.connection.readyState) {
      return res.status(503).json({ error: 'Database not connected' })
    }
    
    const projects = await Project.find().select('id name createdAt updatedAt')
    res.json(projects)
  } catch (error) {
    console.error('Error fetching projects:', error)
    res.status(500).json({ error: 'Failed to fetch projects' })
  }
})

// Get project by ID
app.get('/api/projects/:id', async (req, res) => {
  try {
    if (!mongoose.connection.readyState) {
      return res.status(503).json({ error: 'Database not connected' })
    }
    
    const project = await Project.findOne({ id: req.params.id })
    if (!project) {
      return res.status(404).json({ error: 'Project not found' })
    }
    
    res.json(project)
  } catch (error) {
    console.error('Error fetching project:', error)
    res.status(500).json({ error: 'Failed to fetch project' })
  }
})

// Create new project
app.post('/api/projects', async (req, res) => {
  try {
    if (!mongoose.connection.readyState) {
      return res.status(503).json({ error: 'Database not connected' })
    }
    
    const { name, files } = req.body
    
    if (!name || !files) {
      return res.status(400).json({ error: 'Name and files are required' })
    }
    
    const projectId = uuidv4()
    const project = new Project({
      id: projectId,
      name,
      files,
      createdAt: new Date(),
      updatedAt: new Date()
    })
    
    await project.save()
    res.status(201).json({ id: projectId, message: 'Project created successfully' })
  } catch (error) {
    console.error('Error creating project:', error)
    res.status(500).json({ error: 'Failed to create project' })
  }
})

// Update project
app.put('/api/projects/:id', async (req, res) => {
  try {
    if (!mongoose.connection.readyState) {
      return res.status(503).json({ error: 'Database not connected' })
    }
    
    const { name, files } = req.body
    
    const project = await Project.findOneAndUpdate(
      { id: req.params.id },
      { 
        name, 
        files, 
        updatedAt: new Date() 
      },
      { new: true }
    )
    
    if (!project) {
      return res.status(404).json({ error: 'Project not found' })
    }
    
    res.json({ message: 'Project updated successfully' })
  } catch (error) {
    console.error('Error updating project:', error)
    res.status(500).json({ error: 'Failed to update project' })
  }
})

// Delete project
app.delete('/api/projects/:id', async (req, res) => {
  try {
    if (!mongoose.connection.readyState) {
      return res.status(503).json({ error: 'Database not connected' })
    }
    
    const project = await Project.findOneAndDelete({ id: req.params.id })
    
    if (!project) {
      return res.status(404).json({ error: 'Project not found' })
    }
    
    res.json({ message: 'Project deleted successfully' })
  } catch (error) {
    console.error('Error deleting project:', error)
    res.status(500).json({ error: 'Failed to delete project' })
  }
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// Start server
const startServer = async () => {
  await connectDB()
  
  app.listen(PORT, () => {
    console.log(`CipherStudio API server running on port ${PORT}`)
    console.log(`Health check: http://localhost:${PORT}/api/health`)
  })
}

startServer()