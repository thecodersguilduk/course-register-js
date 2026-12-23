// ============================================================
// Course Register – Part 6: Modern JavaScript – SOLUTION
// ============================================================
// One possible answer. There are other good ways to do it.
// All learners below are fictional.

const learners = [
  { id: 1, name: "Asha Patel", cohort: "Otter", sessionsRun: 20, sessionsAttended: 20, onBreak: false },
  { id: 2, name: "Ben Okafor", cohort: "Otter", sessionsRun: 20, sessionsAttended: 18, onBreak: false },
  { id: 3, name: "Chloe Martin", cohort: "Otter", sessionsRun: 20, sessionsAttended: 15, onBreak: false },
  { id: 4, name: "Dev Sharma", cohort: "Otter", sessionsRun: 20, sessionsAttended: 19, onBreak: false },
  { id: 5, name: "Ella Hughes", cohort: "Otter", sessionsRun: 20, sessionsAttended: 8, onBreak: true },
  { id: 6, name: "Femi Adeyemi", cohort: "Badger", sessionsRun: 16, sessionsAttended: 16, onBreak: false },
  { id: 7, name: "Grace Liu", cohort: "Badger", sessionsRun: 16, sessionsAttended: 14, onBreak: false },
  { id: 8, name: "Harry Doyle", cohort: "Badger", sessionsRun: 16, sessionsAttended: 15, onBreak: false },
  { id: 9, name: "Isla Murray", cohort: "Badger", sessionsRun: 16, sessionsAttended: 12, onBreak: false },
  { id: 10, name: "Jamal Reid", cohort: "Badger", sessionsRun: 16, sessionsAttended: 16, onBreak: false },
  { id: 11, name: "Katie Brennan", cohort: "Hare", sessionsRun: 12, sessionsAttended: 12, onBreak: false },
  { id: 12, name: "Liam Evans", cohort: "Hare", sessionsRun: 12, sessionsAttended: 11, onBreak: false },
  { id: 13, name: "Maya Singh", cohort: "Hare", sessionsRun: 12, sessionsAttended: 7, onBreak: false },
  { id: 14, name: "Noah Bennett", cohort: "Hare", sessionsRun: 12, sessionsAttended: 12, onBreak: false },
  { id: 15, name: "Olivia Grant", cohort: "Hare", sessionsRun: 12, sessionsAttended: 0, onBreak: true },
];

function check(description, actual, expected) {
  const passed = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(
    `${passed ? "✅" : "❌"} ${description} – expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`
  );
}

// 1. Arrow functions
const calculateAttendance = (sessionsRun, sessionsAttended) =>
  sessionsRun > 0 ? Math.round((sessionsAttended / sessionsRun) * 1000) / 10 : null;

const getStatus = (percentage) =>
  percentage === null ? "Unknown" : percentage >= 95 ? "On track" : percentage >= 90 ? "At risk" : "Needs support";

check("18 of 20 is 90", calculateAttendance(20, 18), 90);
check("0 sessions run is null", calculateAttendance(0, 0), null);
check("92.5 is At risk", getStatus(92.5), "At risk");

// 2. Destructuring and template literals
const describeLearner = ({ name, cohort, sessionsRun, sessionsAttended }) =>
  `${name} (${cohort}) – ${sessionsAttended} of ${sessionsRun} sessions`;

check("describeLearner", describeLearner(learners[1]), "Ben Okafor (Otter) – 18 of 20 sessions");

const [firstLearner, secondLearner, ...everyoneElse] = learners;
check("first learner", firstLearner.name, "Asha Patel");
check("second learner", secondLearner.name, "Ben Okafor");
check("everyone else", everyoneElse.length, 13);

// 3. map
const names = learners.map((learner) => learner.name);
check("15 names", names.length, 15);
check("third name", names[2], "Chloe Martin");

const withAttendance = (list) =>
  list.map((learner) => {
    const attendance = calculateAttendance(learner.sessionsRun, learner.sessionsAttended);
    return {
      ...learner,
      attendance,
      status: learner.onBreak ? "On a break" : getStatus(attendance),
    };
  });

const register = withAttendance(learners);
check("Chloe's attendance", register[2].attendance, 75);
check("Chloe's status", register[2].status, "Needs support");
check("Ella is on a break", register[4].status, "On a break");
check("original objects unchanged", "attendance" in learners[0], false);

// 4. filter
const active = register.filter((learner) => !learner.onBreak);
check("13 active learners", active.length, 13);

