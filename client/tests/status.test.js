// Unit tests for the shared status helper (YuvaIntern Week 5, Task 5):
// client/src/utils/status.js.
//
// This is the one pure, testable function in the front end: the
// complaint-status → badge-colour mapping that used to be copied in
// three pages (MyComplaint, ComplaintDetail, admin Complaints) and now
// lives in one place. Everything else in the client is React rendering
// or Axios calls, which need a browser and a running back end — those
// are covered by the manual test checklist in the Week 5 report and by
// the client production build (`npm run build`), not by unit tests.
//
// Run with:  npm test        (from the client/ folder)
// Runner:    Node's built-in test runner — no extra test dependency.

import test from "node:test";
import assert from "node:assert/strict";
import { getComplaintBadgeVariant } from "../src/utils/status.js";

test("Pending maps to warning (yellow)", () => {
  assert.equal(getComplaintBadgeVariant("Pending"), "warning");
});

test("In Progress maps to info (blue)", () => {
  assert.equal(getComplaintBadgeVariant("In Progress"), "info");
});

test("Not Proceed maps to danger (red)", () => {
  assert.equal(getComplaintBadgeVariant("Not Proceed"), "danger");
});

test("Closed maps to success (green)", () => {
  assert.equal(getComplaintBadgeVariant("Closed"), "success");
});

test("an unknown status falls back to secondary, never undefined", () => {
  assert.equal(getComplaintBadgeVariant("Something Else"), "secondary");
});

test("a missing status falls back to secondary", () => {
  assert.equal(getComplaintBadgeVariant(undefined), "secondary");
  assert.equal(getComplaintBadgeVariant(null), "secondary");
  assert.equal(getComplaintBadgeVariant(""), "secondary");
});
