// Tests for the user and admin API routes (YuvaIntern Week 5, Task 5):
// server/routes/userRoute.js and server/routes/adminRoute.js.
//
// What this proves, after the Week 5 password fix:
//   - Registration stores a bcrypt hash, never the plain password.
//   - Login compares the supplied password against the stored hash.
//   - Login, user-list and profile responses never include the password.
//   - Change-password checks the old password against the hash and
//     stores the new one hashed.
//   - Block/unblock change whether login works.
//
// Run with:  npm test        (from the server/ folder)
// Runner:    Node's built-in test runner — no extra test dependency.
//
// How the tests work without a live MongoDB: same approach as
// complaint.test.js — the User and Admin Mongoose models are replaced
// with small in-memory fakes (via require.cache) BEFORE the routers are
// loaded. The fake users' passwords are real bcrypt hashes (made with
// bcrypt.hashSync here), so bcrypt.compare in the route code runs for
// real. The routers run for real on an Express app on a random local
// port, and the tests call them over HTTP with the global fetch.
//
// What this does NOT prove: the same queries against a real MongoDB.
// That needs a running MongoDB; see server/API.md.

const test = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const bcrypt = require("bcryptjs");

// The admin login signs a JWT; the test secret is set here, before the
// admin router is loaded. It is only used inside this test process.
process.env.JWT_SECRET = "test-secret-for-yuvaintern-task5";

// ---------------------------------------------------------------------------
// In-memory stand-in for the User model
// ---------------------------------------------------------------------------
const ACTIVE_USER_ID = "507f1f77bcf86cd799439021";
const INACTIVE_USER_ID = "507f1f77bcf86cd799439022";

function makeUserRecord(data) {
  const rec = { ...data };
  // Mutations to the record land on the stored object itself, so save()
  // only has to exist; the route code calls it after changing a password.
  rec.save = async () => rec;
  return rec;
}

const userStore = [
  makeUserRecord({
    _id: ACTIVE_USER_ID,
    name: "Test Student",
    father: "Test Father",
    email: "student@test.com",
    mobile: "9876543210",
    gender: "Male",
    dob: "2005-01-15",
    password: bcrypt.hashSync("student123", 10),
    sessionId: "507f1f77bcf86cd799439031",
    collegeId: "507f1f77bcf86cd799439032",
    course: "B.Tech Computer Science",
    enrollment: "TEST/2024/001",
    address: "Test Address",
    status: "active",
  }),
  makeUserRecord({
    _id: INACTIVE_USER_ID,
    name: "Blocked Student",
    father: "Blocked Father",
    email: "blocked@test.com",
    mobile: "9876543211",
    gender: "Female",
    dob: "2005-02-20",
    password: bcrypt.hashSync("blocked123", 10),
    sessionId: "507f1f77bcf86cd799439031",
    collegeId: "507f1f77bcf86cd799439032",
    course: "B.Tech IT",
    enrollment: "TEST/2024/002",
    address: "Test Address 2",
    status: "inactive",
  }),
];

// A minimal Mongoose-query lookalike: populate() chains and the whole
// chain is awaitable, like a real query.
function query(result) {
  const q = {
    populate: () => q,
    sort: () => q,
    then: (resolve, reject) => Promise.resolve(result).then(resolve, reject),
    catch: (reject) => Promise.resolve(result).catch(reject),
  };
  return q;
}

const fakeUserModel = {
  findOne: async (filter) =>
    userStore.find((u) =>
      Object.entries(filter).every(([key, value]) => u[key] === value)
    ) || null,
  create: async (data) => {
    const rec = makeUserRecord({
      _id: `507f1f77bcf86cd7994390${50 + userStore.length}`,
      ...data,
    });
    userStore.push(rec);
    return rec;
  },
  find: (filter) => {
    let list = userStore;
    if (filter && filter.status && filter.status.$in) {
      list = list.filter((u) => filter.status.$in.includes(u.status));
    }
    return query(list);
  },
  findById: (id) =>
    query(userStore.find((u) => u._id === id) || null),
  findByIdAndUpdate: async (id, update) => {
    const rec = userStore.find((u) => u._id === id);
    if (rec) Object.assign(rec, update);
    return rec || null;
  },
};

