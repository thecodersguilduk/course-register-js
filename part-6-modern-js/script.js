// ============================================================
// Course Register – Part 6: Modern JavaScript (self-study)
// ============================================================
// The JavaScript you'll use every day in React: arrow functions, template literals,
// destructuring, spread, and the array methods map, filter, find, some, every,
// reduce and sort.
//
// Open the console to see your output: your browser's developer tools (F12),
// or the Console button at the bottom left of CodePen.
// All learners below are fictional.
//
// The golden rule for this part: DON'T CHANGE THE ORIGINAL ARRAY.
// Every function returns something new. React relies on this, so it's worth
// getting into the habit now.


// ------------------------------------------------------------
// The register
// ------------------------------------------------------------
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


// ------------------------------------------------------------
// Test helper – you don't need to change this
// ------------------------------------------------------------
function check(description, actual, expected) {
  const passed = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(
    `${passed ? "✅" : "❌"} ${description} – expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`
  );
}


// ------------------------------------------------------------
// 1. Arrow functions
// ------------------------------------------------------------
// Rewrite calculateAttendance and getStatus from Part 2 as arrow functions.
// Keep them short: the ternary operator (? :) is your friend.
//   calculateAttendance(sessionsRun, sessionsAttended) → percentage to 1 decimal place,
//     or null if no sessions have run
//   getStatus(percentage) → "On track" (95+), "At risk" (90 to under 95),
//     "Needs support" (under 90) or "Unknown" (null)

// const calculateAttendance = (sessionsRun, sessionsAttended) => ...
// const getStatus = (percentage) => ...

// check("18 of 20 is 90", calculateAttendance(20, 18), 90);
// check("0 sessions run is null", calculateAttendance(0, 0), null);
// check("92.5 is At risk", getStatus(92.5), "At risk");


// ------------------------------------------------------------
// 2. Destructuring and template literals
// ------------------------------------------------------------
// a) Write describeLearner(learner). Destructure the properties you need
//    IN THE PARAMETER LIST: ({ name, cohort, ... }) => ...
//    Return a template literal like "Ben Okafor (Otter) – 18 of 20 sessions".
// b) Use array destructuring with a rest element to pull out the first learner,
//    the second learner and "everyone else".

// check("describeLearner", describeLearner(learners[1]), "Ben Okafor (Otter) – 18 of 20 sessions");
// check("first learner", firstLearner.name, "Asha Patel");
// check("everyone else", everyoneElse.length, 13);


// ------------------------------------------------------------
// 3. map – change every item
// ------------------------------------------------------------
// a) Make an array of just the learners' names.
// b) Write withAttendance(list). It returns a NEW array where each learner has two
//    extra properties: attendance and status ("On a break" if onBreak is true).
//    Use spread to copy the learner: { ...learner, attendance, status }
// c) Save the result as register – you'll use it for the rest of the task.

// check("15 names", names.length, 15);
// check("Chloe's attendance", register[2].attendance, 75);
// check("Ella is on a break", register[4].status, "On a break");
// check("original objects unchanged", "attendance" in learners[0], false);


// ------------------------------------------------------------
// 4. filter – keep some items
// ------------------------------------------------------------
// a) active: everyone in register who isn't on a break.
// b) byCohort(list, cohort): learners in that cohort, or everyone if cohort is "All".
// c) searchByName(list, text): learners whose name includes the text,
//    ignoring capitals and spaces at either end.
// (b and c are the filters you'll need in the React dashboard.)

// check("13 active learners", active.length, 13);
// check("5 in Badger", byCohort(register, "Badger").length, 5);
// check("All returns everyone", byCohort(register, "All").length, 15);
// check("search ignores case and spaces", searchByName(register, "  AN ").map((l) => l.name), ["Katie Brennan", "Liam Evans", "Olivia Grant"]);


// ------------------------------------------------------------
// 5. find, some and every – ask a question
// ------------------------------------------------------------
// a) Use find to get the learner with id 9. What does find return for id 99?
// b) Use some: is anyone on a break?
// c) Use every: did every Hare learner attend at least one session?

// check("find id 9", ..., "Isla Murray");
// check("someone on a break", ..., true);
// check("every Hare learner attended at least once", ..., false);


// ------------------------------------------------------------
// 6. reduce – boil it down to one value
// ------------------------------------------------------------
// a) The total number of sessions attended by everyone.
// b) averageAttendance(list): average attendance of learners NOT on a break,
//    to 1 decimal place (null if there's nobody to count).
// c) countByStatus(list): an object counting each status in register.
//    Tip: counts[status] = (counts[status] ?? 0) + 1

// check("total sessions attended", totalAttended, 195);
// check("average attendance", averageAttendance(learners), 89.7);
// check("count by status", countByStatus(register), { "On track": 6, "At risk": 3, "Needs support": 4, "On a break": 2 });


// ------------------------------------------------------------
// 7. Sorting without breaking the original
// ------------------------------------------------------------
// sort() changes the array you call it on! Copy first: [...list].sort(...)
// Write sortByAttendance(list), highest first, then get the top 3 names with slice.

// check("highest first", sortByAttendance(register)[0].attendance, 100);
// check("original order kept", register[0].name, "Asha Patel");


// ------------------------------------------------------------
// 8. Spread and immutable updates – this is how React state works
// ------------------------------------------------------------
// a) markPresent(list, id): returns a NEW array where that learner has one more
//    session run AND attended. Every other learner stays exactly as they were.
//    Pattern: list.map((l) => (l.id === id ? { ...l, changes } : l))
// b) addLearner(list, newLearner): returns a NEW array with the learner added at the
//    end and given the next id. Pattern: [...list, newThing]
// c) removeLearner(list, id): returns a NEW array without that learner.

// const afterRegister = markPresent(learners, 3);
// check("Chloe now 16 of 21", [afterRegister[2].sessionsAttended, afterRegister[2].sessionsRun], [16, 21]);
// check("original Chloe unchanged", learners[2].sessionsAttended, 15);
// check("untouched learners are the same objects", afterRegister[0] === learners[0], true);


// ------------------------------------------------------------
// 9. Chaining
// ------------------------------------------------------------
// In ONE chain (filter then map), list the Badger learners who need support,
// formatted as "Name: 87.5%".

// check("Badger learners needing support", badgerNeedsSupport, ["Grace Liu: 87.5%", "Isla Murray: 75%"]);


// ------------------------------------------------------------
// 10. Optional chaining (?.) and nullish coalescing (??)
// ------------------------------------------------------------
// findLearnerName(list, id) returns the name, or "No learner with that id".
// Do it in one line with find, ?. and ??

// check("find name 4", findLearnerName(learners, 4), "Dev Sharma");
// check("missing name", findLearnerName(learners, 42), "No learner with that id");


// ------------------------------------------------------------
// Stretch – a cohort summary
// ------------------------------------------------------------
// Use reduce to group learners by cohort, then Object.entries and map to build:
// [{ cohort: "Otter", learners: 5, average: 90 }, { cohort: "Badger", ... }, ...]
// You'll show this on the dashboard in React Part 1.
