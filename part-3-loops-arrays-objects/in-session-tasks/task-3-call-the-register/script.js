// ============================================================
// Loops, Arrays and Objects – in-session Task 3: Call the register – SOLUTION
// ============================================================
// One possible answer. There are other good ways to do it.
// All names below are fictional.
const register = ['Sam', 'Priya', 'Jo', 'Alex', 'Mohammed'];

// 1. for...of
for (const name of register) {
  console.log(`Here, ${name}?`);
}

// 2. Counter loop with numbers
for (let i = 0; i < register.length; i++) {
  console.log(`${i + 1}. ${register[i]}`);
}

// 3. Names starting with a chosen letter
const letter = 'J';
for (const name of register) {
  if (name[0] === letter) {
    console.log(name);
  }
}
// Jo

// 4. Backwards: start at the last index and count down
for (let i = register.length - 1; i >= 0; i--) {
  console.log(register[i]);
}

// Stretch: count names longer than four letters
let longNames = 0;
for (const name of register) {
  if (name.length > 4) {
    longNames = longNames + 1;
  }
}
console.log(`${longNames} names are longer than four letters`);
// 2 (Priya and Mohammed)
