// Register helpers
// These are the functions you wrote in Part 6: Modern JavaScript, ready to import into
// your components. Swap in your own versions if you like – just keep the same names.
// None of them change the array you pass in. They all return something new.

export const calculateAttendance = (sessionsRun, sessionsAttended) =>
  sessionsRun > 0 ? Math.round((sessionsAttended / sessionsRun) * 1000) / 10 : null;

export const getStatus = (percentage) =>
  percentage === null
    ? "Unknown"
    : percentage >= 95
      ? "On track"
      : percentage >= 90
        ? "At risk"
        : "Needs support";

// Adds attendance and status to every learner.
export const withAttendance = (list) =>
  list.map((learner) => {
    const attendance = calculateAttendance(learner.sessionsRun, learner.sessionsAttended);
    return { ...learner, attendance, status: learner.onBreak ? "On a break" : getStatus(attendance) };
  });

// Average attendance of learners who aren't on a break, to 1 decimal place.
export const averageAttendance = (list) => {
  const people = list.filter((l) => !l.onBreak);
  if (people.length === 0) return null;
  const sum = people.reduce((total, l) => total + calculateAttendance(l.sessionsRun, l.sessionsAttended), 0);
  return Math.round((sum / people.length) * 10) / 10;
};

export const byCohort = (list, cohort) => (cohort === "All" ? list : list.filter((l) => l.cohort === cohort));

export const searchByName = (list, text) => {
  const query = text.trim().toLowerCase();
  return list.filter((l) => l.name.toLowerCase().includes(query));
};

// One more session run AND attended for the learner with this id.
export const markPresent = (list, id) =>
  list.map((l) => (l.id === id ? { ...l, sessionsRun: l.sessionsRun + 1, sessionsAttended: l.sessionsAttended + 1 } : l));

// Adds a learner to the end and gives them the next id.
export const addLearner = (list, newLearner) => [
  ...list,
  { id: list.length ? Math.max(...list.map((l) => l.id)) + 1 : 1, ...newLearner },
];

// [{ cohort: "Otter", learners: 5, average: 90 }, ...]
export const cohortSummary = (list) => {
  const groups = list.reduce((acc, l) => {
    (acc[l.cohort] ??= []).push(l);
    return acc;
  }, {});
  return Object.entries(groups).map(([cohort, people]) => ({
    cohort,
    learners: people.length,
    average: averageAttendance(people),
  }));
};
