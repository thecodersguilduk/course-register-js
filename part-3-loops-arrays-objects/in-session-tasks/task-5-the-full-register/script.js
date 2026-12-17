// ============================================================
// Loops, Arrays and Objects – in-session Task 5: The full register – SOLUTION
// ============================================================
// One possible answer. There are other good ways to do it.
// All names below are fictional.

// 1. Five learner objects
const register = [
  { name: 'Sam', present: true, minutesLate: 0 },
  { name: 'Priya', present: false, minutesLate: 0 },
  { name: 'Jo', present: true, minutesLate: 5 },
  { name: 'Alex', present: true, minutesLate: 0 },
  { name: 'Mohammed', present: true, minutesLate: 12 },
];

// 2. Name with here or absent
for (const row of register) {
  const status = row.present ? 'here' : 'absent';
  console.log(`${row.name}: ${status}`);
}

// 3. How many are here
function countPresent(register) {
  let count = 0;
  for (const row of register) {
    if (row.present) {
      count = count + 1;
    }
  }
  return count;
}

// 4. Attendance rate, rounded
function attendanceRate(register) {
  if (register.length === 0) return 0; // guard: avoids 0 / 0
  return Math.round((countPresent(register) / register.length) * 100);
}

console.log(`${countPresent(register)} here`);       // 4 here
console.log(`${attendanceRate(register)}% attendance`); // 80% attendance

// 5. Who was late
for (const row of register) {
  if (row.minutesLate > 0) {
    console.log(`${row.name} was ${row.minutesLate} minutes late`);
  }
}

// Stretch: markPresent method
const session = {
  title: 'Loops, Arrays and Objects',
  register: register,
  markPresent(name) {
    const learner = this.register.find((row) => row.name === name);
    if (learner) {
      learner.present = true;
    } else {
      console.log(`${name} isn't on the register`);
    }
  },
};

session.markPresent('Priya');
console.log(`${attendanceRate(session.register)}% attendance`); // 100% attendance

// Stretch: countPresent with filter
function countPresentFiltered(register) {
  return register.filter((row) => row.present).length;
}
console.log(countPresentFiltered(register)); // 5