// ---------------------------------------------------------------------------
// In-memory stand-in for the Admin model
// ---------------------------------------------------------------------------
const ADMIN_ID = "507f1f77bcf86cd799439041";

const adminStore = [];

function FakeAdmin(data) {
  // The first admin created gets the known ADMIN_ID below, so the
  // login test can assert on it.
  this._id =
    adminStore.length === 0
      ? ADMIN_ID
      : `507f1f77bcf86cd7994390${70 + adminStore.length}`;
  Object.assign(this, data);
}
FakeAdmin.prototype.save = async function () {
  const i = adminStore.findIndex((a) => a._id === this._id);
  if (i >= 0) adminStore[i] = this;
  else adminStore.push(this);
  return this;
};
FakeAdmin.countDocuments = async () => adminStore.length;
FakeAdmin.findOne = async (filter) =>
  adminStore.find((a) => a.email === filter.email) || null;
FakeAdmin.findById = async (id) =>
  adminStore.find((a) => a._id === id) || null;

// Install the fakes BEFORE the routers are required, because the routers
// require ../models/User and ../models/Admin at load time.
const userModelPath = require.resolve("../models/User");
require.cache[userModelPath] = {
  id: userModelPath,
  filename: userModelPath,
  loaded: true,
  exports: fakeUserModel,
};
const adminModelPath = require.resolve("../models/Admin");
require.cache[adminModelPath] = {
  id: adminModelPath,
  filename: adminModelPath,
  loaded: true,
  exports: FakeAdmin,
};

const userRouter = require("../routes/userRoute");
const adminRouter = require("../routes/adminRoute");

// ---------------------------------------------------------------------------
// Test server
// ---------------------------------------------------------------------------
let baseUrl;
let server;

