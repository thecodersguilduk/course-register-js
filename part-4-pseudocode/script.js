// ============================================================
// Course Register – Part 4: Pseudocode and Comments
// ============================================================
// Open the console to see your output: your browser's developer tools (F12),
// or the Console button at the bottom left of CodePen.
// All learners below are fictional.


// ------------------------------------------------------------
// Warm-up: FizzBuzz
// ------------------------------------------------------------
// For the numbers 1 to 100: log "Fizz" for multiples of 3, "Buzz" for multiples of 5,
// "FizzBuzz" for multiples of both, and the number itself otherwise.
//
// Write your pseudocode FIRST, in this comment block:
/*
  PSEUDOCODE – FizzBuzz


*/
// Now write the code from your pseudocode:



// ------------------------------------------------------------
// The register – this time with a mark for every session
// ------------------------------------------------------------
// Each character in marks is one session, in order:
// P = present, L = late, A = absent, E = excused
const learners = [
  { name: "Asha Patel", cohort: "Otter", onBreak: false, marks: "PPPPPPPPPPPPPPPPPPPP" },
  { name: "Ben Okafor", cohort: "Otter", onBreak: false, marks: "PPLPPPAPPPPLPPPPPPPP" },
  { name: "Chloe Martin", cohort: "Otter", onBreak: false, marks: "PAPPLPPAPPAPPLPPAPPP" },
  { name: "Dev Sharma", cohort: "Otter", onBreak: false, marks: "PPPPPEPPPPPPPPLPPPPP" },
  { name: "Ella Hughes", cohort: "Otter", onBreak: true, marks: "PPAPAAPAAAAAAAAAAAAA" },
  { name: "Femi Adeyemi", cohort: "Badger", onBreak: false, marks: "PPPPPPPPPPPPPPPP" },
  { name: "Grace Liu", cohort: "Badger", onBreak: false, marks: "PPLPPAPPPEPPLPPP" },
  { name: "Harry Doyle", cohort: "Badger", onBreak: false, marks: "PPPPPPPLPPPPLPPP" },
  { name: "Isla Murray", cohort: "Badger", onBreak: false, marks: "PAPPAPPLPPAPPAPP" },
  { name: "Jamal Reid", cohort: "Badger", onBreak: false, marks: "PPPPPPPPPPPPPPPP" },
  { name: "Katie Brennan", cohort: "Hare", onBreak: false, marks: "PPPPPPPPPPPP" },
  { name: "Liam Evans", cohort: "Hare", onBreak: false, marks: "PPPLPPPPLPPA" },
  { name: "Maya Singh", cohort: "Hare", onBreak: false, marks: "PAAPLPAPAPPA" },
  { name: "Noah Bennett", cohort: "Hare", onBreak: false, marks: "PPPPPPEPPPPP" },
  { name: "Olivia Grant", cohort: "Hare", onBreak: true, marks: "AAAAAAAAAAAA" },
];


// ------------------------------------------------------------
// Main task: the follow-up list
// ------------------------------------------------------------
// Find every learner who is NOT on a break and has 3 or more lates or absences
// (L or A) in total. Sort them by that count, most first – if two learners have
// the same count, sort them A–Z by name. For each one, create a short, friendly
// check-in message, e.g.
// "Hi Maya – we've noticed you've been late or missed 6 sessions recently. Fancy a quick catch-up?"
//
// Step 1: write your pseudocode in this comment block BEFORE writing any code.
/*
  PSEUDOCODE – follow-up list


*/

// Step 2: write the code from your pseudocode.



// Step 3: in a comment, note anywhere your code ended up different from your plan, and why.



// ------------------------------------------------------------
// Comments
// ------------------------------------------------------------
// Copy in your functions from Parts 2 and 3 and comment them properly:
// - a short block comment above each function: what it does, what it takes, what it returns
// - inline comments that explain WHY, not WHAT (the code already says what)
