# Part 14: Unit testing the Course Register

For the session **Unit Testing in JS and PHP** (slide deck 27).

In Part 12 you met Node's built-in test runner. In this part you test the Course Register properly: a test runner you write yourself, then a real framework (Vitest, which has the same API as Jest), mocks, and component tests for the React dashboard. There's a PHP version of the rules too, with PHPUnit.

One of the rules in `src/register.js` doesn't do what its comment says. Your tests should find it.

| File | What it is |
|---|---|
| [`src/register.js`](src/register.js) | The dashboard's rules: attendance and status. There's a bug in here |
| [`src/reminders.js`](src/reminders.js) | Sends a message to every learner who needs support. You mock the messaging in Task 3 |
| [`src/components/`](src/components) | `StatusBadge`, `AddLearnerForm` and `LearnerRow` from the Part 8 dashboard (Task 4) |
| [`by-hand/checks.js`](by-hand/checks.js) | A test runner with no framework (Task 2) |
| [`test/`](test) | Vitest test files. The `test.todo` lines are yours to turn into real tests |
| [`php/`](php) | The same rules in PHP, with a PHPUnit test file to finish (Task 3, PHP) |

## What you need

- **Node.js**, the current LTS version ([nodejs.org](https://nodejs.org)).
- For the PHP version: **PHP 8.3 or later** and **Composer** ([getcomposer.org](https://getcomposer.org)). PHPUnit 13 needs PHP 8.4; on PHP 8.3 Composer installs PHPUnit 12.

```bash
cd part-14-unit-testing
npm install
npm test           # 6 pass, 17 todo
npm run by-hand    # your no-framework runner
```

---

## Task 1: Which test would catch it? (group, 8 minutes)

On the slide: five bugs. For each, which level of test should have caught it (unit, integration, end-to-end, manual/UAT or non-functional), and why not the others?

## Task 2: Test a function by hand (12 minutes, on your own)

Best: pick a small function from your own work, one that takes something and returns something, and write a second function that tests it. Any language.

No function you can use? Open `by-hand/checks.js`:

1. Run `npm run by-hand`. Three checks pass.
2. Read the comment above `getStatus()` in `src/register.js`. That's the requirement. Add checks for the boundaries: 95, 94.9, 90, 89.9, and a learner on a break.
3. One of your checks should fail. Is the check wrong, or the code? Fix whichever is wrong.

**Stretch:** count passes and failures, print a summary and set `process.exitCode = 1` if anything failed. That's what lets a machine use your tests.

## Task 3: Write it properly (pairs, 15 minutes)

Move your checks into a real test suite: your team's framework, or Vitest in `test/register.test.js`.

1. Turn each `test.todo` into a real test. Name each one so a failure reads like a sentence: "returns At risk for 94.9%".
2. Try `test.each` for the boundaries: one test, many inputs.
3. Add an error path: something that should throw.
4. Break the code on purpose, run `npm test`, and compare the failure output with your own runner's.

**Stretch A:** in `test/reminders.test.js`, use `vi.fn()` to fake `notify` and test `sendReminders()`. Use `beforeEach` to make a fresh fake for each test.
**Stretch B:** watch mode. Run `npm run test:watch`, then save a change and watch the tests rerun.

**PHP developers:** `cd php && composer install && composer test`, then finish `tests/RegisterTest.php`. Try a data provider for the boundaries.

## Task 4: Test a dashboard component (pairs, 10 minutes)

The tests run in a fake browser (jsdom), so there's no real browser to open.

1. In `test/StatusBadge.test.jsx`, check that each status gets the right class with `toHaveClass`.
2. In `test/AddLearnerForm.test.jsx`, submit with no name and check the error appears: `screen.getByRole("alert")`. Check `onAdd` wasn't called.
3. Fill in a valid learner and check `onAdd` was called with the right object.

Find things the way a user would: `getByRole` first, then `getByLabelText`, then `getByText`. `userEvent` is asynchronous, so always `await` it.

**Stretch:** after a valid submit, check the error has gone with `queryByRole` (it returns `null` instead of throwing). Then test `LearnerRow`: a learner on a break has no Mark present button.

---

## Take-home task

1. **Finish the suite.** Get every `test.todo` in `test/` passing, including the mocking tests in `reminders.test.js`, and run `npm run coverage` to see what you missed.
2. **Real work (this is the assessed part).** Pick one real requirement from your job. Decide which level of test it needs and write down why. Write and run the tests in your team's framework. Bring the requirement, your reasoning, the tests and the results, including at least one failure and what you did about it.
3. **Stretch, pick one:** refactor a hard-to-test function at work so it isn't; add a mock so you can test something that depends on a database, an API or the clock; or audit your team's suite: how many tests at each level, and is the balance right?

Leave out anything confidential or personal when you bring work code. Add your links to **Learner Feedback** on your dashboard.

## Going further

- [Vitest](https://vitest.dev) and [Jest](https://jestjs.io/docs/expect): `expect` and matchers
- [Testing Library: which query should I use?](https://testing-library.com/docs/queries/about)
- [PHPUnit](https://phpunit.de)
- [Martin Fowler on the test pyramid](https://martinfowler.com/bliki/TestPyramid.html)

Model answers are on the `solutions` branch.
