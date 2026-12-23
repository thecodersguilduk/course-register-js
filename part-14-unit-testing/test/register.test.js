// Task 3: move your hand-rolled checks into a real test suite. Run with: npm test (or npm run test:watch)
import { describe, test, expect } from "vitest";
import { getStatus, calculateAttendance, withAttendance, countByStatus, STATUS } from "../src/register.js";
import learners from "../../data/learners.json";

describe("getStatus", () => {
  test("returns On track for 96%", () => {
    const attendance = 96; // arrange
    const status = getStatus(attendance); // act
    expect(status).toBe(STATUS.ON_TRACK); // assert
  });

  test("returns On a break whatever the attendance", () => {
    expect(getStatus(100, true)).toBe(STATUS.ON_BREAK);
  });

  // TODO Task 3: the boundaries. Each deserves a test with a name that reads like a sentence.
  // Hint: test.each([[95, STATUS.ON_TRACK], [94.9, STATUS.AT_RISK]])("%s%% is %s", ...) does several in one go.
  test.todo("returns On track for exactly 95%");
  test.todo("returns At risk for 94.9%");
  test.todo("returns At risk for exactly 90%");
  test.todo("returns Needs support for 89.9%");
});

describe("calculateAttendance", () => {
  // TODO Task 3: replace each test.todo with a real test
  test.todo("returns 0 when no sessions have run (not NaN)");
  test.todo("returns 91.7 for 11 of 12 (use toBeCloseTo for decimals)");
});

describe("withAttendance", () => {
  // Hint: toEqual compares contents; toBe checks it's the very same object.
  test.todo("adds attendance and status to each learner");
  test.todo("doesn't change the original array");
  test("keeps every learner", () => {
    expect(withAttendance(learners)).toHaveLength(learners.length);
  });
});

describe("countByStatus", () => {
  test.todo("counts add up to the number of learners");
});
