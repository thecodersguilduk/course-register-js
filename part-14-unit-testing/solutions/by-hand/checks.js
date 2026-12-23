// Task 2 model answer: a test runner with no framework, that a machine can use.
import { getStatus, calculateAttendance } from "../src/register.js";

let passed = 0;
let failed = 0;

function check(name, actual, expected) {
  const pass = actual === expected;
  pass ? passed++ : failed++;
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}`);
  if (!pass) console.log(`      expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
}

check("96% is on track", getStatus(96), "On track");
check("exactly 95% is on track", getStatus(95), "On track"); // this one failed against the starter: the code used > 95
check("94.9% is at risk", getStatus(94.9), "At risk");
check("exactly 90% is at risk", getStatus(90), "At risk");
check("89.9% needs support", getStatus(89.9), "Needs support");
check("a learner on a break is on a break, whatever their attendance", getStatus(100, true), "On a break");
check("no sessions run yet is 0%", calculateAttendance(0, 0), 0);
check("11 of 12 is 91.7%", calculateAttendance(11, 12), 91.7);

console.log(`\n${passed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0; // non-zero tells CI something failed
