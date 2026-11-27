# 📋 Task Manager (MERN Stack)

A full-stack Kanban-style task manager built with the MERN stack. Users can register, log in, and manage their own tasks across three columns: **To Do**, **In Progress**, and **Done**.

🔗 **Live Demo:** https://client-nine-ecru-24.vercel.app

> **Note:** This project was built in one day with a focus on learning how the frontend and backend work together (REST API, authentication, CORS, deployment). The UI design is intentionally minimal and will be improved in a future iteration.

## ✨ Features

- User registration and login with **JWT** authentication and **bcrypt** password hashing
- Create, edit, and delete tasks
- Kanban board with three columns (To Do / In Progress / Done)
- Move tasks between columns
- Priority levels (low, medium, high) and due dates
- Filter tasks by priority
- Protected routes: each user can only access their own tasks

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React (Vite), React Router, Axios, Tailwind CSS |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Auth | JSON Web Tokens, bcryptjs |
| Deployment | Vercel (frontend and backend) |

## 📁 Project Structure

```
TaskManger/
├── client/                # React frontend
│   └── src/
│       ├── components/    # TaskCard, TaskForm, ProtectedRoute
│       ├── context/       # AuthContext
│       ├── pages/         # Login, Register, Dashboard
│       └── api.js         # Axios instance
└── server/                # Express backend
    ├── middleware/        # JWT auth middleware
    ├── models/            # User, Task
    ├── routes/            # auth, tasks
    └── index.js
```

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create a new account |
| POST | `/api/auth/login` | Log in and receive a token |

### Tasks (require `Authorization: Bearer <token>`)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks of the logged-in user |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## 🚀 Getting Started (Local)

### Prerequisites
- Node.js 18+
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1. Clone the repo
```bash
git clone https://github.com/[YOUR_USERNAME]/[YOUR_REPO].git
cd [YOUR_REPO]
```

### 2. Set up the server
```bash
cd server
npm install
```

Create a `.env` file inside `server/`:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
```

Run the server:
```bash
npm run dev
```

### 3. Set up the client
```bash
cd ../client
npm install
npm run dev
```

(Optional) Create a `.env` file inside `client/` to point to a different API:
```
VITE_API_URL=http://localhost:5000/api
```

The app will be available at `http://localhost:5173`.

## 🌐 Deployment

Both the frontend and backend are deployed on **Vercel** as separate projects from the same repository:

- **Backend:** root directory `server`, with `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` environment variables
- **Frontend:** root directory `client`, with the `VITE_API_URL` environment variable

## 📚 What I Learned

- How a React frontend communicates with an Express REST API
- JWT authentication flow across client and server
- Configuring CORS and environment variables across two deployments
- Running an Express app as serverless functions on Vercel
- Troubleshooting MongoDB Atlas connection issues (DNS, network access)

## 🔮 Future Improvements

- [ ] UI/UX redesign
- [ ] Drag & drop between columns
- [ ] Real-time updates
- [ ] Task search and sorting
- [ ] Input validation and rate limiting

