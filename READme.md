# Grievance Redressal System (GRS)

A full-stack Grievance Redressal System built with **React**, **Node.js**, **Express**, and **MongoDB**. The platform streamlines grievance submission, tracking, resolution, college/session management, and student-admin community discussion forums.

---

## 🚀 Features

- **User Portal**:
  - Secure registration and authentication (JWT).
  - Submit complaints under categorized complaint types.
  - Track complaint status (Pending, In Progress, Closed).
  - Update profile and change passwords.
  - Interactive discussion forum.

- **Admin Dashboard**:
  - Analytics & summary charts with Chart.js.
  - Manage users (view, block/unblock).
  - Manage colleges, sessions, and complaint types.
  - Review, respond to, and resolve complaints.
  - Moderate forum discussions.

---

## 🛠️ Tech Stack

- **Frontend**:
  - React 19
  - Vite
  - React Router DOM v7
  - Bootstrap 5 & React-Bootstrap
  - Chart.js & React-Chartjs-2
  - Axios

- **Backend**:
  - Node.js & Express
  - MongoDB & Mongoose
  - JSON Web Token (JWT)
  - Bcrypt.js
  - Nodemailer
  - CORS & Dotenv
  - API documentation: [`server/API.md`](server/API.md) — all 39 endpoints, schemas, auth and setup

---

## 📂 Project Structure

```
Grs/
├── client/              # React frontend (Vite)
│   ├── src/
│   │   ├── api.js       # Shared Axios instance (API base URL in one place)
│   │   ├── pages/       # Admin and User views
│   │   ├── assets/      # Static icons and graphics
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example     # Optional: VITE_API_BASE_URL override
│   └── package.json
├── server/              # Node/Express backend
│   ├── config/          # Database configuration
│   ├── models/          # Mongoose data models
│   ├── routes/          # Express API route handlers
│   ├── tests/           # API tests (node --test)
│   ├── API.md           # Full API documentation (39 endpoints)
│   ├── index.js         # Entry point
│   ├── .env.example     # Environment variable template
│   └── package.json
└── README.md
```

---

## 🔗 How the front end and back end connect

The frontend (Vite dev server, http://localhost:5173) talks to the
backend (Express, http://localhost:5000) over HTTP with Axios. Every
page loads its data with `useState` / `useEffect` and an Axios call —
for example the complaints list fetches
`GET /api/complaint/user/:userId`, and the complaint detail page fetches
`GET /api/complaint/:id`, so it works from a direct link or a refresh
as well as from the list.

The backend address lives in one place for the pages that have been
moved over: `client/src/api.js` creates a shared Axios instance whose
base URL is `VITE_API_BASE_URL` from `client/.env` (see
`client/.env.example`), defaulting to `http://localhost:5000`. Since
Week 5 every page uses the shared module; no live code hardcodes the
address any more.

When the back end cannot be reached, the pages that have been wired up
show a plain message instead of a blank page or a crash, and the
complaint detail page falls back to the copy passed from the list with
a warning that it may not be the latest. Passwords are stored as bcrypt
hashes (Week 5) and login responses never include the password field.
Full endpoint documentation is in [`server/API.md`](server/API.md);
API tests run with `npm test` from `server/` (46 tests) and `npm test`
from `client/` (6 tests).

---

## ⚙️ Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas URI

### 2. Backend Setup
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Configure your `.env` variables:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/Grs
   JWT_SECRET=your_jwt_secret_here
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. In a new terminal, navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔒 License
This project is licensed under the ISC License.

---

## 🚀 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for the full deployment guide (Vercel front end, Render back end, MongoDB Atlas), the verification checklist, troubleshooting, and the maintenance plan.
