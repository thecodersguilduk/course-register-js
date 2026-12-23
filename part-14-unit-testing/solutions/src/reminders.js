import { STATUS, withAttendance } from "./register.js";

// Sends one message to each learner who needs support (not anyone on a break).
// `notify` is passed in, so the real version can send an email and a test can pass a fake.
// Returns how many messages were sent.
export function sendReminders(learners, notify) {
  if (typeof notify !== "function") throw new TypeError("sendReminders needs a notify function");

  const needSupport = withAttendance(learners).filter((learner) => learner.status === STATUS.NEEDS_SUPPORT);
  for (const learner of needSupport) {
    notify(learner.name, `Hi ${learner.name.split(" ")[0]}, your attendance is ${learner.attendance}%. Let's talk at your next coaching session.`);
  }
  return needSupport.length;
}
