// Tests for the complaint API routes (server/routes/complaintRoute.js).
//
// Run with:  npm test        (from the server/ folder)
// Runner:    Node's built-in test runner — no extra test dependency.
//
// How the tests work without a live MongoDB:
// The route file talks to MongoDB only through the Complaint Mongoose
// model, so the tests replace that one module with a small in-memory
// fake (via require.cache) BEFORE the router is loaded. The fake keeps
// a single complaint and answers findById / find / create /
// findByIdAndUpdate. The router itself runs for real on an Express app
// listening on a random local port, and the tests call it over HTTP
// with the global fetch, exactly as the front end would.
//
// What this proves: the route logic — status codes, response shapes,
// validation and 404 handling. What it does NOT prove: that the same
// queries work against a real MongoDB. That needs `npm run seed` plus
// a running MongoDB; see server/API.md.

const test = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");

// ---------------------------------------------------------------------------
// In-memory stand-in for the Complaint model
// ---------------------------------------------------------------------------
const EXISTING_ID = "507f1f77bcf86cd799439011";
const MISSING_ID = "507f1f77bcf86cd799439099";

const storedComplaint = {
  _id: EXISTING_ID,
  userId: { _id: "507f1f77bcf86cd799439021", name: "Test Student" },
  complaintTypeId: { _id: "507f1f77bcf86cd799439031", name: "Library" },
  title: "Reading hall closes too early",
  description: "The reading hall closes at 6 pm during exams.",
  status: "Pending",
  adminReply: "",
  createdAt: "2026-12-01T10:00:00.000Z",
  updatedAt: "2026-12-01T10:00:00.000Z",
};

// A minimal Mongoose-query lookalike: populate()/sort() chain and the
// whole chain is awaitable, like a real query.
function query(result) {
  const q = {
    populate: () => q,
    sort: () => q,
    then: (resolve, reject) => Promise.resolve(result).then(resolve, reject),
    catch: (reject) => Promise.resolve(result).catch(reject),
  };
  return q;
}

const fakeComplaintModel = {
  findById: (id) =>
    query(id === EXISTING_ID ? { ...storedComplaint } : null),
  find: () => query([{ ...storedComplaint }]),
  create: async (data) => ({ _id: "507f1f77bcf86cd799439055", ...data }),
  findByIdAndUpdate: async () => ({ ...storedComplaint }),
};

// Install the fake BEFORE the router is required, because the router
// requires ../models/Complaint at load time.
const modelPath = require.resolve("../models/Complaint");
require.cache[modelPath] = {
  id: modelPath,
  filename: modelPath,
  loaded: true,
  exports: fakeComplaintModel,
};

const complaintRouter = require("../routes/complaintRoute");

// ---------------------------------------------------------------------------
// Test server
// ---------------------------------------------------------------------------
let baseUrl;
let server;

test.before(async () => {
  const app = express();
  app.use(express.json());
  app.use("/api/complaint", complaintRouter);
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      baseUrl = `http://127.0.0.1:${server.address().port}`;
      resolve();
    });
  });
});

test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

async function get(path) {
  const res = await fetch(`${baseUrl}${path}`);
  return { status: res.status, body: await res.json() };
}

// ---------------------------------------------------------------------------
// GET /api/complaint/:id — the endpoint added in YuvaIntern Week 3
// ---------------------------------------------------------------------------
test("GET /api/complaint/:id returns the complaint when it exists", async () => {
  const { status, body } = await get(`/api/complaint/${EXISTING_ID}`);
  assert.equal(status, 200);
  assert.equal(body.complaint._id, EXISTING_ID);
  assert.equal(body.complaint.title, "Reading hall closes too early");
  assert.equal(body.complaint.status, "Pending");
});

test("GET /api/complaint/:id returns 404 when no complaint has that id", async () => {
  const { status, body } = await get(`/api/complaint/${MISSING_ID}`);
  assert.equal(status, 404);
  assert.equal(body.msg, "Complaint not found");
});

test("GET /api/complaint/:id returns 400 for a malformed id", async () => {
  const { status, body } = await get("/api/complaint/not-an-id");
  assert.equal(status, 400);
  assert.equal(body.msg, "Invalid complaint id");
});

test("GET /api/complaint/:id returns 400 for a short numeric id", async () => {
  const { status, body } = await get("/api/complaint/123");
  assert.equal(status, 400);
  assert.equal(body.msg, "Invalid complaint id");
});

test("GET /api/complaint/:id returns 400 for a 12-character id (Mongoose 9 only accepts 24-hex-character ids)", async () => {
  const { status, body } = await get("/api/complaint/123456789012");
  assert.equal(status, 400);
  assert.equal(body.msg, "Invalid complaint id");
});

// ---------------------------------------------------------------------------
// Pre-existing complaint routes (regression checks, same fake model)
// ---------------------------------------------------------------------------
test("GET /api/complaint/all returns the complaints list", async () => {
  const { status, body } = await get("/api/complaint/all");
  assert.equal(status, 200);
  assert.equal(body.complaints.length, 1);
  assert.equal(body.complaints[0]._id, EXISTING_ID);
});

test("GET /api/complaint/user/:id returns that user's complaints", async () => {
  const { status, body } = await get(
    "/api/complaint/user/507f1f77bcf86cd799439021"
  );
  assert.equal(status, 200);
  assert.equal(body.complaints.length, 1);
});

test("POST /api/complaint/add rejects a request with missing fields", async () => {
  const res = await fetch(`${baseUrl}/api/complaint/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Only a title" }),
  });
  const body = await res.json();
  assert.equal(body.msg, "All fields are mandatory");
});

test("POST /api/complaint/add accepts a complete complaint", async () => {
  const res = await fetch(`${baseUrl}/api/complaint/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: "507f1f77bcf86cd799439021",
      complaintTypeId: "507f1f77bcf86cd799439031",
      title: "Broken fan in classroom",
      description: "The ceiling fan in room 4 does not work.",
    }),
  });
  const body = await res.json();
  assert.equal(res.status, 200);
  assert.equal(body.msg, "Complaint Submitted Successfully");
  assert.equal(body.complaint.title, "Broken fan in classroom");
});

test("PUT /api/complaint/update/:id updates status and admin reply", async () => {
  const res = await fetch(`${baseUrl}/api/complaint/update/${EXISTING_ID}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "In Progress", adminReply: "Looking into it." }),
  });
  const body = await res.json();
  assert.equal(res.status, 200);
  assert.equal(body.msg, "Complaint Updated Successfully");
});
