// Course Register helpers – the same rules as your dashboard.
// Part 12 SOLUTION: lint and formatting fixed (Task 2), sessionsToReach added (Task 5).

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
    const attendance = calculateAttendance(
      learner.sessionsAttended,
      learner.sessionsRun,
    );
    return {
      ...learner,
      attendance,
      status: getStatus(attendance, learner.onBreak),
    };
  });
}

// How many learners have each status, e.g. { "On track": 6, "At risk": 3, ... }
export function countByStatus(learners) {
  const counts = {
    [STATUS.ON_TRACK]: 0,
    [STATUS.AT_RISK]: 0,
    [STATUS.NEEDS_SUPPORT]: 0,
    [STATUS.ON_BREAK]: 0,
  };
  for (const learner of withAttendance(learners)) counts[learner.status]++;
  return counts;
}

// Task 5: how many sessions in a row must this learner attend to reach the target attendance %?
// 0 if they're already there; null if they're on a break or can never get there (a target of 100 after an absence).
// Uses whole numbers instead of decimals: 0.95 * 12 is 11.399999999999999 in JavaScript, which can tip Math.ceil the wrong way.
export function sessionsToReach(learner, target = 95) {
  if (!Number.isFinite(target) || target <= 0 || target > 100) {
    throw new RangeError("target must be more than 0 and no more than 100");
  }
  if (learner.onBreak) return null;

  const { sessionsAttended: attended, sessionsRun: run } = learner;
  // (attended + n) / (run + n) >= target / 100
  // so 100 × (attended + n) >= target × (run + n)
  // so n >= (target × run − 100 × attended) / (100 − target)
  const shortfall = target * run - 100 * attended;
  if (shortfall <= 0) return 0;
  if (target === 100) return null;
  return Math.ceil(shortfall / (100 - target));
}
