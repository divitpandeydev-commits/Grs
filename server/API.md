# GRS — Back-End API Documentation

Grievance Redressal System (GRS) for Women's College, Samastipur, Bihar.
Back end: **Node.js + Express 5 + MongoDB (Mongoose 9)**. Written for YuvaIntern
Week 3 (Back-End API Development); it documents the API exactly as implemented
in `server/`, including its limitations.

## 1. Base URL and setup

| Item | Value |
| --- | --- |
| Base URL (local) | `http://localhost:5000` |
| Entry point | `server/index.js` (listens on `PORT`, default `5000`) |
| Database | MongoDB, via `MONGO_URI` |
| Node.js | 18 or newer |

### Run locally

```bash
cd server
npm install
cp .env.example .env        # then set MONGO_URI and JWT_SECRET
npm run dev                  # nodemon, restarts on change
# or: node index.js
```

### Environment variables (`.env`)

| Variable | Example | Purpose |
| --- | --- | --- |
| `PORT` | `5000` | Port the API listens on |
| `MONGO_URI` | `mongodb://localhost:27017/Grs` | MongoDB connection string |
| `JWT_SECRET` | any long random string | Signs the admin login token |

### Seed data

```bash
npm run seed    # node seed.js — creates the default admin, colleges,
                # sessions, complaint types, users, complaints and forum posts
```

Default seeded admin: `admin@gmail.com` / `12345` (change this password after
seeding; see Section 7, Limitations).

### Tests

```bash
npm test        # node --test — runs tests/ (see Section 6)
```

## 2. How responses look

Most endpoints answer with **HTTP 200 and a JSON body containing a `msg`
string**, even when the request failed (for example, a missing field or a
wrong password still returns 200 with `msg: "All Field Are Required"`).
Success payloads add the data under a named key (`user`, `complaint`,
`complaints`, `college`, `forum`, ...). A few handlers use HTTP 500 with
`{ "msg": "Server Error" }` when the database call throws.

The one exception is the endpoint added in Week 3,
`GET /api/complaint/:id`, which uses proper status codes: **400** for a
malformed id, **404** when no complaint has that id (see Section 4.6).
New endpoints should follow that pattern; the older 200-for-errors
behaviour is kept as-is so existing front-end code does not break.

## 3. Authentication

- **Admin login** (`POST /api/admin/login`) returns a JSON Web Token
  (`token`, signed with `JWT_SECRET`, expires in 1 day) plus `adminId` and
  `name`. The front end stores the token and the admin id.
- **User login** (`POST /api/user/login`) returns the user document on
  success and **no token**. The front end stores the user id in
  `localStorage` (`userId`) and sends it with later requests.
- **Passwords are stored as bcrypt hashes (Week 5).** Registration and
  change-password hash the password with `bcryptjs` (10 salt rounds)
  before it is stored, and login compares with `bcrypt.compare` — the
  plain password never reaches the database. The user login, user list
  and user profile responses no longer include the `password` field.
  **Migration note:** accounts created before Week 5 have plain-text
  passwords stored, which will no longer verify. Re-seed the database
  (`npm run seed` hashes the seed passwords) or re-register those
  accounts; there is no automatic migration of old passwords.
- **No route on the server verifies a token.** There is no authentication
  middleware anywhere in `server/` — any caller that knows an id can call
  admin-only routes such as `PUT /api/complaint/update/:id`. Adding a
  `verifyToken` middleware and applying it to the admin routes is the
  single most important security job left (see Section 7).

## 4. Endpoints

Total: **39 endpoints** across 7 routers (38 existed before Week 3; Week 3
added `GET /api/complaint/:id`, marked ★ below).

### 4.1 Admin — mounted at `/api/admin`

| Method | Path | Body / params | Success response |
| --- | --- | --- | --- |
| POST | `/register` | `{ name, email, password }` | 200 `{ msg: "Admin Register Successfully" }` |
| POST | `/login` | `{ email, password }` | 200 `{ success: true, msg: "success", adminId, name, token }` |
| PUT | `/changepassword/:id` | `{ currentPassword, newPassword }` | 200 `{ success: true, msg: "Password Changed Successfully" }` |

Notes: registration is refused with `{ msg: "Admin already exist" }` once
any admin exists, so only the first admin can be created this way. Login
with a wrong password returns `{ success: false, msg: "Password is Incorrect" }`
(still HTTP 200). Change-password refuses when the new password equals the
current one.

### 4.2 Users — mounted at `/api/user`

