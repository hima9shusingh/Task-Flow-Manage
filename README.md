<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=6c63ff&height=200&section=header&text=TaskFlow&fontSize=90&fontAlignY=38&desc=Manage%20%E2%80%A2%20Organize%20%E2%80%A2%20Achieve&descAlignY=65&descAlign=62&fontColor=ffffff" />
</div>

<div align="center">

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socketdotio&logoColor=white)](https://socket.io/)

</div>

<br />

<div align="center">
  <a href="#features">Features</a>
  <span> • </span>
  <a href="#tech-stack">Tech Stack</a>
  <span> • </span>
  <a href="#installation">Installation</a>
  <span> • </span>
  <a href="#api-reference">API Reference</a>
  <span> • </span>
  <a href="#deployment">Deployment</a>
</div>

<br />

> **TaskFlow** is a modern, enterprise-grade Task Management SaaS application. Engineered with a scalable MERN stack, it delivers a frictionless, real-time productivity experience through a premium glassmorphism UI and fluid 60fps animations.

---

## 🚀 Features

- **🛡️ Secure Authentication:** Industry-standard JWT-based auth with encrypted passwords (bcrypt).
- **⚡ Real-Time Synchronization:** Instant updates across all devices via Socket.io. No manual refreshing required.
- **✨ Premium UI/UX:** Dark-mode SaaS aesthetics with Framer Motion micro-interactions, floating glowing orbs, and glassmorphism.
- **📊 Dynamic Dashboard:** Live statistics, progress tracking, and personalized greetings based on timezone.
- **📱 Fully Responsive:** Carefully crafted layouts for Mobile, Tablet, and Desktop architectures.
- **🔍 Task Filtering & Search:** Instantly query tasks by title or filter by execution status (Pending, In-Progress, Completed).

## 📸 Screenshots

| Login & Authentication | Dashboard Overview |
| :---: | :---: |
| <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop" width="400" /> | <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" width="400" /> |

| Task Management Modal | Mobile Experience |
| :---: | :---: |
| <img src="https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=800&auto=format&fit=crop" width="400" /> | <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop" width="400" /> |

*(Note: Replace placeholder images above with actual screenshots from the `/assets/screenshots` folder)*

## 🛠️ Architecture & Tech Stack

**Frontend (Client)**
- **Core:** React.js (v18), Vite
- **Styling:** Tailwind CSS (v3), CSS Modules
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **State & Routing:** Context API, React Router DOM (v6)
- **Utilities:** Axios, Date-fns, React Hot Toast

**Backend (Server)**
- **Core:** Node.js, Express.js
- **Database:** MongoDB, Mongoose ORM
- **Security:** JSON Web Tokens (JWT), bcryptjs
- **Real-Time:** Socket.io
- **Middleware:** CORS, Morgan, Express-Async-Errors

## 📂 Folder Structure

```text
TaskFlow/
├── client/                     # Frontend React Application
│   ├── public/                 # Static assets (Favicons)
│   ├── src/
│   │   ├── components/         # Reusable UI components (Auth, Layout, Tasks)
│   │   ├── context/            # React Context Providers (Auth, Task)
│   │   ├── hooks/              # Custom Hooks (useSocket)
│   │   ├── services/           # Axios interceptors & API calls
│   │   ├── App.jsx             # Root component & Routing
│   │   └── index.css           # Tailwind & Global Styles
│   ├── tailwind.config.js      # Tailwind design system configuration
│   └── vite.config.js          # Vite build configuration
│
├── server/                     # Backend Node.js Application
│   ├── config/                 # DB Connection setup
│   ├── controllers/            # Request handlers (auth, tasks)
│   ├── middleware/             # Custom JWT auth & Error handlers
│   ├── models/                 # Mongoose schemas (User, Task)
│   ├── routes/                 # Express route definitions
│   └── server.js               # Application entry point & Socket configuration
│
├── .gitignore                  # Git tracking ignorations
├── .env.example                # Blueprint for environment variables
└── README.md                   # Project documentation
```

## ⚙️ Installation & Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/taskflow.git
cd taskflow
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory (refer to `.env.example`) and start the server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal window:
```bash
cd client
npm install
```
Start the Vite development server:
```bash
npm run dev
```

Your application will now be running on `http://localhost:5173` with the backend on `http://localhost:5000`.

## 🌐 API Reference

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Authenticate user & get token
- `GET /api/auth/me` - Get logged-in user details

### Tasks
- `GET /api/tasks` - Retrieve all user tasks (supports filters & search)
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update task details
- `PATCH /api/tasks/:id/status` - Update task status exclusively
- `DELETE /api/tasks/:id` - Delete a task

> All task routes require a valid JWT `Bearer Token` in the Authorization header.

## 🚀 Deployment Guide

### Deploying the Backend (Render)
1. Push your code to GitHub.
2. Go to [Render](https://render.com/), create a new **Web Service**.
3. Connect your repository. Set the Root Directory to `server`.
4. Build Command: `npm install` | Start Command: `node server.js`
5. Add your `.env` variables in Render's environment settings.

### Deploying the Database (MongoDB Atlas)
1. Create a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Whitelist `0.0.0.0/0` under Network Access.
3. Obtain your Connection String URI and add it to your Backend `.env`.

### Deploying the Frontend (Vercel)
1. Go to [Vercel](https://vercel.com/) and create a new project.
2. Import the GitHub repository.
3. Set the Framework Preset to **Vite** and Root Directory to `client`.
4. Add Frontend Environment Variables (e.g., `VITE_API_URL` pointing to your Render backend URL).
5. Click **Deploy**.

## 🔮 Future Improvements
- [ ] Implement robust backend Joi validation schemas.
- [ ] Add rate limiting and helmet security headers.
- [ ] Build Kanban board drag-and-drop views using `@hello-pangea/dnd`.
- [ ] OAuth integration for seamless Google Sign-In.
- [ ] Push notifications using service workers.

## 🤝 Contributing
Contributions are always welcome! Please follow the standard fork, branch, commit, and pull request workflow.

## 📜 License
Distributed under the MIT License. See `LICENSE` for more information.

---
<div align="center">
  <b>Developed by [Your Name]</b> • <a href="mailto:your.email@example.com">Contact Me</a> • <a href="https://linkedin.com/in/yourprofile">LinkedIn</a>
</div>
