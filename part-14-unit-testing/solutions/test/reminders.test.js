// Task 3 stretch model answer: mocking the outside world
import { describe, test, expect, vi, beforeEach } from "vitest";
import { sendReminders } from "../src/reminders.js";

const learner = (name, sessionsAttended, sessionsRun = 12, onBreak = false) => ({ name, cohort: "Hare", sessionsAttended, sessionsRun, onBreak });

describe("sendReminders", () => {
  let notify;

  beforeEach(() => {
    notify = vi.fn(); // a fresh fake for every test, so calls never leak between tests
  });

  test("messages a learner who needs support", () => {
    sendReminders([learner("Maya Singh", 7)], notify);
    expect(notify).toHaveBeenCalledTimes(1);
    expect(notify).toHaveBeenCalledWith("Maya Singh", expect.stringContaining("58.3%"));
  });

  test("doesn't message anyone on track, or anyone on a break", () => {
    sendReminders([learner("Noah Bennett", 12), learner("Olivia Grant", 0, 12, true)], notify);
    expect(notify).not.toHaveBeenCalled();
  });

  test("returns how many messages it sent", () => {
    const sent = sendReminders([learner("Maya Singh", 7), learner("Katie Brennan", 12), learner("Sam Test", 3)], notify);
    expect(sent).toBe(2);
    expect(notify).toHaveBeenCalledTimes(2);
  });

  test("uses the learner's first name in the message", () => {
    sendReminders([learner("Maya Singh", 7)], notify);
    expect(notify.mock.calls[0][1]).toMatch(/^Hi Maya,/);
  });

  test("throws a TypeError if notify isn't a function", () => {
    expect(() => sendReminders([], undefined)).toThrow(TypeError);
  });
});
