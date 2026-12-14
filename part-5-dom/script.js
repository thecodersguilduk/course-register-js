// ============================================================
// Course Register – Part 5: Introduction to the DOM
// ============================================================
// The HTML and CSS are done for you – your job is the JavaScript.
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


// ------------------------------------------------------------
// 1. Your functions from earlier parts
// ------------------------------------------------------------
// Paste in calculateAttendance, getStatus and anything else you need.



// ------------------------------------------------------------
// 2. Grab the elements you need from the page
// ------------------------------------------------------------
// e.g. const tableBody = document.querySelector("#register-body");
// You'll also want the filter buttons, the search input and the summary paragraph.



// ------------------------------------------------------------
// 3. Keep track of what's selected
// ------------------------------------------------------------
// e.g. let selectedCohort = "All";  and  let searchText = "";



// ------------------------------------------------------------
// 4. renderTable(list)
// ------------------------------------------------------------
// Clear the table body, then add a row for each learner in list:
// name, cohort, "18 of 20", attendance %, status.
// Learners on a break should show "On a break" as their status.
// Give the status cell a class so it's coloured: status-on-track, status-at-risk,
// status-needs-support or status-on-a-break (they're already in the CSS).
// If list is empty, show a single row saying "No learners match your filters".
// Use document.createElement and textContent rather than innerHTML for the learner data.



// ------------------------------------------------------------
// 5. updateSummary(list)
// ------------------------------------------------------------
// Update the summary paragraph, e.g.
// "Showing 5 of 15 learners · average attendance 89.7% (not counting learners on a break)"



// ------------------------------------------------------------
// 6. applyFilters()
// ------------------------------------------------------------
// Work out which learners match BOTH the selected cohort AND the search text
// (searching should ignore capitals and extra spaces), then call renderTable and updateSummary.



// ------------------------------------------------------------
// 7. Event listeners
// ------------------------------------------------------------
// - Clicking a filter button: update selectedCohort, set aria-pressed="true" on that
//   button and "false" on the others, then applyFilters()
// - Typing in the search box (the "input" event): update searchText, then applyFilters()



// ------------------------------------------------------------
// 8. Show everyone when the page first loads
// ------------------------------------------------------------



// ------------------------------------------------------------
// Stretch
// ------------------------------------------------------------
// Add a "Mark present" button to each row. Clicking it records the next session for that
// learner (one more session run AND attended), then re-renders with the current filters.
// Add an "Actions" column header to the table in the HTML, and give each button an
// accessible name that includes the learner's name.
