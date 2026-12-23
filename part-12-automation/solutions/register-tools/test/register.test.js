// Part 12 SOLUTION: the starter tests, plus the Task 3 boundary tests and the Task 5 tests.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  calculateAttendance,
  getStatus,
  withAttendance,
  countByStatus,
  sessionsToReach,
  STATUS,
} from "../src/register.js";
import learners from "../../../data/learners.json" with { type: "json" };

const byName = (name) => learners.find((l) => l.name === name);

test("calculateAttendance gives a percentage to one decimal place", () => {
  assert.equal(calculateAttendance(18, 20), 90);
  assert.equal(calculateAttendance(7, 12), 58.3);
});

test("calculateAttendance is 0 when no sessions have run", () => {
  assert.equal(calculateAttendance(0, 0), 0);
});

test("getStatus: on a break wins, whatever the attendance", () => {
  assert.equal(getStatus(40, true), STATUS.ON_BREAK);
  assert.equal(getStatus(100, true), STATUS.ON_BREAK);
});

// Task 3: boundary values from the Designing and Using Artefacts test plan
test("getStatus: 95 is On track", () =>
  assert.equal(getStatus(95), STATUS.ON_TRACK));
test("getStatus: 94.9 is At risk", () =>
  assert.equal(getStatus(94.9), STATUS.AT_RISK));
test("getStatus: 90 is At risk", () =>
  assert.equal(getStatus(90), STATUS.AT_RISK));
test("getStatus: 89.9 is Needs support", () =>
  assert.equal(getStatus(89.9), STATUS.NEEDS_SUPPORT));
test("getStatus: 0 and 100 are handled", () => {
  assert.equal(getStatus(0), STATUS.NEEDS_SUPPORT);
  assert.equal(getStatus(100), STATUS.ON_TRACK);
});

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

// Task 5
test("sessionsToReach: 0 when the learner is already there", () => {
  assert.equal(sessionsToReach(byName("Asha Patel")), 0); // 20 of 20
});

test("sessionsToReach: Ben Okafor needs 20 to reach 95%", () => {
  assert.equal(sessionsToReach(byName("Ben Okafor")), 20); // 18 of 20 → 38 of 40
});

test("sessionsToReach: Maya Singh needs 88 to reach 95%", () => {
  assert.equal(sessionsToReach(byName("Maya Singh")), 88); // 7 of 12 → 95 of 100
});

test("sessionsToReach: a different target", () => {
  assert.equal(sessionsToReach(byName("Chloe Martin"), 90), 30); // 15 of 20 → 45 of 50
});

test("sessionsToReach: null when on a break", () => {
  assert.equal(sessionsToReach(byName("Ella Hughes")), null);
});

test("sessionsToReach: null when 100% can't be reached", () => {
  assert.equal(sessionsToReach(byName("Ben Okafor"), 100), null);
  assert.equal(sessionsToReach(byName("Asha Patel"), 100), 0);
});

test("sessionsToReach: no sessions run yet means nothing to make up", () => {
  assert.equal(
    sessionsToReach({ sessionsAttended: 0, sessionsRun: 0, onBreak: false }),
    0,
  );
});

test("sessionsToReach: rejects a silly target", () => {
  assert.throws(() => sessionsToReach(byName("Ben Okafor"), 120), RangeError);
  assert.throws(() => sessionsToReach(byName("Ben Okafor"), 0), RangeError);
});

test("sessionsToReach doesn't change the learner", () => {
  const ben = structuredClone(byName("Ben Okafor"));
  sessionsToReach(ben);
  assert.deepEqual(ben, byName("Ben Okafor"));
});
