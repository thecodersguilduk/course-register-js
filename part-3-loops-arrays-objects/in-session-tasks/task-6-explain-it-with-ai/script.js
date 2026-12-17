// ============================================================
// Loops, Arrays and Objects – in-session Task 6: Explain it with AI – SOLUTION
// ============================================================
// One possible answer. There are other good ways to do it.
// All names below are fictional.

const register = [
  { name: 'Sam', present: true },
  { name: 'Priya', present: false },
  { name: 'Jo', present: true },
];

// Original: prints 67 (2 of 3 present = 66.67%, rounded)
const here = register.reduce(
  (count, row) =>
    row.present ? count + 1 : count,
  0
);
const rate = here / register.length;
console.log(Math.round(rate * 100)); // 67

// Same logic as a for...of loop
let hereLoop = 0;
for (const row of register) {
  if (row.present) hereLoop = hereLoop + 1;
}
console.log(Math.round((hereLoop / register.length) * 100)); // 67

// Edge case: an empty register gives 0 / 0, which is NaN
const empty = [];
const emptyHere = empty.reduce((count, row) => (row.present ? count + 1 : count), 0);
console.log(Math.round((emptyHere / empty.length) * 100)); // NaN

// One fix: guard against an empty array before dividing
function rateOf(list) {
  if (list.length === 0) return 0;
  const count = list.filter((row) => row.present).length;
  return Math.round((count / list.length) * 100);
}
console.log(rateOf(register)); // 67
console.log(rateOf(empty));     // 0
