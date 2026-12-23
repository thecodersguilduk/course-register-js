// Task 3 stretch: mocking. sendReminders() talks to the outside world through `notify`, so pass in a fake.
import { describe, test, expect, vi } from "vitest";
import { sendReminders } from "../src/reminders.js";

const learner = (name, sessionsAttended, sessionsRun = 12, onBreak = false) => ({ name, cohort: "Hare", sessionsAttended, sessionsRun, onBreak });

describe("sendReminders", () => {
  test("messages a learner who needs support", () => {
    const notify = vi.fn(); // a fake that records how it was called
    sendReminders([learner("Maya Singh", 7)], notify);
    expect(notify).toHaveBeenCalledTimes(1);
    expect(notify).toHaveBeenCalledWith("Maya Singh", expect.stringContaining("58.3%"));
  });

  // TODO Task 3 stretch
  test.todo("doesn't message anyone on track, or anyone on a break (not.toHaveBeenCalled)");
  test.todo("returns how many messages it sent");
  test.todo("throws a TypeError if notify isn't a function (expect(() => ...).toThrow(TypeError))");
});
