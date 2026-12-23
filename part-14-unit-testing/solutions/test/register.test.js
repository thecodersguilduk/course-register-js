// Task 3 model answer
import { describe, test, expect } from "vitest";
import { getStatus, calculateAttendance, withAttendance, countByStatus, STATUS } from "../src/register.js";
import learners from "../../../data/learners.json";

describe("getStatus", () => {
  test("returns On track for 96%", () => {
    const attendance = 96; // arrange
    const status = getStatus(attendance); // act
    expect(status).toBe(STATUS.ON_TRACK); // assert
  });

  test("returns On a break whatever the attendance", () => {
    expect(getStatus(100, true)).toBe(STATUS.ON_BREAK);
  });

  // This table found the bug: exactly 95% came back as At risk because the code used > 95
  test.each([
    [95, STATUS.ON_TRACK],
    [94.9, STATUS.AT_RISK],
    [90, STATUS.AT_RISK],
    [89.9, STATUS.NEEDS_SUPPORT],
    [0, STATUS.NEEDS_SUPPORT],
  ])("returns the right status for %s%%: %s", (attendance, expected) => {
    expect(getStatus(attendance)).toBe(expected);
  });
});

describe("calculateAttendance", () => {
  test("returns 0 when no sessions have run (not NaN)", () => {
    expect(calculateAttendance(0, 0)).toBe(0);
  });

  test("returns 91.7 for 11 of 12", () => {
    expect(calculateAttendance(11, 12)).toBeCloseTo(91.7);
  });

  test("returns 100 for full attendance", () => {
    expect(calculateAttendance(12, 12)).toBe(100);
  });
});

describe("withAttendance", () => {
  test("keeps every learner", () => {
    expect(withAttendance(learners)).toHaveLength(learners.length);
  });

  test("adds attendance and status to each learner", () => {
    const [liam] = withAttendance([{ name: "Liam Evans", sessionsAttended: 11, sessionsRun: 12, onBreak: false }]);
    expect(liam).toEqual({ name: "Liam Evans", sessionsAttended: 11, sessionsRun: 12, onBreak: false, attendance: 91.7, status: STATUS.AT_RISK });
  });

  test("doesn't change the original array", () => {
    const original = structuredClone(learners);
    const result = withAttendance(learners);
    expect(learners).toEqual(original); // same contents as before
    expect(result).not.toBe(learners); // a new array, not the same one
    expect(learners[0]).not.toHaveProperty("status");
  });
});

describe("countByStatus", () => {
  test("counts add up to the number of learners", () => {
    const counts = countByStatus(learners);
    const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
    expect(total).toBe(learners.length);
  });

  test("counts a learner on a break as On a break", () => {
    expect(countByStatus([{ sessionsAttended: 0, sessionsRun: 12, onBreak: true }])[STATUS.ON_BREAK]).toBe(1);
  });
});
