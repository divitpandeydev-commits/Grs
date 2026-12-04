# GRS Frontend — Grievance Redressal System (Women's College, Samastipur)

React 19 + Vite frontend for the Grievance Redressal System of Women's
College, Samastipur (a constituent unit of Lalit Narayan Mithila
University, Darbhanga). Students submit and track grievances; admins
review, respond to and resolve them.

## Views

Three main views, connected through React Router:

- **Landing page** — `/` (`src/pages/Home.jsx`): college name, portal
  introduction, links to user login/register and admin login.
- **User dashboard** — `/user` (`src/pages/user/UserDashboard.jsx`,
  `UserDashboardHome.jsx`): summary of the student's complaints, with
  pages to add a complaint (`/user/add-complaint`), view pending
  (`/user/pending`) and closed (`/user/closed`) complaints, use the
  discussion forum (`/user/forum`) and update the profile.
- **Complaint detail view** — `/user/my-complaints/:id`
  (`src/pages/user/ComplaintDetail.jsx`, added in YuvaIntern Week 2):
  the full details of one complaint — title, complaint type,
  description, status badge, submitted/last-updated dates and the admin
  reply — opened from the "View details" button on each card in the
  complaints list (`/user/my-complaints`, `MyComplaint.jsx`).

The admin side (`/admin`, protected by `AdminProtected.jsx`) has its own
dashboard with charts, complaint review, user/college/session/complaint-
type management and forum moderation.

## Tech and design patterns

- React 19 with React Router DOM v7 (nested routes under `/user` and
  `/admin`, route guards for the admin area).
- Bootstrap 5 + react-bootstrap for layout, cards, badges and alerts;
  responsive grid (`Row`/`Col`) so the pages work on desktop and mobile.
- Axios for API calls to the Express backend; Chart.js
  (react-chartjs-2) for the admin analytics charts.
- Data flows from the backend API into page components with `useState`
  / `useEffect`; the detail view receives the selected complaint through
  React Router location state from the list page.

## How to run locally

Prerequisites: Node.js 18+.

```bash
cd client
npm install
npm run dev
```

Then open http://localhost:5173. The frontend expects the backend API
at http://localhost:5000 — start it first from `../server`
(`npm install`, copy `.env.example` to `.env`, set `MONGO_URI` and
`JWT_SECRET`, then `npm run dev`). Without the backend running, login
and complaint data will not load.

Production build:

```bash
npm run build
npm run preview
```

## Notes

- The detail view is opened from the complaints list. Opening
  `/user/my-complaints/:id` directly (refresh or a pasted link) shows a
  message asking the user to open the complaint from the list, because
  the backend has no single-complaint GET endpoint yet — that endpoint
  is planned as Week 3 back-end work.
