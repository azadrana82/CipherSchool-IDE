# CipherStudio - Browser-based React IDE

A full-stack browser-based React IDE that allows users to write, preview, and save React code projects directly in the browser. Built with Next.js, Node.js/Express, and MongoDB Atlas.

## Features

### 🗂️ File Management
- Create, rename, delete, and organize files/folders
- Sidebar file tree structure displaying all project files
- Support for .js, .jsx, .css, .json, and other file types
- Context menu for file operations

### ✏️ Code Editor
- Monaco Editor (VS Code's open-source editor) integration
- Syntax highlighting for JavaScript, TypeScript, CSS, HTML, JSON, and more
- Line numbers, auto-completion, and IntelliSense
- Tab support for multiple open files
- Custom dark theme matching VS Code

### 🔄 Live Preview
- Sandpack React integration for real-time code execution
- Automatic re-rendering on code changes
- Support for React components and imports
- Error handling and display

### 💾 Save & Load Projects
- Save projects to localStorage for temporary storage
- Persistent storage via MongoDB Atlas
- Unique project IDs for sharing and loading
- Automatic backup to localStorage

### 🎨 Modern UI/UX
- Clean, intuitive interface inspired by VS Code
- Resizable panels (sidebar, editor, preview)
- Responsive design for desktop and tablet
- Dark theme with professional styling

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Editor**: Monaco Editor, Sandpack React
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas (with Mongoose)
- **Icons**: Lucide React

## Project Structure

```
cipher-studio/
├── frontend/                 # Next.js frontend application
│   ├── app/
│   │   ├── components/      # React components
│   │   │   ├── IDE.tsx      # Main IDE layout
│   │   │   ├── Header.tsx   # Top header with actions
│   │   │   ├── Sidebar.tsx  # File explorer
│   │   │   ├── Editor.tsx   # Monaco code editor
│   │   │   └── Preview.tsx  # Sandpack preview
│   │   ├── contexts/        # React contexts
│   │   │   └── ProjectContext.tsx
│   │   ├── services/        # API services
│   │   │   └── api.ts
│   │   ├── types/           # TypeScript types
│   │   │   └── index.ts
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Home page
│   ├── package.json
│   ├── tailwind.config.js
│   └── next.config.js
├── backend/                 # Express.js backend API
│   ├── server.js           # Main server file
│   ├── package.json
│   └── .env.example        # Environment variables template
├── package.json            # Root package.json for scripts
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- MongoDB Atlas account (optional, app works with localStorage)

### Installation

1. **Clone and install dependencies:**
```bash
git clone <repository-url>
cd cipher-studio
npm run install:all
```

2. **Set up environment variables:**
```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB Atlas connection string
```

3. **Start the development servers:**
```bash
# From the root directory
npm run dev
```

This will start:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### MongoDB Setup (Optional)

1. Create a MongoDB Atlas account at https://www.mongodb.com/atlas
2. Create a new cluster and database
3. Get your connection string
4. Add it to `backend/.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cipherstudio?retryWrites=true&w=majority
```

**Note**: The application works without MongoDB - projects will be saved to localStorage only.

## Usage

### Creating and Managing Files
1. Use the "+" button in the file explorer to create new files
2. Right-click on files for rename/delete options
3. Click on files to open them in the editor

### Writing Code
1. Select a file from the explorer
2. Write your React code in the Monaco editor
3. See live preview updates in the right panel

### Saving Projects
1. Click "Save" in the header
2. Enter a project name
3. Copy the generated project ID for later loading

### Loading Projects
1. Click "Load" in the header
2. Enter a project ID or leave empty for localStorage
3. Your project files will be restored

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

## Development

### Frontend Development
```bash
cd frontend
npm run dev
```

### Backend Development
```bash
cd backend
npm run dev
```

### Building for Production
```bash
cd frontend
npm run build
```

## Architecture

### Frontend Architecture
- **Next.js App Router**: Modern React framework with app directory
- **Context API**: Global state management for project data
- **Monaco Editor**: Professional code editing experience
- **Sandpack**: Secure code execution and preview
- **Tailwind CSS**: Utility-first styling

### Backend Architecture
- **Express.js**: RESTful API server
- **Mongoose**: MongoDB object modeling
- **CORS**: Cross-origin resource sharing
- **Error Handling**: Comprehensive error management

### Data Flow
1. User interactions trigger context actions
2. Context updates local state and calls API
3. API persists data to MongoDB
4. Real-time preview updates via Sandpack
5. File changes sync between editor and preview

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.