// ============================================================
// Loops, Arrays and Objects – in-session Task 6: Explain it with AI
// ============================================================
// Open the console to see your output: your browser's developer tools (F12),
// or the Console button at the bottom left of CodePen.
// All names below are fictional.

// Don't run this yet. Write down what you think it prints first.

const register = [
  { name: 'Sam', present: true },
  { name: 'Priya', present: false },
  { name: 'Jo', present: true },
];

const here = register.reduce(
  (count, row) =>
    row.present ? count + 1 : count,
  0
);

const rate = here / register.length;
console.log(Math.round(rate * 100));

// My prediction:
// The AI's prediction:
// What it actually printed:

// Step 4: change the register to an empty array, [], and run it again.
// What prints, and how would you fix it?
