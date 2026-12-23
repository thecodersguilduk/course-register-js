// Course Register rules – the same ones your dashboard uses.
// Part 14 model answer: getStatus() used > 95, so exactly 95% showed as At risk. Fixed to >= 95.

export const STATUS = {
  ON_BREAK: "On a break",
  ON_TRACK: "On track",
  AT_RISK: "At risk",
  NEEDS_SUPPORT: "Needs support",
};

// Attendance as a percentage, to one decimal place. 0 if no sessions have run yet.
export function calculateAttendance(sessionsAttended, sessionsRun) {
  if (sessionsRun === 0) return 0;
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
