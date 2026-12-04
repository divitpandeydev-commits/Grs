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
│   │   ├── pages/       # Admin and User views
│   │   ├── assets/      # Static icons and graphics
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/              # Node/Express backend
│   ├── config/          # Database configuration
│   ├── models/          # Mongoose data models
│   ├── routes/          # Express API route handlers
│   ├── index.js         # Entry point
│   ├── .env.example     # Environment variable template
│   └── package.json
└── README.md
```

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
