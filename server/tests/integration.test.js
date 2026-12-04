// Integration test for YuvaIntern Week 4 (Task 4): the front-end
// detail view talking to the back-end complaint API.
//
// What this checks, from the detail view's point of view
// (client/src/pages/user/ComplaintDetail.jsx):
//   - GET /api/complaint/:id returns the fields the page renders
//     (title, description, status, complaintTypeId name, admin reply,
//     created and updated dates) — the happy path.
//   - A valid id that has no complaint answers 404 — the page's
//     "could not be found" branch.
//   - A malformed id answers 400 — the page treats this as not found too.
//   - A back end that cannot be reached makes the request fail — the
//     page's "could not reach the server" branch (with the copy from
//     the list shown instead, when there is one).
//
// Run with:  npm test        (from the server/ folder)
// Runner:    Node's built-in test runner — no extra test dependency.
//
// How it works without a live MongoDB: same approach as
// complaint.test.js — the Complaint Mongoose model is replaced with a
// small in-memory fake (via require.cache) BEFORE the router is loaded,
// and the real router runs on an Express app on a random local port.
// The requests below are made with the global fetch, exactly as a
// browser page would make them.
//
// What this proves: the route logic and the response shape the front
// end depends on. What it does NOT prove: the same queries against a
// real MongoDB, or the React page rendering in a browser. Those need
// `npm run seed` plus a running MongoDB and a browser; see the
// Week 4 report.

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
  adminReply: "We will extend the hours during exams.",
  createdAt: "2026-12-01T10:00:00.000Z",
  updatedAt: "2026-12-02T09:30:00.000Z",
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
// Test server (the real router, on a random local port)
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

// ---------------------------------------------------------------------------
// The detail view's fetch, step by step
// ---------------------------------------------------------------------------

test("detail view fetch: existing complaint returns every field the page renders", async () => {
  const res = await fetch(`${baseUrl}/api/complaint/${EXISTING_ID}`);
  assert.equal(res.status, 200);

  const body = await res.json();
  assert.equal(body.complaint.title, "Reading hall closes too early");
  assert.equal(body.complaint.description, "The reading hall closes at 6 pm during exams.");
  assert.equal(body.complaint.status, "Pending");
  assert.equal(body.complaint.complaintTypeId.name, "Library");
  assert.equal(body.complaint.adminReply, "We will extend the hours during exams.");
  assert.equal(body.complaint.createdAt, "2026-12-01T10:00:00.000Z");
  assert.equal(body.complaint.updatedAt, "2026-12-02T09:30:00.000Z");
});

test("detail view fetch: missing complaint answers 404 (page shows not found)", async () => {
  const res = await fetch(`${baseUrl}/api/complaint/${MISSING_ID}`);
  assert.equal(res.status, 404);

  const body = await res.json();
  assert.equal(body.msg, "Complaint not found");
});

test("detail view fetch: malformed id answers 400 (page treats it as not found)", async () => {
  const res = await fetch(`${baseUrl}/api/complaint/not-an-objectid`);
  assert.equal(res.status, 400);

  const body = await res.json();
  assert.equal(body.msg, "Invalid complaint id");
});

test("detail view fetch: unreachable back end makes the request fail", async () => {
  // Start a server, note its port, then close it and wait for the
  // close — the port is now dead, which is what "the back end is not
  // running" looks like to the front end. The detail view catches
  // this failure and shows its "could not reach the server" state
  // instead of crashing.
  const deadApp = express();
  const deadServer = deadApp.listen(0);
  const deadPort = await new Promise((resolve) => {
    deadServer.on("listening", () => resolve(deadServer.address().port));
  });
  await new Promise((resolve) => deadServer.close(resolve));

  await assert.rejects(
    fetch(`http://127.0.0.1:${deadPort}/api/complaint/${EXISTING_ID}`),
    (err) => err instanceof Error
  );
});
