// ============================================================
// Loops, Arrays and Objects – in-session Task 4: One learner's record – SOLUTION
// ============================================================
// One possible answer. There are other good ways to do it.
// All names below are fictional.

// 1. One learner
const learner = {
  name: 'Sam',
  employer: 'Acme Ltd',
  present: false,
  minutesLate: 0,
  languages: ['JavaScript', 'SQL'],
};

// 2. A sentence with three properties
console.log(
  `${learner.name} works at ${learner.employer} and uses ${learner.languages.length} languages.`
);

// 3. They've walked in
learner.present = true;
learner.minutesLate = 7;

// 4. Add email and print it all
learner.email = 'sam@example.com';
console.log(learner);

// Stretch: each language
for (const language of learner.languages) {
  console.log(language);
}

// Stretch: every key and value
for (const key in learner) {
  console.log(`${key}: ${learner[key]}`);
}