| Method | Path | Body / params | Success response |
| --- | --- | --- | --- |
| POST | `/register` | `{ name, father, email, mobile, gender, dob, password, sessionId, collegeId, course, enrollment, address }` (all required) | 200 `{ msg: "Registered Successfully" }` |
| POST | `/login` | `{ email, password }` | 200 `{ msg: "Login Successfully", user }` |
| GET | `/user` | — | 200 `{ msg: "User Fetched Successfully", user: [...] }` (status `active`/`inactive` only, college and session populated) |
| GET | `/profile/:id` | — | 200 `{ msg: "Profile Found", user }` |
| PUT | `/update/:id` | Any user fields (whole `req.body` is applied) | 200 `{ msg: "Profile Updated Successfully" }` |
| PUT | `/changepassword/:id` | `{ oldPassword, newPassword }` | 200 `{ msg: "Password Changed Successfully" }` |
| PUT | `/block/:id` | — | 200 `{ msg: "User Blocked Successfully" }` (status → `inactive`) |
| PUT | `/unblock/:id` | — | 200 `{ msg: "User Activated Successfully" }` (status → `active`) |
| DELETE | `/delete/:id` | — | 200 `{ msg: "User Deleted Successfully" }` (soft delete: status → `delete`) |

Notes: registration rejects a duplicate email (`"Email Already Registered"`)
and a duplicate enrollment number (`"Enrollment Already Registered"`).
Login rejects a non-active user (`"User Is Inactive"`). Change-password
refuses when the new password equals the old one. Since Week 5 the login,
list and profile responses return the user **without** the `password`
field, and passwords are stored as bcrypt hashes (see Section 3).

### 4.3 Colleges — mounted at `/api/college`

| Method | Path | Body / params | Success response |
| --- | --- | --- | --- |
| POST | `/register` | `{ name, description }` | 200 `{ msg: "College Registered" }` |
| GET | `/show` | — | 200 `{ msg: "Data fetched", college: [...] }` (status `active`/`inactive`) |
| PUT | `/:id` | `{ name, description }` | 200 `{ msg: "College Update Successfully" }` |
| DELETE | `/:id` | — | 200 `{ msg: "College Delete" }` (soft delete: status → `delete`) |
| GET | `/active` | — | 200 `{ msg: "college fetched", college: [...] }` (status `active` only) |
| PATCH | `/:id` | `{ status }` | 200 `{ msg: "Statu update" }` (spelling as implemented) |

Registration rejects a duplicate college name (`"College Already Exist"`).

### 4.4 Sessions — mounted at `/api/session`

Same shape as colleges. Base path `/api/session`.

| Method | Path | Body / params | Success response |
| --- | --- | --- | --- |
| POST | `/register` | `{ name, status }` (`status` must be `active`, `inactive` or `delete`) | 200 `{ msg: "Session Registered Successfully" }` |
| GET | `/show` | — | 200 `{ msg: "Data fetched", ... }` (status `active`/`inactive`) |
| PUT | `/:id` | `{ name }` | 200 `{ msg: "Session Updated Successfully" }` |
| DELETE | `/:id` | — | 200 `{ msg: "Session Deleted Successfully" }` (soft delete) |
| GET | `/active` | — | 200 `{ msg: "Sessions fetched", ... }` (status `active` only) |
| PATCH | `/:id` | `{ status }` | 200 `{ msg: "Status Updated Successfully" }` |

Registration rejects a duplicate session name (`"Session Already Exists"`).

### 4.5 Complaint types — mounted at `/api/complainttype`

Same shape as colleges and sessions. Base path `/api/complainttype`.

| Method | Path | Body / params | Success response |
| --- | --- | --- | --- |
| POST | `/register` | `{ name, description, status }` | 200 `{ msg: "Complaint Type Registered" }` |
| GET | `/show` | — | 200 `{ msg: "Data fetched", ... }` (status `active`/`inactive`) |
| PUT | `/:id` | `{ name, description }` | 200 `{ msg: "Complaint Type Update Successfully" }` |
| DELETE | `/:id` | — | 200 `{ msg: "Complaint Type Delete" }` (soft delete) |
| GET | `/active` | — | 200 `{ msg: "Complaint Types fetched", ... }` (status `active` only) |
| PATCH | `/:id` | `{ status }` | 200 `{ msg: "Status Updated Successfully" }` |

### 4.6 Complaints — mounted at `/api/complaint`

