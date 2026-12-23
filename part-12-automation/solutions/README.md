# Part 12 model answers

- [`register-tools/src/register.js`](register-tools/src/register.js): the lint problem fixed, formatted with Prettier, and `sessionsToReach` from Task 5.
- [`register-tools/test/register.test.js`](register-tools/test/register.test.js): the starter tests, the Task 3 boundary tests and the Task 5 tests (19 in all).
- [`register-tools/package.json`](register-tools/package.json): with the `check` script from Task 2.
- [`pre-commit`](pre-commit) and [`dependabot.yml`](dependabot.yml): two of the take-home stretches.

Copy the `register-tools` files over the starter ones, then run `npm run check`.

`sessionsToReach` works in whole numbers on purpose. In JavaScript `0.95 * 12` is `11.399999999999999`, and rounding up a number like that can give an answer that's out by one. A good set of tests catches it; an AI assistant often doesn't think to.
