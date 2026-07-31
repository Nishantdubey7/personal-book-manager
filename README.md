# 📚 Shelf — Personal Book Manager

## 🚀 Live Demo

- **Frontend:** https://personal-book-manager-nine.vercel.app
- **Backend API:** https://personal-book-manager-vjem.onrender.com

A quiet, elegant space to log your books, reflect on your reading habits, and rediscover your favorite authors. Built as a production-ready full-stack MERN application featuring a modern Next.js 15 frontend, secure JWT authentication, and a polished reading experience.

## Tech Stack

**Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, React Hook Form, Zod, Axios, react-hot-toast

**Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT authentication, bcryptjs, helmet, express-rate-limit

## Project Structure

```
personal-book-manager/
├── backend/                 # Express + MongoDB API
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── .env.example
└── frontend/                 # Next.js 15 App Router client
    ├── src/
    │   ├── app/               # routes: /, /login, /register, /dashboard, /books
    │   ├── components/        # ui, layout, auth, books, dashboard
    │   ├── context/           # AuthContext, ThemeContext
    │   ├── hooks/              # useBooks, useStats
    │   ├── lib/                 # api client, zod schemas, utils
    │   ├── types/
    │   └── middleware.ts        # protected route guard
    └── .env.example
```

## Features

- **Authentication** — Register, login, logout with JWT. Passwords hashed with bcrypt. Protected API routes via middleware; protected frontend routes via Next.js middleware and route guards.
- **Book Collection** — Add, edit, delete books. Each book has a title, author, tags, status, personal rating, cover color, and notes.
- **Reading Status** — 📖 Want to Read · 📘 Reading · ✅ Completed — changeable inline from any book card.
- **Search & Filter** — Full text search across title/author/tags, filter by status and by tag.
- **Dashboard** — Total books, breakdown by status, and a feed of recent additions.
- **Premium UI** — Sidebar navigation, responsive layout, dark mode, skeleton loading states, toast notifications, empty states, and confirm-before-delete dialogs, all with tasteful Framer Motion micro-interactions.

## Highlights

- Modern, responsive UI built with Next.js 15 + Tailwind CSS
- JWT Authentication with protected routes
- Dark mode support
- Search and filter by title, author, tags, and status
- Reading progress tracking
- Responsive dashboard with statistics
- Fully integrated MongoDB Atlas backend
- Production-ready folder structure

## Screenshots

### Landing Page

![Landing Page](./screenshots/login-page.png)

A clean and modern landing page introducing the application.

---

### Dashboard

![Dashboard](./screenshots/dashboard.png)

View your reading statistics, recent additions, and quickly manage your collection.

---

### My Library

![Library](./screenshots/library.png)

Search, filter, update reading status, and manage your personal library.

## Getting Started Locally

### 1. Backend

```bash
cd backend
cp .env.example .env     # fill in MONGO_URI and JWT_SECRET
npm install
npm run dev               # runs on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env.local   # points to your backend API
npm install
npm run dev                   # runs on http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000) — register an account and start building your library.

## Environment Variables

**backend/.env**

| Key              | Description                           |
| ---------------- | ------------------------------------- |
| `PORT`           | API port (default 5000)               |
| `MONGO_URI`      | MongoDB Atlas connection string       |
| `JWT_SECRET`     | Long random secret for signing tokens |
| `JWT_EXPIRES_IN` | Token lifetime, e.g. `7d`             |
| `CLIENT_URL`     | Frontend origin, for CORS             |

**frontend/.env.local**

| Key                   | Description                                                   |
| --------------------- | ------------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | Base URL of the backend API, e.g. `http://localhost:5000/api` |

## API Reference

| Method | Route                | Description                          | Auth    |
| ------ | -------------------- | ------------------------------------ | ------- |
| POST   | `/api/auth/register` | Create an account                    | Public  |
| POST   | `/api/auth/login`    | Log in, receive JWT                  | Public  |
| GET    | `/api/auth/me`       | Get current user                     | Private |
| GET    | `/api/books`         | List books (`?status=&tag=&search=`) | Private |
| GET    | `/api/books/stats`   | Dashboard statistics                 | Private |
| GET    | `/api/books/:id`     | Get single book                      | Private |
| POST   | `/api/books`         | Create a book                        | Private |
| PUT    | `/api/books/:id`     | Update a book                        | Private |
| DELETE | `/api/books/:id`     | Delete a book                        | Private |

## Deployment

- **Frontend:** Deploy `frontend/` to Vercel. Set `NEXT_PUBLIC_API_URL` to your deployed backend URL.
- **Backend:** Deploy `backend/` to Render, Railway, or Fly.io. Set `MONGO_URI` to a MongoDB Atlas cluster, `JWT_SECRET` to a strong secret, and `CLIENT_URL` to your deployed frontend URL.

## Design Notes

Book status values are stored as `want_to_read | reading | completed` on the backend and rendered with their emoji throughout the UI (📖 📘 ✅). Tags are lowercased and trimmed on save so filtering stays consistent regardless of how a user types them in.

A small intentional detail: each book gets an assignable cover color, so even before you've added a real cover image, your shelf still feels visually alive and personal.
