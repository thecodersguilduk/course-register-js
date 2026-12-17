// ============================================================
// Loops, Arrays and Objects – in-session Task 1: Times tables – SOLUTION
// ============================================================
// One possible answer. There are other good ways to do it.
// All names below are fictional.

// 1. The 7 times table
for (let i = 1; i <= 12; i++) {
  console.log(`7 x ${i} = ${7 * i}`);
}

// 2. As a function
function timesTable(n) {
  for (let i = 1; i <= 12; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
  }
}

// 3. Call it for 3 and 9
timesTable(3);
timesTable(9);

// 4. Countdown with a while loop
let count = 10;
while (count > 0) {
  console.log(count);
  count = count - 1;
}
console.log('Session starts!');

// Stretch: every table from 1 to 12, skipping 10
for (let n = 1; n <= 12; n++) {
  if (n === 10) continue;
  for (let i = 1; i <= 12; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
  }
}
