# TaskFlow — Mini Task Manager

A full-stack task manager app built with React (frontend) and Node.js + Express (backend).

Live Demo: [Frontend](https://your-app.vercel.app) | [Backend](https://your-app.onrender.com)

---

## How to Run Locally

### 1. Clone the repo
git clone https://github.com/your-username/zoradev-task.git
cd zoradev-task

### 2. Run the Backend
cd backend
npm install
node index.js
Backend runs on: http://localhost:5000

### 3. Run the Frontend
Open a new terminal:
cd frontend
npm install
npm run dev
Frontend runs on: http://localhost:5174

---

## Folder Structure

zoradev-task/
├── backend/
│   ├── index.js         # Express server — all 3 API endpoints
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx         # React entry point
│       ├── App.jsx          # Main component, all state logic
│       ├── api.js           # All API calls in one place
│       ├── index.css        # Global styles
│       └── components/
│           ├── TaskInput.jsx  # Input field + Add button
│           └── TaskList.jsx   # Task list + delete + toggle
└── README.md

---

## API Endpoints

| Method | Endpoint         | Description        |
|--------|------------------|--------------------|
| GET    | /tasks           | Get all tasks      |
| POST   | /tasks           | Create a new task  |
| DELETE | /tasks/:id       | Delete a task      |
| PATCH  | /tasks/:id/toggle| Toggle complete    |

---

## Assumptions & Decisions

- Used in-memory storage (plain JS array) as required — no database
- Used Vite instead of Create React App — faster, cleaner, modern
- All API calls are in one file (api.js) for clean separation
- Bonus feature included: toggle task complete/incomplete
- CORS enabled on backend so frontend can communicate freely

---

## Tech Stack

- Frontend: React 18, Vite
- Backend: Node.js, Express
- Deployment: Vercel (frontend), Render (backend)