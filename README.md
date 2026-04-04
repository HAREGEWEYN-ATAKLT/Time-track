**TimeTrack: Smart Time Management System**

TimeTrack is a modern, AI-powered task management application designed to help users organize their daily assignments, track productivity, and receive smart suggestions to optimize their workflow.

**Tech Stack**
**Frontend**

Framework: React.js (v18+)

Language: TypeScript

Styling: Tailwind CSS

Animations: Framer Motion

Icons: Lucide React

Routing: React Router Dom

**Backend**

Runtime: Node.js

Framework: Express.js

Language: TypeScript

ORM: Prisma

Database: PostgreSQL (or MongoDB)

Authentication: JSON Web Tokens (JWT) & Bcrypt.js

**Key Features**

Smart Dashboard: A high-level overview of total tasks, pending work, and completion rates.

AI-Powered Suggestions: Real-time "Smart Suggestions" that analyze deadlines and priority to tell you what to work on next.

Task Management: Full CRUD (Create, Read, Update, Delete) functionality for assignments.

Priority System: Tasks categorized by High, Medium, and Low priority with visual color coding.

Responsive Design: Fully optimized for Mobile, Tablet, and Desktop views.

Secure Auth: User registration and login with protected route middleware.

📁 **Project Structure**
code
Text
download
content_copy
expand_less
├── frontend/                # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/      # Reusable UI components (Logo, Button, etc.)
│   │   ├── pages/           # Dashboard, Register, Login
│   │   └── assets/          # Global styles and images
├── backend/                 # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── controllers/     # Route logic (Auth, Tasks)
│   │   ├── middleware/      # Auth protection & Error handling
│   │   ├── routes/          # API Endpoint definitions
│   │   └── index.ts         # Server entry point
│   ├── prisma/              # Database Schema
│   └── .env                 # Environment variables (Database URL, JWT Secret)
**Getting Started**
Prerequisites

Node.js (v16 or higher)

npm or yarn

A database instance (PostgreSQL or MongoDB)

1. Backend Setup

Navigate to the backend folder: cd backend

Install dependencies: npm install

Configure your .env file:

code
Env
download
content_copy
expand_less
DATABASE_URL="your_database_url"
JWT_SECRET="your_super_secret_key"
PORT=5000

Run database migrations: npx prisma migrate dev

Start the development server: npm run dev

2. Frontend Setup

Navigate to the frontend folder: cd frontend

Install dependencies: npm install

Start the development server: npm run dev

Open http://localhost:5173 in your browser.

**API Endpoints (Preview)**
Method	Endpoint	Description	Auth Required
POST	/api/auth/register	Register a new user	No
POST	/api/auth/login	Login and get JWT	No
GET	/api/tasks	Get all user tasks	Yes
POST	/api/tasks	Create a new task	Yes
PUT	/api/tasks/:id	Update task status	Yes
DELETE	/api/tasks/:id	Remove a task	Yes
**Future Roadmap**

AI Priority Engine: Integration with OpenAI/Gemini to provide deeper productivity insights.

Calendar View: Drag-and-drop task scheduling.

Pomodoro Timer: Built-in focus timer within the dashboard.

Team Collaboration: Shared workspaces for group projects.
