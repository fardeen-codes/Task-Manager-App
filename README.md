# TaskFlow — Intern Assignment

A minimal, full-stack task manager built with **React**, **Node/Express**, and **MongoDB**. Users can register, log in, and manage tasks across three Kanban-style stages: **Todo**, **In Progress**, and **Done**.

---

## Live Links

| Layer | URL |
|-------|-----|
| Frontend | _Add your Vercel/Netlify URL here_ |
| Backend | _Add your Render/Railway URL here (optional)_ |

---

## Features

### Auth
- Register with name, email, password
- Login with JWT-based authentication (token stored in localStorage)
- Protected routes — unauthenticated users are redirected to `/login`
- Persistent sessions via JWT (7-day expiry)

### Tasks
- Create tasks with title, description, stage, and priority
- Edit any task inline via modal
- Delete tasks with a confirmation dialog
- Move tasks between stages (Todo → In Progress → Done) with quick-action buttons
- Tasks are scoped per user — users only see their own data

### UI
- Kanban board layout with three columns
- Stats bar showing task counts per stage
- Loading skeletons while fetching data
- Error banners with retry option
- Responsive — works on mobile, tablet, and desktop
- Confirmation dialog before destructive actions

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios, Vite |
| Backend | Node.js, Express 4 |
| Database | MongoDB with Mongoose ODM |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Styling | Pure CSS with CSS custom properties |

---

## Project Structure

```
taskflow/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── middleware/
│   │   └── auth.js            # JWT protect middleware
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── Task.js            # Task schema
│   ├── routes/
│   │   ├── auth.js            # /api/auth endpoints
│   │   └── tasks.js           # /api/tasks endpoints
│   ├── server.js              # Express entry
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── index.js       # Axios instance + API functions
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── KanbanColumn.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskModal.jsx
│   │   │   └── ConfirmDialog.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx # Global auth state
│   │   ├── hooks/
│   │   │   └── useTasks.js    # Task CRUD + state
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   └── DashboardPage.jsx
│   │   ├── App.jsx            # Routing
│   │   ├── main.jsx
│   │   └── index.css
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login, returns JWT |
| GET | `/api/auth/me` | Get current user (protected) |

### Tasks (all protected — requires `Authorization: Bearer <token>`)
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/tasks` | Get all tasks for user |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

---

## Local Development

### Prerequisites
- Node.js ≥ 18
- MongoDB running locally (or a MongoDB Atlas URI)

### 1. Clone & install

```bash
git clone <your-repo-url>
cd taskflow
npm run install:all
```

### 2. Configure backend

```bash
cd backend
cp .env.example .env
# Edit .env — set MONGO_URI and JWT_SECRET
```

### 3. Configure frontend

```bash
cd frontend
cp .env.example .env
# Set VITE_API_URL=http://localhost:5000/api
```

### 4. Run both servers

```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

Frontend runs at `http://localhost:5173`, backend at `http://localhost:5000`.

---

## Deployment

### Frontend → Vercel (recommended)

1. Push repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → select repo
3. Set **Root Directory** to `frontend`
4. Add env var: `VITE_API_URL=https://your-backend.onrender.com/api`
5. Deploy

### Backend → Render

1. Go to [render.com](https://render.com) → New Web Service
2. Connect repo, set **Root Directory** to `backend`
3. Build command: `npm install`
4. Start command: `node server.js`
5. Add env vars: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`

### Backend → Railway

1. Go to [railway.app](https://railway.app) → New Project
2. Deploy from GitHub, set root to `backend`
3. Add env vars and provision MongoDB plugin

---

## Assumptions & Tradeoffs

| Decision | Rationale |
|----------|-----------|
| **JWT in localStorage** | Simple to implement; acceptable for this scope. In production, httpOnly cookies are safer. |
| **No drag-and-drop** | Out of scope for internship assignment; quick-action stage buttons provide the same UX with less complexity. |
| **Optimistic updates not used** | State is updated only after the server confirms — safer and simpler to reason about. |
| **Single-file CSS** | Keeps things simple for a project of this scope; component-level CSS modules would be used at scale. |
| **No pagination** | Tasks per user are expected to be manageable in volume; pagination can be added when needed. |
| **bcryptjs cost factor = 12** | Secure default; slightly slower on low-powered servers but negligible at this scale. |

---

## Tools Used

> **Note:** AI assistance (Claude) was used during development. As per the assignment rules, the backend is therefore implemented and mandatory.

---

## Author

Built as part of an intern assignment submission.
