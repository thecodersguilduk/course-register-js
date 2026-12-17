// ============================================================
// Loops, Arrays and Objects – in-session Task 5: The full register
// ============================================================
// Open the console to see your output: your browser's developer tools (F12),
// or the Console button at the bottom left of CodePen.
// All names below are fictional.

// 1. An array of five learner objects
// Two are done for you. Add three more, with a mix of present, absent and late.
const register = [
  { name: 'Sam', present: true, minutesLate: 0 },
  { name: 'Priya', present: false, minutesLate: 0 },
  // TODO: three more learners
];

// 2. Print each name with "here" or "absent"
// TODO


// 3. Return how many are here
function countPresent(register) {
  // TODO
}

// 4. Return the attendance rate as a rounded percentage
function attendanceRate(register) {
  // TODO: you can call countPresent in here
}

console.log(`${countPresent(register)} here`);
console.log(`${attendanceRate(register)}% attendance`);


// 5. Print the names of everyone who was late
// TODO


// Stretch: a session object with a markPresent(name) method
const session = {
  title: 'Loops, Arrays and Objects',
  register: register,
  markPresent(name) {
    // TODO: find the learner with this name and set present to true
  },
};

// session.markPresent('Priya');
// console.log(attendanceRate(session.register));
