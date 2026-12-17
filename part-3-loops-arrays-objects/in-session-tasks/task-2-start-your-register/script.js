// ============================================================
// Loops, Arrays and Objects – in-session Task 2: Start your register – SOLUTION
// ============================================================
// One possible answer. There are other good ways to do it.
// All names below are fictional.

// 1. Five names
const register = ['Sam', 'Priya', 'Jo', 'Alex', 'Mohammed'];

// 2. First, last and how many
console.log(`First: ${register[0]}`);
console.log(`Last: ${register[register.length - 1]}`);
console.log(`On the register: ${register.length}`);

// 3. A late arrival
register.push('Chloe');

// 4. Someone has left: remove by position (Jo, index 2)
register.splice(2, 1);

// 5. Check it
console.log(register);
// [ 'Sam', 'Priya', 'Alex', 'Mohammed', 'Chloe' ]

// Stretch: only add a name if it isn't already there
function addName(name) {
  if (register.includes(name)) {
    console.log(`${name} is already on the register`);
  } else {
    register.push(name);
  }
}

addName('Sam');   // Sam is already on the register
addName('Ravi');  // added
console.log(register);