const byCohort = (list, cohort) => (cohort === "All" ? list : list.filter((l) => l.cohort === cohort));
check("5 in Badger", byCohort(register, "Badger").length, 5);
check("All returns everyone", byCohort(register, "All").length, 15);

const searchByName = (list, text) => {
  const query = text.trim().toLowerCase();
  return list.filter((l) => l.name.toLowerCase().includes(query));
};
check("search ignores case and spaces", searchByName(register, "  AN ").map((l) => l.name), ["Katie Brennan", "Liam Evans", "Olivia Grant"]);

// 5. find, some, every
check("find id 9", register.find((l) => l.id === 9).name, "Isla Murray");
check("find missing id", register.find((l) => l.id === 99), undefined);
check("someone on a break", register.some((l) => l.onBreak), true);
check("every Hare learner attended at least once", byCohort(register, "Hare").every((l) => l.sessionsAttended > 0), false);
check("every Badger learner on 90%+", byCohort(register, "Badger").every((l) => l.attendance >= 90), false);

// 6. reduce
const totalAttended = learners.reduce((total, l) => total + l.sessionsAttended, 0);
check("total sessions attended", totalAttended, 195);

const averageAttendance = (list) => {
  const people = list.filter((l) => !l.onBreak);
  if (people.length === 0) return null;
  const sum = people.reduce((total, l) => total + calculateAttendance(l.sessionsRun, l.sessionsAttended), 0);
  return Math.round((sum / people.length) * 10) / 10;
};
check("average attendance", averageAttendance(learners), 89.7);

const countByStatus = (list) =>
  list.reduce((counts, l) => {
    counts[l.status] = (counts[l.status] ?? 0) + 1;
    return counts;
  }, {});
check("count by status", countByStatus(register), { "On track": 6, "At risk": 3, "Needs support": 4, "On a break": 2 });

// 7. Sorting without breaking the original
const sortByAttendance = (list) => [...list].sort((a, b) => b.attendance - a.attendance);
const sorted = sortByAttendance(register);
check("highest first", sorted[0].attendance, 100);
check("original order kept", register[0].name, "Asha Patel");
check("top 3 names", sorted.slice(0, 3).map((l) => l.name), ["Asha Patel", "Femi Adeyemi", "Jamal Reid"]);

// 8. Spread and immutable updates
const markPresent = (list, id) =>
  list.map((l) =>
    l.id === id ? { ...l, sessionsRun: l.sessionsRun + 1, sessionsAttended: l.sessionsAttended + 1 } : l
  );
const afterRegister = markPresent(learners, 3);
check("Chloe now 16 of 21", [afterRegister[2].sessionsAttended, afterRegister[2].sessionsRun], [16, 21]);
check("original Chloe unchanged", learners[2].sessionsAttended, 15);
check("new array", afterRegister === learners, false);
check("untouched learners are the same objects", afterRegister[0] === learners[0], true);

const addLearner = (list, newLearner) => [...list, { id: Math.max(...list.map((l) => l.id)) + 1, ...newLearner }];
const bigger = addLearner(learners, { name: "Priya Shah", cohort: "Hare", sessionsRun: 12, sessionsAttended: 10, onBreak: false });
check("16 learners", bigger.length, 16);
check("new id is 16", bigger[15].id, 16);
check("original still 15", learners.length, 15);

const removeLearner = (list, id) => list.filter((l) => l.id !== id);
check("remove id 15", removeLearner(learners, 15).length, 14);

// 9. Chaining
const badgerNeedsSupport = register
  .filter((l) => l.cohort === "Badger" && l.status === "Needs support")
  .map((l) => `${l.name}: ${l.attendance}%`);
check("Badger learners needing support", badgerNeedsSupport, ["Grace Liu: 87.5%", "Isla Murray: 75%"]);

// 10. Optional chaining and ??
const findLearnerName = (list, id) => list.find((l) => l.id === id)?.name ?? "No learner with that id";
check("find name 4", findLearnerName(learners, 4), "Dev Sharma");
check("missing name", findLearnerName(learners, 42), "No learner with that id");

// Stretch: group by cohort and summarise
const groupByCohort = (list) =>
  list.reduce((groups, l) => {
    (groups[l.cohort] ??= []).push(l);
    return groups;
  }, {});
const cohortSummary = Object.entries(groupByCohort(learners)).map(([cohort, people]) => ({
  cohort,
  learners: people.length,
  average: averageAttendance(people),
}));
check("cohort summary", cohortSummary, [
  { cohort: "Otter", learners: 5, average: 90 },
  { cohort: "Badger", learners: 5, average: 91.3 },
  { cohort: "Hare", learners: 5, average: 87.5 },
]);