test.before(async () => {
  const app = express();
  app.use(express.json());
  app.use("/api/user", userRouter);
  app.use("/api/admin", adminRouter);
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

async function get(path) {
  const res = await fetch(`${baseUrl}${path}`);
  return { status: res.status, body: await res.json() };
}

const fullRegistration = {
  name: "New Student",
  father: "New Father",
  email: "new@test.com",
  mobile: "9876543212",
  gender: "Male",
  dob: "2006-03-10",
  password: "newpass123",
  sessionId: "507f1f77bcf86cd799439031",
  collegeId: "507f1f77bcf86cd799439032",
  course: "B.Tech CSE",
  enrollment: "TEST/2024/003",
  address: "Test Address 3",
};

// ---------------------------------------------------------------------------
// User registration
// ---------------------------------------------------------------------------
test("user register rejects a request with missing fields", async () => {
  const { body } = await post("/api/user/register", { name: "Only a name" });
  assert.equal(body.msg, "All Field Are Required");
});

test("user register rejects a duplicate email", async () => {
  const { body } = await post("/api/user/register", {
    ...fullRegistration,
    email: "student@test.com",
    enrollment: "TEST/2024/099",
  });
  assert.equal(body.msg, "Email Already Registered");
});

test("user register rejects a duplicate enrollment number", async () => {
  const { body } = await post("/api/user/register", {
    ...fullRegistration,
    email: "another@test.com",
    enrollment: "TEST/2024/001",
  });
  assert.equal(body.msg, "Enrollment Already Registered");
});

test("user register succeeds and stores a bcrypt hash, not the plain password", async () => {
  const { body } = await post("/api/user/register", fullRegistration);
  assert.equal(body.msg, "Registered Successfully");

  const stored = userStore.find((u) => u.email === "new@test.com");
  assert.ok(stored, "registered user is in the store");
  assert.notEqual(stored.password, "newpass123");
  assert.ok(stored.password.startsWith("$2b$"), "stored value is a bcrypt hash");
  assert.equal(await bcrypt.compare("newpass123", stored.password), true);
});

test("user login works for the newly registered user, with no password in the response", async () => {
  const { body } = await post("/api/user/login", {
    email: "new@test.com",
    password: "newpass123",
  });
  assert.equal(body.msg, "Login Successfully");
  assert.equal(body.user.email, "new@test.com");
  assert.ok(!("password" in body.user), "login response must not include password");
});

// ---------------------------------------------------------------------------
// User login
// ---------------------------------------------------------------------------
test("user login rejects missing fields", async () => {
  const { body } = await post("/api/user/login", { email: "student@test.com" });
  assert.equal(body.msg, "All Field Are Required");
});

test("user login rejects a wrong password", async () => {
  const { body } = await post("/api/user/login", {
    email: "student@test.com",
    password: "wrong-password",
  });
  assert.equal(body.msg, "Invalid Email Or Password");
});

test("user login rejects an unknown email", async () => {
  const { body } = await post("/api/user/login", {
    email: "nobody@test.com",
    password: "whatever123",
  });
  assert.equal(body.msg, "Invalid Email Or Password");
});

test("user login rejects an inactive user", async () => {
  const { body } = await post("/api/user/login", {
    email: "blocked@test.com",
    password: "blocked123",
  });
  assert.equal(body.msg, "User Is Inactive");
});

test("user login succeeds and the response user has no password field", async () => {
  const { body } = await post("/api/user/login", {
    email: "student@test.com",
    password: "student123",
  });
  assert.equal(body.msg, "Login Successfully");
  assert.equal(body.user._id, ACTIVE_USER_ID);
  assert.equal(body.user.name, "Test Student");
  assert.ok(!("password" in body.user), "login response must not include password");
});

// ---------------------------------------------------------------------------
// User list and profile
// ---------------------------------------------------------------------------
test("GET /api/user/user lists users with no password field", async () => {
  const { body } = await get("/api/user/user");
  assert.equal(body.msg, "User Fetched Successfully");
  assert.ok(Array.isArray(body.user));
  assert.ok(body.user.length >= 2);
  for (const u of body.user) {
    assert.ok(!("password" in u), "listed user must not include password");
  }
});

test("GET /api/user/profile/:id returns the user without a password; unknown id is not found", async () => {
  const { body } = await get(`/api/user/profile/${ACTIVE_USER_ID}`);
  assert.equal(body.msg, "Profile Found");
  assert.equal(body.user.email, "student@test.com");
  assert.ok(!("password" in body.user), "profile response must not include password");

  const missing = await get("/api/user/profile/507f1f77bcf86cd799439099");
  assert.equal(missing.body.msg, "User Not Found");
});

// ---------------------------------------------------------------------------
// User change-password, block and unblock
// ---------------------------------------------------------------------------
test("user change-password rejects a wrong old password", async () => {
  const { body } = await put(`/api/user/changepassword/${ACTIVE_USER_ID}`, {
    oldPassword: "not-the-password",
    newPassword: "brand-new-123",
  });
  assert.equal(body.msg, "Old Password Incorrect");
});

test("user change-password rejects a new password equal to the old one", async () => {
  const { body } = await put(`/api/user/changepassword/${ACTIVE_USER_ID}`, {
    oldPassword: "student123",
    newPassword: "student123",
  });
  assert.equal(body.msg, "New Password cannot be the same as Old Password");
});

test("user change-password stores a new hash: old password stops working, new one works", async () => {
  const { body } = await put(`/api/user/changepassword/${ACTIVE_USER_ID}`, {
    oldPassword: "student123",
    newPassword: "student456",
  });
  assert.equal(body.msg, "Password Changed Successfully");

  const stored = userStore.find((u) => u._id === ACTIVE_USER_ID);
  assert.notEqual(stored.password, "student456");
  assert.equal(await bcrypt.compare("student456", stored.password), true);

  const oldLogin = await post("/api/user/login", {
    email: "student@test.com",
    password: "student123",
  });
  assert.equal(oldLogin.body.msg, "Invalid Email Or Password");

  const newLogin = await post("/api/user/login", {
    email: "student@test.com",
    password: "student456",
  });
  assert.equal(newLogin.body.msg, "Login Successfully");
});

test("user block stops login and unblock restores it", async () => {
  const registered = userStore.find((u) => u.email === "new@test.com");
  const blocked = await put(`/api/user/block/${registered._id}`);
  assert.equal(blocked.body.msg, "User Blocked Successfully");

  const loginWhileBlocked = await post("/api/user/login", {
    email: "new@test.com",
    password: "newpass123",
  });
  assert.equal(loginWhileBlocked.body.msg, "User Is Inactive");

  const unblocked = await put(`/api/user/unblock/${registered._id}`);
  assert.equal(unblocked.body.msg, "User Activated Successfully");

  const loginAfter = await post("/api/user/login", {
    email: "new@test.com",
    password: "newpass123",
  });
  assert.equal(loginAfter.body.msg, "Login Successfully");
});

// ---------------------------------------------------------------------------
// Admin registration and login
// ---------------------------------------------------------------------------
test("admin register succeeds and stores a bcrypt hash", async () => {
  const { body } = await post("/api/admin/register", {
    name: "Test Admin",
    email: "admin@test.com",
    password: "adminpass123",
  });
  assert.equal(body.msg, "Admin Register Successfully");

  const stored = adminStore.find((a) => a.email === "admin@test.com");
  assert.ok(stored, "registered admin is in the store");
  assert.notEqual(stored.password, "adminpass123");
  assert.ok(stored.password.startsWith("$2b$"), "stored value is a bcrypt hash");
  assert.equal(await bcrypt.compare("adminpass123", stored.password), true);
});

test("admin register refuses a second admin", async () => {
  const { body } = await post("/api/admin/register", {
    name: "Second Admin",
    email: "admin2@test.com",
    password: "secondpass123",
  });
  assert.equal(body.msg, "Admin already exist");
});

test("admin login rejects an unknown email", async () => {
  const { body } = await post("/api/admin/login", {
    email: "nobody@test.com",
    password: "whatever123",
  });
  assert.equal(body.msg, "Email Not Found");
});

test("admin login rejects a wrong password", async () => {
  const { body } = await post("/api/admin/login", {
    email: "admin@test.com",
    password: "wrong-password",
  });
  assert.equal(body.success, false);
  assert.equal(body.msg, "Password is Incorrect");
});

test("admin login succeeds with a token and no password in the response", async () => {
  const { body } = await post("/api/admin/login", {
    email: "admin@test.com",
    password: "adminpass123",
  });
  assert.equal(body.success, true);
  assert.equal(body.msg, "success");
  assert.equal(body.adminId, ADMIN_ID);
  assert.equal(body.name, "Test Admin");
  assert.ok(typeof body.token === "string" && body.token.split(".").length === 3, "a JWT is returned");
  assert.ok(!("password" in body), "login response must not include password");
});

// ---------------------------------------------------------------------------
// Admin change-password
// ---------------------------------------------------------------------------
test("admin change-password rejects a wrong current password", async () => {
  const { body } = await put(`/api/admin/changepassword/${ADMIN_ID}`, {
    currentPassword: "not-the-password",
    newPassword: "brand-new-123",
  });
  assert.equal(body.success, false);
  assert.equal(body.msg, "Current Password is Incorrect");
});

test("admin change-password rejects a new password equal to the current one", async () => {
  const { body } = await put(`/api/admin/changepassword/${ADMIN_ID}`, {
    currentPassword: "adminpass123",
    newPassword: "adminpass123",
  });
  assert.equal(body.success, false);
  assert.equal(body.msg, "New Password cannot be the same as Current Password");
});

test("admin change-password stores a new hash: old password stops working, new one works", async () => {
  const { body } = await put(`/api/admin/changepassword/${ADMIN_ID}`, {
    currentPassword: "adminpass123",
    newPassword: "adminpass456",
  });
  assert.equal(body.success, true);
  assert.equal(body.msg, "Password Changed Successfully");

  const stored = adminStore.find((a) => a._id === ADMIN_ID);
  assert.notEqual(stored.password, "adminpass456");
  assert.equal(await bcrypt.compare("adminpass456", stored.password), true);

  const oldLogin = await post("/api/admin/login", {
    email: "admin@test.com",
    password: "adminpass123",
  });
  assert.equal(oldLogin.body.success, false);

  const newLogin = await post("/api/admin/login", {
    email: "admin@test.com",
    password: "adminpass456",
  });
  assert.equal(newLogin.body.success, true);
  assert.ok(newLogin.body.token, "a token is returned for the new password");
});
