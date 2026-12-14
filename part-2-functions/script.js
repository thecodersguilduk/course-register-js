// ============================================================
// Course Register – Part 2: Functions and Control Flow
// ============================================================
// Open the console to see your output: your browser's developer tools (F12),
// or the Console button at the bottom left of CodePen.
// Bring across anything useful from your Part 1 code.


// ------------------------------------------------------------
// Test helper – you don't need to change this
// ------------------------------------------------------------
// check("what you're testing", whatYourCodeGave, whatYouExpected)
// logs ✅ if they match and ❌ if they don't.
function check(description, actual, expected) {
  const passed = actual === expected;
  console.log(
    `${passed ? "✅" : "❌"} ${description} – expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`
  );
}


// ------------------------------------------------------------
// 1. calculateAttendance
// ------------------------------------------------------------
// Takes the number of sessions run and the number attended.
// Returns the attendance percentage rounded to 1 decimal place.
//
// Add guard clauses so it returns null (instead of a percentage) when:
//   - either value isn't a number
//   - either value is negative
//   - sessionsAttended is more than sessionsRun
//   - no sessions have run yet (sessionsRun is 0)
function calculateAttendance(sessionsRun, sessionsAttended) {
  // your code here
}


// ------------------------------------------------------------
// 2. getStatus
// ------------------------------------------------------------
// Takes a percentage and returns a status, using if / else if / else:
//   95 and over      → "On track"
//   90 to under 95   → "At risk"
//   under 90         → "Needs support"
//   null             → "Unknown"
function getStatus(percentage) {
  // your code here
}


// ------------------------------------------------------------
// 3. getNextStep
// ------------------------------------------------------------
// Takes a status and returns a suggested next step, using a switch statement.
// You decide the wording, e.g. "Book a 1:1 with your coach" for "Needs support".
// Include a default case for any status it doesn't recognise.
function getNextStep(status) {
  // your code here
}


// ------------------------------------------------------------
// 4. formatSummary
// ------------------------------------------------------------
// Uses your other functions to return one line, e.g.
// "Asha Patel (Otter): 18 of 20 sessions – 90% – At risk. Next step: Quick check-in at the next session"
function formatSummary(learnerName, cohort, sessionsRun, sessionsAttended) {
  // your code here
}


// ------------------------------------------------------------
// Tests – some are written for you.
// Add at least 6 more of your own, including edge cases:
// exactly 95, exactly 90, 0 sessions run, text instead of a number…
// ------------------------------------------------------------
check("18 of 20 sessions is 90%", calculateAttendance(20, 18), 90);
check("attended more than run is null", calculateAttendance(10, 12), null);
check("96% is On track", getStatus(96), "On track");
check("null percentage is Unknown", getStatus(null), "Unknown");

console.log(formatSummary("Asha Patel", "Otter", 20, 18));


// ------------------------------------------------------------
// Stretch
// ------------------------------------------------------------
// Rewrite getStatus as a single expression using the ternary operator (? :).
// Add a comment saying which version you find easier to read, and why.
