# 🚀 ProjectFlow AI

**An AI-Powered Project Management Platform**

ProjectFlow AI is a full-stack project management application designed to simplify project planning, task organization, and productivity through AI-powered insights and task prioritization.

It helps users manage projects efficiently, organize tasks, generate task suggestions, and gain insights into project progress through an intuitive interface.

## 🌟 Live Demo

- **Frontend:** https://project-flow-ai-eight.vercel.app/
- **Backend API:** https://projectflow-ai-9qov.onrender.com
- **GitHub:** https://github.com/Priyanka011k/ProjectFlow-AI

## ✨ Key Features

- **Project Management:** Create, view, update, and manage projects.
- **Task Management:** Organize and track tasks efficiently.
- **AI Task Generation:** Generate task suggestions based on project requirements.
- **AI Project Insights:** Get AI-assisted insights to understand project progress.
- **Task Prioritization:** Identify and prioritize important tasks.
- **REST API Integration:** Seamless communication between frontend and backend.
- **Responsive UI:** User-friendly interface built with modern frontend technologies.

## 🛠️ Tech Stack

### Frontend
- React.js
- TypeScript
- Vite
- Tailwind CSS
- Zustand
- TanStack Query

### Backend
- Python
- FastAPI
- SQLAlchemy
- REST APIs

### Database
- PostgreSQL

### AI Integration
- OpenAI API
- GPT-4o-mini

### Deployment & Tools
- Git & GitHub
- Vercel (Frontend)
- Render (Backend)

## 🏗️ Architecture

ProjectFlow AI follows a client-server architecture:

1. The React frontend provides the user interface.
2. TanStack Query handles API communication and server-state management.
3. Zustand manages client-side application state.
4. FastAPI handles backend logic and REST API requests.
5. PostgreSQL stores project and task data.
6. AI integrations provide project insights and task prioritization.

## 📂 Core Functionalities

| Module | Description |
|---|---|
| Projects | Project creation and management |
| Tasks | Task organization and tracking |
| AI Task Generation | AI-assisted task suggestions |
| Project Insights | AI-powered project analysis |
| Task Prioritization | Helps identify important tasks |

## ⚙️ Getting Started

### Prerequisites

- Node.js and npm
- Python 3.10+
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Priyanka011k/ProjectFlow-AI.git
cd ProjectFlow-AI
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure your environment variables in a `.env` file:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/projectflow_ai
OPENAI_API_KEY=your_openai_api_key
```

Start the backend server:

```bash
uvicorn main:app --reload
```

Backend API: `http://localhost:8000`

API Documentation: `http://localhost:8000/docs`

### 3. Frontend Setup

Navigate to the frontend directory and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application at `http://localhost:5173`.

*Note: Configure the frontend API base URL to point to your local backend.*

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| CRUD | `/api/projects` | Project management |
| CRUD | `/api/tasks` | Task management |
| POST | `/api/ai/generate-tasks` | Task generation |
| POST | `/api/ai/project-insights` | Generate project insights |

## 🎯 Project Goals

- Simplify project and task management.
- Improve productivity through AI-assisted workflows.
- Provide meaningful insights for better project planning.
- Build a scalable and maintainable full-stack application.

## 👩‍💻 Author

**Priyanka Vishwakarma**

- GitHub: [Priyanka011k](https://github.com/Priyanka011k)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/priyanka-vishwakarma-9b8974280/)

---

⭐ If you find this project interesting, consider giving it a star!

**Built with ❤️ by Priyanka Vishwakarma**
