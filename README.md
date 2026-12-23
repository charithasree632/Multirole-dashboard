# Multi-Role Dashboard

A full-stack web app with registration, login and separate dashboards for users and admins.

## Features

- Register and log in with JWT authentication
- Passwords hashed with bcrypt
- User dashboard with profile view and profile update
- Admin dashboard to view users, change roles and delete users
- Login is kept after a page refresh

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express, TypeScript, Mongoose
- **Database:** MongoDB

## Requirements

- Node.js 20.19+ or 22.12+
- MongoDB (local or Atlas)

## Setup

### 1. Backend

Create a file named `.env` inside `backend`:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mydb
JWT_SECRET=replace_with_a_long_random_value
```

Then run:

```
cd backend
npm install
npm run dev
```

Wait for `MongoDB connected`.

### 2. Frontend

In a second terminal:

```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/users/me` | Logged in |
| PUT | `/api/users/me` | Logged in |
| PUT | `/api/users/profile` | Logged in |
| GET | `/api/admin/users` | Admin |
| PUT | `/api/admin/users/:id` | Admin |
| DELETE | `/api/admin/users/:id` | Admin |

## Security Note

For demo purposes, anyone can choose the Admin role while registering. Remove this before using the app in production.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
