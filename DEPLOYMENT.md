# Grievance Redressal System — Deployment Guide

How to deploy the Grievance Redressal System (GRS) for Women's College,
Samastipur, so it can be used outside the local machine. Written for
YuvaIntern Week 6 (Deployment, Maintenance, and Project Reflection).

**Status: this guide has been written and the app has been made
deployment-ready, but no live deployment has been made from this
environment.** There is no live URL yet. Follow the steps below to deploy
it, then work through the verification checklist in Section 6.

## 1. What is being deployed

| Part | Technology | Where it runs |
| --- | --- | --- |
| Front end | React 19 + Vite + React Router v7 + Bootstrap 5 (`client/`) | Vercel (static hosting) |
| Back end | Node.js + Express 5 + Mongoose 9 (`server/`) | Render (Web Service) |
| Database | MongoDB | MongoDB Atlas (free shared cluster) |

The front end is a single-page application: every route (`/`,
`/user/my-complaints/:id`, `/admin`, …) is served from the same
`index.html`, and React Router decides what to show. That is why
`client/vercel.json` exists — it rewrites every request to
`/index.html`, so a direct link or a page refresh on a deep route does
not return a 404. Without that file, the home page would load but a
refresh on `/user` would fail.

The back end serves only the JSON API under `/api/*`. It does not serve
the front end. The front end talks to it through the single shared
module `client/src/api.js`, whose base URL is the `VITE_API_BASE_URL`
environment variable (default `http://localhost:5000`).

## 2. Environment variables

Nothing secret is committed to the repository. `.env` files are ignored
by git (see `server/.gitignore` and `client/.gitignore`); only
`.env.example` files are committed. Set the real values in the hosting
dashboard, never in a file that is pushed.

### Back end (Render) — required

| Variable | Example / value | Notes |
| --- | --- | --- |
| `PORT` | `5000` | Render sets its own `PORT` automatically; the server already falls back to 5000 when it is not set, so you may leave this unset on Render. |
| `MONGO_URI` | `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/Grs?retryWrites=true&w=majority` | From MongoDB Atlas, Section 3. Use the database name `Grs`. |
| `JWT_SECRET` | a long random string, e.g. generated with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` | Used to sign admin login tokens. Never reuse the example value from `server/.env.example`, and never share it. |

No other environment variable is used by the server. `nodemailer` is
installed but never used, so no mail credentials are needed. The seed
script (`server/seed.js`) reads the same `MONGO_URI`.

### Front end (Vercel) — required

| Variable | Value | Notes |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `https://<your-render-service>.onrender.com` | The public URL of the deployed back end, with no trailing slash and no `/api` at the end. The front end adds `/api/...` itself. **This is the one variable that connects the two halves.** If it is wrong or missing, the front end loads but every data call fails with "could not reach the server". |

## 3. Database — MongoDB Atlas

1. Create a free account at https://www.mongodb.com/atlas and create a
   free (M0) shared cluster. Choose a region close to India
   (e.g. Mumbai, `ap-south-1`) if offered.
2. In **Database Access**, create a database user with a strong password.
   Give it read/write access to the `Grs` database (the built-in
   "Read and write to any database" role is the simple option for a
   student project).
3. In **Network Access**, add your own IP address, or `0.0.0.0/0`
   (allow access from anywhere) so the Render service can reach it.
   `0.0.0.0/0` is less secure but is the usual choice for a hosted
   back end whose IP address changes; do not use it for a database
   holding real personal data without reviewing it.
4. In **Database → Connect → Drivers**, copy the connection string. It
   looks like
   `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`.
   Replace `<user>` and `<password>` with the database user's
   credentials, and insert the database name after `.net/`:
   `...mongodb.net/Grs?retryWrites=true&w=majority`.
5. Keep that string private. It is the `MONGO_URI` for the next step.

## 4. Back end — Render

1. Push the repository to GitHub first (the `main` branch, including the
   Week 6 changes).
