# Part 14 model answers

A complete, working copy of Part 14 with the tasks done.

```bash
npm install
npm run by-hand   # 8 passed, 0 failed
npm test          # every test passes
npm run coverage  # which lines the tests ran
```

PHP: `cd php && composer install && composer test`.

## The bug

`getStatus()` used `attendance > 95`, but the requirement (the comment above it, and the dashboard) says **95 and over** is On track. So a learner on exactly 95% showed as At risk. The first boundary test finds it: in `by-hand/checks.js`, in the `test.each` table in `test/register.test.js`, and in the PHP data provider. The fix is `>= 95`, in `src/register.js` and `php/src/Register.php`.

The lesson: test the requirement, not the code. A test copied from the code would have used `> 95` too, and passed.

## What else is here

- `by-hand/checks.js` counts passes and failures and sets a non-zero exit code, so CI could use it.
- `test/register.test.js` covers the boundaries with `test.each`, decimals with `toBeCloseTo`, and `toEqual` vs `toBe` to show `withAttendance()` doesn't change its input.
- `test/reminders.test.js` mocks `notify` with `vi.fn()`, uses `beforeEach` for a fresh mock in every test, and tests the error path with `toThrow`.
- `test/StatusBadge.test.jsx`, `test/AddLearnerForm.test.jsx` and `test/LearnerRow.test.jsx` find elements by role and label, type and click with `userEvent`, and use `queryByRole` to check something has gone.
