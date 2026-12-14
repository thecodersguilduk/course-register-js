// ============================================================
// Course Register – Part 3: Loops, Arrays and Objects
// ============================================================
// Open the console to see your output: your browser's developer tools (F12),
// or the Console button at the bottom left of CodePen.
// All learners below are fictional.


// ------------------------------------------------------------
// The register – an array of learner objects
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
// Test helper – now compares arrays and objects too
// ------------------------------------------------------------
function check(description, actual, expected) {
  const passed = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(
    `${passed ? "✅" : "❌"} ${description} – expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`
  );
}


// ------------------------------------------------------------
// 1. Your functions from Part 2
// ------------------------------------------------------------
// Paste in calculateAttendance, getStatus, getNextStep and formatSummary.
// Update formatSummary (and anything else where it makes sense) to take a whole
// learner object, e.g. formatSummary(learners[0]).



// ------------------------------------------------------------
// 2. printRegister(learners)
// ------------------------------------------------------------
// Loop through every learner and log their summary line.
// Try a classic for loop first, then a for...of loop.



// ------------------------------------------------------------
// 3. averageAttendance(learners)
// ------------------------------------------------------------
// Return the average attendance (1 decimal place) of learners who are NOT on a break.



// ------------------------------------------------------------
// 4. countByStatus(learners)
// ------------------------------------------------------------
// Return an object counting each status for learners not on a break, e.g.
// { "On track": 6, "At risk": 3, "Needs support": 4 }



// ------------------------------------------------------------
// 5. lowestAttendance(learners)
// ------------------------------------------------------------
// Return the learner object (not on a break) with the lowest attendance.



// ------------------------------------------------------------
// 6. needsSupport(learners)
// ------------------------------------------------------------
// Return a NEW array of learners (not on a break) whose status is "Needs support".



// ------------------------------------------------------------
// 7. sortByAttendance(learners)
// ------------------------------------------------------------
// Return a NEW array sorted from highest to lowest attendance.
// The original learners array must stay in the same order – prove it with check().



// ------------------------------------------------------------
// 8. groupByCohort(learners)
// ------------------------------------------------------------
// Return an object with a key for each cohort, e.g.
// { Otter: [ ...learners ], Badger: [ ... ], Hare: [ ... ] }



// ------------------------------------------------------------
// 9. Array methods
// ------------------------------------------------------------
// Rewrite at least three of your functions above using map, filter or reduce.
// Add a comment on which version you prefer and why.



// ------------------------------------------------------------
// Tests – a few to get you going. Add your own as you build each function.
// ------------------------------------------------------------
// check("lowest is Maya Singh", lowestAttendance(learners).name, "Maya Singh");
// check("4 learners need support", needsSupport(learners).length, 4);


// ------------------------------------------------------------
// Stretch 1 – a register of marks
// ------------------------------------------------------------
// P = present, L = late, A = absent, E = excused
// Write attendanceFromMarks(marks). Late counts as attended.
// Excused sessions don't count at all (they're removed from the total).
const sampleMarks = ["P", "P", "L", "A", "P", "E", "P", "P", "L", "P", "A", "P"];
// check("sample marks give 81.8%", attendanceFromMarks(sampleMarks), 81.8);


// ------------------------------------------------------------
// Stretch 2 – bring your own data
// ------------------------------------------------------------
// Swap the learners array for a FICTIONAL dataset from your own workplace with the same shape
// (e.g. classes and pupils, shifts and staff, projects and team members).
// Do your functions still work? What did you have to change?
