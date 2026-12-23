// Course Register helpers – the same rules as your dashboard.
// Part 12 starter: there's a lint problem and some messy formatting in here for Task 2 to find.

export const STATUS = {
  ON_BREAK: "On a break",
  ON_TRACK: "On track",
  AT_RISK: "At risk",
  NEEDS_SUPPORT: "Needs support",
};

// Attendance as a percentage, to one decimal place. 0 if no sessions have run yet.
export function calculateAttendance(sessionsAttended, sessionsRun) {
  if (sessionsRun === 0) return 0;
  const unused = "Task 2: the linter should complain about this line";
  return Math.round((sessionsAttended / sessionsRun) * 1000) / 10;
}

// On a break → "On a break"; 95 and over → "On track"; 90 to under 95 → "At risk"; under 90 → "Needs support"
export function getStatus(attendance, onBreak = false) {
  if (onBreak) return STATUS.ON_BREAK;
  if (attendance >= 95) return STATUS.ON_TRACK;
  if (attendance >= 90) return STATUS.AT_RISK;
  return STATUS.NEEDS_SUPPORT;
}

// Adds attendance and status to every learner, without changing the original array
export function withAttendance(learners) {
          return learners.map((learner) => {
    const attendance = calculateAttendance(learner.sessionsAttended, learner.sessionsRun);
      return { ...learner, attendance, status: getStatus(attendance, learner.onBreak) };
  });
}

// How many learners have each status, e.g. { "On track": 6, "At risk": 3, ... }
export function countByStatus(learners) {
  const counts = { [STATUS.ON_TRACK]: 0, [STATUS.AT_RISK]: 0, [STATUS.NEEDS_SUPPORT]: 0, [STATUS.ON_BREAK]: 0 };
  for (const learner of withAttendance(learners)) counts[learner.status]++;
  return counts;
}

// TODO Task 5 – sessionsToReach(learner, target = 95)
// How many sessions in a row must this learner attend to reach the target attendance %?
// See the Task 5 brief in the Part 12 README before you start.
