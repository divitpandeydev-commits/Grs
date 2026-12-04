// Tests for the complaint-type API routes (YuvaIntern Week 5, Task 5):
// server/routes/complainttypeRoute.js.
//
// Covers registration (including the duplicate-name check), listing,
// the active-only list, update, soft delete and the status patch.
//
// Run with:  npm test        (from the server/ folder)
// Runner:    Node's built-in test runner — no extra test dependency.
//
// How the tests work without a live MongoDB: same approach as
// complaint.test.js — the ComplaintType Mongoose model is replaced with
// a small in-memory fake (via require.cache) BEFORE the router is
// loaded. The router runs for real on an Express app on a random local
// port, and the tests call it over HTTP with the global fetch.
//
// What this does NOT prove: the same queries against a real MongoDB.
// That needs a running MongoDB; see server/API.md.

const test = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");

// ---------------------------------------------------------------------------
// In-memory stand-in for the ComplaintType model
// ---------------------------------------------------------------------------
const typeStore = [];

function FakeComplaintType(data) {
  this._id = `507f1f77bcf86cd7994390${80 + typeStore.length}`;
  Object.assign(this, data);
  if (!this.status) this.status = "active";
}
FakeComplaintType.prototype.save = async function () {
  const i = typeStore.findIndex((t) => t._id === this._id);
  if (i >= 0) typeStore[i] = this;
  else typeStore.push(this);
  return this;
};
FakeComplaintType.findOne = async (filter) =>
  typeStore.find((t) => t.name === filter.name) || null;
FakeComplaintType.find = async (filter) => {
  if (!filter || !filter.status) return [...typeStore];
  if (filter.status.$in) {
    return typeStore.filter((t) => filter.status.$in.includes(t.status));
  }
  return typeStore.filter((t) => t.status === filter.status);
};
FakeComplaintType.findByIdAndUpdate = async (id, update) => {
  const rec = typeStore.find((t) => t._id === id);
  if (rec) Object.assign(rec, update);
  return rec || null;
};

// Install the fake BEFORE the router is required, because the router
// requires ../models/complaintType at load time.
const modelPath = require.resolve("../models/complaintType");
require.cache[modelPath] = {
  id: modelPath,
  filename: modelPath,
  loaded: true,
  exports: FakeComplaintType,
};

const complaintTypeRouter = require("../routes/complainttypeRoute");

// ---------------------------------------------------------------------------
// Test server
// ---------------------------------------------------------------------------
let baseUrl;
let server;

test.before(async () => {
  const app = express();
  app.use(express.json());
  app.use("/api/complainttype", complaintTypeRouter);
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

async function post(path, body) {
  const res = await fetch(`${baseUrl}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return { status: res.status, body: await res.json() };
}

async function put(path, body) {
  const res = await fetch(`${baseUrl}${path}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body || {}),
  });
  return { status: res.status, body: await res.json() };
}

async function patch(path, body) {
  const res = await fetch(`${baseUrl}${path}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body || {}),
  });
  return { status: res.status, body: await res.json() };
}

async function del(path) {
  const res = await fetch(`${baseUrl}${path}`, { method: "DELETE" });
  return { status: res.status, body: await res.json() };
}

async function get(path) {
  const res = await fetch(`${baseUrl}${path}`);
  return { status: res.status, body: await res.json() };
}

test("complaint-type register rejects missing fields", async () => {
  const { body } = await post("/api/complainttype/register", {
    name: "Library",
  });
  assert.equal(body.msg, "All field are Mandatory");
});

test("complaint-type register succeeds", async () => {
  const { body } = await post("/api/complainttype/register", {
    name: "Library",
    description: "Issues about the library and reading hall.",
  });
  assert.equal(body.msg, "Complaint Type Registered");
  assert.ok(typeStore.find((t) => t.name === "Library"), "type is stored");
});

test("complaint-type register rejects a duplicate name", async () => {
  const { body } = await post("/api/complainttype/register", {
    name: "Library",
    description: "A second library type.",
  });
  assert.equal(body.msg, "Complaint Type Already Exist");
});

test("complaint-type show lists the registered types", async () => {
  const { body } = await get("/api/complainttype/show");
  assert.equal(body.msg, "Data fetched");
  assert.equal(body.complaintType.length, 1);
  assert.equal(body.complaintType[0].name, "Library");
});

test("complaint-type active lists only active types", async () => {
  await post("/api/complainttype/register", {
    name: "Canteen",
    description: "Issues about the canteen.",
  });
  const canteen = typeStore.find((t) => t.name === "Canteen");
  await patch(`/api/complainttype/${canteen._id}`, { status: "inactive" });

  const { body } = await get("/api/complainttype/active");
  assert.equal(body.msg, "Complaint Type fetched");
  assert.deepEqual(
    body.complaintType.map((t) => t.name),
    ["Library"]
  );
});

test("complaint-type update changes name and description", async () => {
  const library = typeStore.find((t) => t.name === "Library");
  const { body } = await put(`/api/complainttype/${library._id}`, {
    name: "Library Services",
    description: "Updated description.",
  });
  assert.equal(body.msg, "Complaint Type Update Successfully");
  assert.equal(library.name, "Library Services");
  assert.equal(library.description, "Updated description.");
});

test("complaint-type patch changes the status", async () => {
  const library = typeStore.find((t) => t.name === "Library Services");
  const { body } = await patch(`/api/complainttype/${library._id}`, {
    status: "inactive",
  });
  assert.equal(body.msg, "Status Update");
  assert.equal(library.status, "inactive");

  const active = await get("/api/complainttype/active");
  assert.deepEqual(active.body.complaintType, []);
});

test("complaint-type delete soft-deletes: the type leaves the active list and the shown list", async () => {
  const library = typeStore.find((t) => t.name === "Library Services");
  const { body } = await del(`/api/complainttype/${library._id}`);
  assert.equal(body.msg, "Complaint Type Delete");
  assert.equal(library.status, "delete");

  // Show lists active + inactive types, so the still-inactive Canteen
  // remains; only the deleted Library is gone.
  const shown = await get("/api/complainttype/show");
  assert.deepEqual(
    shown.body.complaintType.map((t) => t.name),
    ["Canteen"]
  );

  const active = await get("/api/complainttype/active");
  assert.deepEqual(active.body.complaintType, []);
});
