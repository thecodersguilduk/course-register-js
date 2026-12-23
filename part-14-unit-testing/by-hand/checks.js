// Task 2 (if you don't have a function of your own to test): a test runner with no framework.
// Run it with: npm run by-hand
import { getStatus, calculateAttendance } from "../src/register.js";

// A function that tests a function: compare what came back with what you expected
function check(name, actual, expected) {
  const pass = actual === expected;
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}`);
  if (!pass) console.log(`      expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
}

check("96% is on track", getStatus(96), "On track");
check("80% needs support", getStatus(80), "Needs support");
check("no sessions run yet is 0%", calculateAttendance(0, 0), 0);

// TODO Task 2
// 1. Add at least three more checks. Think about the boundaries: 95, 94.9, 90, 89.9, and a learner on a break.
//    Read the comment above getStatus() in src/register.js: that's the requirement.
// 2. One of your checks should fail. Is the check wrong, or the code?
// Stretch: count the passes and failures, print a summary, and set process.exitCode = 1 if anything failed.
//          That one change is what lets a machine (like CI) use your tests.