2. In Render (https://render.com), create a **Web Service** and connect
   the `divitpandeydev-commits/Grs` repository.
3. Settings:
   - **Root Directory:** `server`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node index.js` (the `start` script added in
     Week 6; do not use `npm run dev`, which runs nodemon, a
     development tool)
   - **Instance type:** Free
4. Under **Environment**, add `MONGO_URI` and `JWT_SECRET` from
   Section 2. Leave `PORT` unset — Render provides it.
5. Deploy. The first deploy takes a few minutes. In the Render logs you
   should see `Server is running on http://localhost:<port>` and
   `Database Connected`. If you see `Database not Connected`, the
   `MONGO_URI` is wrong or Atlas network access blocks Render — see
   Section 7.
6. Note the service URL, e.g. `https://grs-server-xxxx.onrender.com`.
   Check it in a browser: opening it shows `Cannot GET /` (there is no
   page at the root — that is expected). Check an API route that needs
   no login instead, e.g. `GET /api/complainttype/active` — it should
   return JSON (an empty list before seeding is normal).
7. Seed the database (first deploy only). From your own machine, with
   the same `MONGO_URI` in `server/.env`:
   `cd server && npm install && npm run seed`. This creates the default
   admin (`admin@gmail.com` / `12345`) and demo data. **Change the
   default admin password immediately after the first login** (Admin →
   Change Password). The seed password is in the public repository, so
   anyone who reads it can log in as admin until it is changed.

**Render free-tier note:** a free Web Service sleeps after about 15
minutes with no traffic, and the first request after that takes
30–60 seconds to wake it. That is normal for the free tier, not a bug.
The front end should show its loading state during that wait, not an
error.

## 5. Front end — Vercel

1. In Vercel (https://vercel.com), **Add New → Project**, import
   `divitpandeydev-commits/Grs`.
2. Settings:
   - **Framework Preset:** Vite (Vercel detects this automatically)
   - **Root Directory:** `client`
   - **Build Command:** `npm run build` (the default)
   - **Output Directory:** `dist` (the default)
   - **Install Command:** `npm install` (the default)
3. Under **Environment Variables**, add `VITE_API_BASE_URL` with the
   Render URL from Section 4, step 6 (no trailing slash).
4. Deploy. Vercel builds the client (about 1–2 seconds of build time
   plus install) and gives you a URL such as
   `https://grs-xxxx.vercel.app`.
5. **Turn off Vercel Authentication.** New Vercel projects have
   Deployment Protection switched on, which shows a login wall to
   signed-out visitors. This has already happened once on another
   project in this internship: the site looked deployed but nobody
   except the owner could open it. Fix it before sharing the link:
   Project → **Settings → Deployment Protection → Vercel
   Authentication → turn off "Require Log In"** and save. Then open
   the URL in a private/incognito window, without signing in, and
   confirm the real home page loads.
6. If you redeploy the back end later, the front end does **not** need
   redeploying — `VITE_API_BASE_URL` is baked in at build time, so it
   only needs a rebuild if the back-end URL itself changes.

## 6. Verification checklist (run after deploying)

Work through this once the links exist. None of it has been done yet —
this is a checklist for after deployment, not a record of completed
checks.

- [ ] The Vercel URL opens in a private window with no login wall and
      shows the GRS home page.
- [ ] A direct link to a deep route (e.g. `/user-login`) loads on
      refresh instead of a 404 (this proves `vercel.json` works).
- [ ] Register a new user, log in, and submit a complaint.
- [ ] The complaint appears in My Complaints; opening it shows the
      detail view; refreshing the detail URL still shows the complaint
      (this proves the front end reaches the deployed back end).
- [ ] Log in as admin with the seeded admin account, update the
      complaint status and add a reply; the new status and reply show
      on the student's detail view.
- [ ] Stop the back end (or use a wrong `VITE_API_BASE_URL` in a test
      build) and confirm the pages show "could not reach the server"
      instead of a blank page.
- [ ] Confirm the default admin password has been changed.
- [ ] Confirm `MONGO_URI` and `JWT_SECRET` are set only in the Render
      dashboard, not in any committed file.

## 7. Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Vercel shows a login page instead of the app | Vercel Authentication (Deployment Protection) is on | Turn it off — Section 5, step 5 — and re-check in a private window. |
| Pages load but show "could not reach the server" | `VITE_API_BASE_URL` is missing, wrong, or has a trailing slash; or the Render service is asleep (first request takes 30–60 s) | Check the variable in Vercel and redeploy the front end; wait and retry for a sleeping free-tier service. |
| Render log says "Database not Connected" | Wrong `MONGO_URI`, wrong database password, or Atlas network access blocking Render | Check the connection string and the password; add `0.0.0.0/0` in Atlas Network Access. |
| `Cannot GET /` when opening the Render URL | Expected — the back end has no page at `/` | Check an API route such as `/api/complainttype/active` instead. |
| Login fails for an old account after deploying | Week 5 changed passwords to bcrypt hashes; accounts created before that hold plain-text passwords that no longer verify | Re-seed (`npm run seed` in `server/`) or re-register the account. |
| `MODULE_NOT_FOUND` for a model file on Render/Linux | Wrong filename case in a `require` (this happened with the complaint-type router in Week 5) | The file is `complaintType.js` — the require path must match exactly. This is fixed in the repository; if it appears again, check the case first. |
| Build fails on Vercel with a missing module | `node_modules` was committed, or `package-lock.json` is out of date | Delete `node_modules`, run `npm install` locally, rebuild, and commit the updated lock file only if it changed. |
| Admin pages are reachable without logging in | There is still no auth middleware — no route verifies the admin JWT (known limitation, see Section 8) | Do not publish the admin credentials, and change the default admin password immediately. Adding a `verifyToken` middleware is the first security job after deployment. |

## 8. Known limitations — read before sharing the link

- **No auth middleware yet.** Admin login issues a JWT, but no route
  verifies it, so admin-only routes are effectively open to anyone who
  knows the URLs. Do not treat the deployed app as secure, and do not
  put real students' personal data in it until a `verifyToken`
  middleware is added. This was already recorded in the Week 3, 4 and
  5 reports.
- **Error reporting is inconsistent.** Most older routes answer
  HTTP 200 even for errors; only the Week 3 endpoint uses proper
  status codes. The front end checks the message strings, so do not
  change the older routes' codes without updating the pages that read
  them.
- **Validation is weak.** `PUT /api/user/update` applies the whole
  request body, and the complaint status update does not run
  validators.
- **No logging or error reporting service.** Errors are only
  `console.log` on the server and in the browser console. See the
  maintenance plan in Section 9 for what to add.
- **The JavaScript bundle is 666.97 kB**, over Vite's 500 kB warning
  limit, because of the chart and icon libraries. It works, but the
  first load is heavier than it needs to be; code-splitting the admin
  charts is the known follow-up.
- **College, session and forum routers have no automated tests.**
  Complaint, auth and complaint-type routers do (52 tests in total).
- **The free tiers have limits.** Render's free service sleeps when
  idle; Atlas's free cluster has storage and connection limits. Both
  are fine for a student demo and an evaluation, not for real
  production use.

## 9. Maintenance plan

What to do after the app is live, and how often.

### After every deploy
1. Run the full test suites before deploying, and again if anything
   changes after: `npm test` from `server/` (46 tests) and `npm test`
   from `client/` (6 tests), plus `npm run build` from `client/`
   (must pass; note the bundle size).
2. Deploy the back end first, then the front end (only if the
   back-end URL changed — otherwise the front end needs no rebuild).
3. Work through the verification checklist in Section 6.
4. Check the Render logs for `Database Connected` and no startup
   errors, and the Vercel deployment for a successful build.

### Logging and error reporting
- Today the server only writes `console.log` lines, which Render keeps
  in its log view for a short time. Keep it that way for now, but add a
  `server/logs/` entry to the deploy checklist: after each deploy, open
  the Render logs and look for `Database not Connected` and for
  unhandled errors.
- The first improvement to make is a small error-handling middleware
  in Express that logs the method, URL, status and message of every
  failed request in one line, and a matching note on the front end
  that records failed API calls (the detail view already shows a
  "could not reach the server" message — extend that pattern rather
  than adding a new one).
- Do not log passwords, tokens or full request bodies. The login
  responses already strip the password field (Week 5); keep it that
  way.

### Backups
- The data lives in MongoDB Atlas. The free cluster has no automatic
  continuous backup; take a manual export before any change to the
  seed data or the schemas: Atlas → Database → Collections → Export,
  or `mongodump` against the Atlas connection string from your own
  machine. Keep the export off the repository (it contains user data).
- Before re-seeding a live database, export first — `npm run seed`
  only creates missing records, but a mistaken seed run against the
  wrong database is not undoable.

### Updates
- Update dependencies one at a time, in a branch, and run the full
  test suites and the production build before merging: `npm outdated`
  to list them, `npm update <package>` to update one, then
  `npm test` (server and client) and `npm run build` (client).
- Never update `express`, `mongoose` or `react-router-dom` without
  reading the changelog — those three define the API and routing
  behaviour this app depends on.
- Security updates (anything flagged by `npm audit`) come first, and
  are deployed as soon as the tests pass.

### Routine checks (weekly while the app is live)
- Open the public front-end URL in a private window and confirm it
  loads; submit a test complaint and confirm it reaches the admin
  dashboard.
- Check the Render service is awake and its logs show no repeated
  errors; check Atlas for storage use and connection count.
- Check the GitHub repository for any new issue or pull request
  (there are none at the time of writing).

### If something breaks
1. Check the Render logs first, then the Vercel deployment status.
2. If the last deploy caused it, roll back in the hosting dashboard
   (Render and Vercel both keep previous deployments — redeploy the
   last good one) rather than editing code in a hurry.
3. Reproduce the problem locally with the same steps, fix it, run the
   tests, and deploy again through the same checklist.

## 10. What Week 6 changed in the code

| File | Change |
| --- | --- |
| `client/vercel.json` (new) | Rewrites every request to `/index.html` so React Router deep links work on refresh. Without it the app would 404 on any route other than `/`. |
| `server/package.json` | Added `"start": "node index.js"` so Render (and any host) has a production start command. `npm run dev` (nodemon) is for local development only. |
| `DEPLOYMENT.md` (new) | This file: the deployment guide, troubleshooting, and maintenance plan. |
| `READme.md` (root) | One line pointing to `DEPLOYMENT.md`. |

No application code, route, page or test was changed in Week 6. The
client production build and the full test suites were re-run against
this state (see the Week 6 report): client build passed, 6 client
tests passed, 46 server tests passed.

## 11. Useful references

- Vercel docs — deploying Vite: https://vercel.com/docs/frameworks/vite
- Render docs — Node web services: https://render.com/docs/web-services
- MongoDB Atlas — getting started: https://www.mongodb.com/docs/atlas/getting-started/
- Vite — production build: https://vite.dev/guide/build.html
