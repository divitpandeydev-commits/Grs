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
  (`src/pages/user/ComplaintDetail.jsx`, added in YuvaIntern Week 2,
  wired to the API in Week 4): the full details of one complaint —
  title, complaint type, description, status badge, submitted/last-
  updated dates and the admin reply — opened from the "View details"
  button on each card in the complaints list (`/user/my-complaints`,
  `MyComplaint.jsx`). It fetches the complaint from the back end with
  `GET /api/complaint/:id`, so it also works from a direct link or a
  refresh; the copy passed from the list is shown immediately while the
  fresh copy loads, and a loading spinner, a "could not be found"
  message (400/404) and a "could not reach the server" message are all
  handled without crashing the page.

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
  / `useEffect`. API calls go through one shared module, `src/api.js`
  (added in YuvaIntern Week 4): a single Axios instance whose base URL
  is `VITE_API_BASE_URL` from `client/.env` (see `.env.example`),
  defaulting to `http://localhost:5000`. The detail view and the
  complaints list use it; the older pages still build their URLs with
  the address hardcoded — migrating them is follow-up work.
- Error handling in the UI: pages that fetch data show a loading state
  while the request is in flight and a plain message (not a blank page
  or a crash) when the server cannot be reached or the data is missing.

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
and complaint data will not load. If the back end runs somewhere else,
copy `.env.example` to `.env` in this folder and set
`VITE_API_BASE_URL` to its address, then restart the dev server.

Production build:

```bash
npm run build
npm run preview
```

## Testing

- `npm test` (from `client/`) runs `tests/status.test.js` with Node's
  built-in test runner: 6 unit tests for the shared badge helper in
  `src/utils/status.js` (every complaint status and the unknown/missing
  fallbacks). It is the only pure function in the front end, so it is
  the only part with unit tests; the rest is React rendering and API
  calls, which need a browser and a running back end.
- `npm run build` is the front-end smoke check: it must pass, and the
  built bundle is checked for the detail-view fetch and error messages.
  Result on 4 Dec 2026 (Week 5): build passed, bundle 666.97 kB
  (gzip 208.60 kB).
- Manual checklist (no browser is available in this environment, so
  run through it with the back end up): register → log in → submit a
  complaint → see it in My Complaints → open its detail view → refresh
  the detail URL → admin logs in → updates the complaint → the new
  status and reply show on the detail view; then stop the back end and
  confirm the pages show the "could not reach the server" message
  instead of crashing.

## Notes

- The detail view fetches its complaint from `GET /api/complaint/:id`
  (added in Week 3). Opening `/user/my-complaints/:id` directly
  (refresh or a pasted link) therefore works: while the request is in
  flight a loading spinner is shown, and if the server answers 404 the
  page says the complaint could not be found. If the back end is not
  running, the page says the server could not be reached — or, when the
  page was opened from the complaints list, shows the copy from the
  list with a warning that it may not be the latest.
- Since Week 5 every page calls the API through the shared `src/api.js`
  module, so the back-end address lives in exactly one place
  (`VITE_API_BASE_URL`, default `http://localhost:5000`). The old
  commented-out code in some pages still mentions the address, but no
  live code hardcodes it any more.
