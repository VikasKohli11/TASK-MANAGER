# Team Task Manager

A full-stack Team Task Manager application where users can create projects, assign tasks, manage teams, and track project progress with role-based access control.


# 🌐 Live Demo

Frontend Live URL:  
https://task-manager-production-7eae.up.railway.app/


## 🚀 Features

### 🔐 Authentication
- User Signup & Login
- JWT-based Authentication
- Protected Routes

### 👥 Role-Based Access
- Admin and Member roles
- Admin can create/manage projects and tasks
- Members can update assigned tasks

### 📁 Project Management
- Create projects
- View project details
- Team collaboration

### ✅ Task Management
- Create tasks
- Assign tasks to members
- Update task status
- Track progress

### 📊 Dashboard
- View all tasks
- Task status overview
- Overdue task tracking

---

# 🛠️ Tech Stack

## Frontend
- React.js
- Vite
- React Router
- Axios
- Context API

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

---

# 📂 Project Structure

```bash
TASK-MANAGER/
│
├── client/          # Frontend
├── server/          # Backend
│
├── README.md
└── package.json
```

---

# ⚙️ Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/VikasKohli11/TASK-MANAGER.git
cd TASK-MANAGER
```

---

# 🔧 Backend Setup

## Install Dependencies

```bash
cd server
npm install
```

## Create `.env`

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
```

## Start Backend

```bash
npm run dev
```

---

# 💻 Frontend Setup

## Install Dependencies

```bash
cd client
npm install
```

## Create `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

## Start Frontend

```bash
npm run dev
```

---

# 🌐 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |

---

## Projects

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/projects | Get All Projects |
| POST | /api/projects | Create Project |
| GET | /api/projects/:id | Get Single Project |

---

## Tasks

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks/project/:id | Get Project Tasks |
| POST | /api/tasks/project/:id | Create Task |
| PUT | /api/tasks/:taskId/status | Update Task Status |

---

# 🔐 Role-Based Access

## Admin
- Create projects
- Create tasks
- Assign tasks
- Manage teams

## Member
- View assigned tasks
- Update task status

# 🧠 Learning Outcomes

- Full-stack development
- REST API design
- Authentication & Authorization
- MongoDB relationships
- State management
- Deployment

---