| Method | Path | Body / params | Success response |
| --- | --- | --- | --- |
| POST | `/add` | `{ userId, complaintTypeId, title, description }` (all required) | 200 `{ msg: "Complaint Submitted Successfully", complaint }` |
| GET | `/all` | — | 200 `{ complaints: [...] }` (newest first, user and complaint type populated) |
| GET | `/user/:id` | `:id` = user id | 200 `{ complaints: [...] }` (that user's complaints, newest first, complaint type populated) |
| GET | `/:id` ★ | `:id` = complaint id | 200 `{ complaint }` (user and complaint type populated) |
| PUT | `/update/:id` | `{ status, adminReply }` | 200 `{ msg: "Complaint Updated Successfully" }` |

★ **Added in Week 3.** `GET /api/complaint/:id` is the endpoint the
Week 2 detail view needs to fetch one complaint directly.

**Example — get one complaint:**

```bash
curl http://localhost:5000/api/complaint/507f1f77bcf86cd799439011
```

```json
{
  "complaint": {
    "_id": "507f1f77bcf86cd799439011",
    "userId": { "_id": "…", "name": "Test Student" },
    "complaintTypeId": { "_id": "…", "name": "Library" },
    "title": "Reading hall closes too early",
    "description": "The reading hall closes at 6 pm during exams.",
    "status": "Pending",
    "adminReply": "",
    "createdAt": "2026-12-01T10:00:00.000Z",
    "updatedAt": "2026-12-01T10:00:00.000Z"
  }
}
```

**Error responses for `GET /api/complaint/:id`:**

| Case | Response |
| --- | --- |
| `:id` is not a valid MongoDB ObjectId (Mongoose 9 accepts 24-hex-character strings only) | `400 { "msg": "Invalid complaint id" }` |
| No complaint has that id | `404 { "msg": "Complaint not found" }` |
| Database error | `500 { "msg": "Server Error" }` |

**Example — submit a complaint:**

```bash
curl -X POST http://localhost:5000/api/complaint/add \
  -H "Content-Type: application/json" \
  -d '{"userId":"<user-id>","complaintTypeId":"<type-id>",
       "title":"Broken fan in classroom",
       "description":"The ceiling fan in room 4 does not work."}'
```

Missing any of the four fields returns
`200 { "msg": "All fields are mandatory" }` and nothing is saved.
`PUT /update/:id` sets `status` (expected values: `Pending`,
`In Progress`, `Not Proceed`, `Closed`) and `adminReply`; note that
`findByIdAndUpdate` runs without validators, so an out-of-list status is
not rejected by the server today (see Section 7).

### 4.7 Discussion forum — mounted at `/api/forum`

| Method | Path | Body / params | Success response |
| --- | --- | --- | --- |
| POST | `/add` | `{ userId, title, message }` (all required) | 200 `{ success: true, msg: "Discussion Added Successfully" }` |
| GET | `/all` | — | 200 `{ success: true, forum: [...] }` (newest first, user name/email populated) |
| PUT | `/reply/:id` | `{ reply }` (required) | 200 `{ success: true, msg: "Reply Added Successfully" }` (also sets `replyDate`) |
| DELETE | `/delete/:id` | — | 200 `{ success: true, msg: "Discussion Deleted Successfully" }` (hard delete — the only real delete in the API) |

## 5. Data models (Mongoose schemas)

| Model (file) | Fields |
| --- | --- |
| `Admin` (`models/Admin.js`) | `name*`, `email*`, `password*` |
| `User` (`models/User.js`) | `name*`, `father*`, `email*`, `mobile*`, `gender*`, `dob*`, `password*`, `sessionId*` (ref Session), `collegeId*` (ref College), `course*`, `enrollment*`, `address*`, `status` (enum `active`/`inactive`/`delete`, default `active`), `profile` (optional) — timestamps |
| `College` (`models/College.js`) | `name*`, `description*`, `status*` (enum `active`/`inactive`/`delete`) — timestamps |
| `Session` (`models/Session.js`) | `name*`, `status*` (enum `active`/`inactive`/`delete`) — timestamps |
| `ComplaintType` (`models/complaintType.js`) | `name*`, `description*`, `status*` (enum `active`/`inactive`/`delete`) — timestamps |
| `Complaint` (`models/Complaint.js`) | `userId*` (ref User), `complaintTypeId*` (ref ComplaintType), `title*`, `description*`, `status` (enum `Pending`/`In Progress`/`Not Proceed`/`Closed`, default `Pending`), `adminReply` (default `""`) — timestamps |
| `Forum` (`models/Forum.js`) | `userId*` (ref User), `title*`, `message*`, `reply` (default `""`), `replyDate` (default `null`) — timestamps |

`*` = required in the schema. `timestamps: true` adds `createdAt` /
`updatedAt` (except `Admin`, whose schema uses the misspelt option
`timestamp: true`, so no timestamps are recorded for admins).

## 6. Tests

`npm test` runs `tests/` with Node's built-in test runner
(`node --test`). No extra test dependency is needed. The client has its
own suite: `npm test` from `client/` runs `tests/status.test.js`
(6 tests for the shared badge helper).

`tests/complaint.test.js` (10 tests) starts the complaint router on a
random local port and calls it over HTTP. Because there is no MongoDB in
the test environment, the Complaint model is replaced with a small
in-memory fake (see the header comment in the test file). Covered:

- `GET /:id` — 200 with the complaint, 404 for an unknown id, 400 for a
  malformed id (including a 12-character id, which Mongoose 9 rejects).
- `GET /all`, `GET /user/:id` — list responses.
- `POST /add` — missing fields rejected, complete complaint accepted.
- `PUT /update/:id` — status/reply update accepted.

`tests/auth.test.js` (24 tests, added in Week 5) covers the user and
admin routers the same way, with in-memory fake User and Admin models
whose stored passwords are real bcrypt hashes. Covered: registration
validation and duplicate email/enrollment checks; registration storing
a bcrypt hash; login against the hash (right password, wrong password,
unknown email, inactive user); login, list and profile responses never
including the password field; change-password checking the old password
against the hash and storing the new one hashed; block/unblock
changing whether login works; admin registration (second admin
refused), admin login returning a JWT, and admin change-password.

`tests/complainttype.test.js` (8 tests, added in Week 5) covers the
complaint-type router with an in-memory fake model: registration
validation and duplicate-name check, the list and active-only list,
update, soft delete and the status patch.

`tests/integration.test.js` (4 tests, added in Week 4) checks the
contract the front-end detail view depends on: the happy-path fetch,
404, 400, and a request to a dead port failing.

Result on 4 Dec 2026: **46 passed, 0 failed** (about 5 s, most of it
bcrypt hashing in the auth tests). The client suite is **6 passed,
0 failed**.

Not covered by automated tests yet: the college, session and forum
routers, and any test against a real MongoDB. Those need a running
database; the same fake-model pattern used in `tests/complaint.test.js`
can be reused for them. The front end has no browser tests: rendering
and the API calls are checked by the production build (`npm run build`
in `client/`) and the manual checklist in the Week 5 report.

## 7. Limitations, stated plainly

1. **No authentication is enforced.** Only the admin login issues a JWT,
   and no route checks it. Admin-only routes are callable by anyone who
   knows the URL and an id.
2. **Passwords are stored in plain text — FIXED in Week 5.** Registration,
   change-password (user and admin) and the seed script now hash passwords
   with `bcryptjs` (10 rounds) before storing them, and login compares with
   `bcrypt.compare`. Accounts created before Week 5 still hold plain-text
   passwords and will not verify: re-seed or re-register them (see
   Section 3). The old plain-text comparison in user login
   (`findOne({ email, password })`) is gone.
3. **User login returns the whole user document, including `password` —
   FIXED in Week 5.** The login, user-list and profile responses now strip
   the `password` field before sending.
4. **Inconsistent error reporting.** Most routes return HTTP 200 with a
   `msg` string for failures; only the Week 3 endpoint and a few
   `catch` blocks use 400/404/500.
5. **Weak validation in places.** `PUT /api/complaint/update/:id` uses
   `findByIdAndUpdate` without `runValidators`, so a status outside the
   enum is accepted. `PUT /api/user/update/:id` applies the whole request
   body, so a caller can change fields such as `status`.
6. **Unused dependencies.** `nodemailer` is installed but never used
   (no mail is sent anywhere). `bcryptjs` is now used (see 2, fixed in
   Week 5).
7. **Hard delete is the exception, not the rule.** College, session,
   complaint-type and user "deletes" only set `status: "delete"`;
   only forum posts are really deleted.
8. **Automated tests.** The suite (Week 3–5) covers the complaint,
   user, admin and complaint-type routers, with stubbed models rather
   than a live database. The college, session and forum routers have
   no automated tests yet.
9. **No live-database test was run for Week 3.** There is no MongoDB in
   this environment, so the new endpoint was verified by route tests
   (Section 6) and syntax checks only — not against a real database.
   Run `npm run seed` and exercise the endpoint with `curl` once a
   MongoDB is available.
