// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  calculateAttendance,
  getStatus,
  withAttendance,
  countByStatus,
  STATUS,
} from "../src/register.js";
import learners from "../../../data/learners.json" with { type: "json" };

test("calculateAttendance gives a percentage to one decimal place", () => {
  assert.equal(calculateAttendance(18, 20), 90);
  assert.equal(calculateAttendance(7, 12), 58.3);
});

test("calculateAttendance is 0 when no sessions have run", () => {
  assert.equal(calculateAttendance(0, 0), 0);
});

test("getStatus: on a break wins, whatever the attendance", () => {
  assert.equal(getStatus(40, true), STATUS.ON_BREAK);
});

// TODO Task 3 – boundary tests for getStatus.
// Use the test plan from Designing and Using Artefacts: 95, 94.9, 90 and 89.9.
// test("getStatus: 95 is On track", () => { ... });

test("withAttendance doesn't change the original array", () => {
  const copy = structuredClone(learners);
  withAttendance(learners);
  assert.deepEqual(learners, copy);
});

test("countByStatus matches the dashboard", () => {
  assert.deepEqual(countByStatus(learners), {
    [STATUS.ON_TRACK]: 6,
    [STATUS.AT_RISK]: 3,
    [STATUS.NEEDS_SUPPORT]: 4,
    [STATUS.ON_BREAK]: 2,
  });
});
