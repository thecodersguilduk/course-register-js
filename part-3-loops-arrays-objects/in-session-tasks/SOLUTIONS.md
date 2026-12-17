# Loops, Arrays and Objects – in-session task solutions

These are on the `solutions` branch only. The `main` branch has the starter code.

Every `script.js` on this branch runs with Node and has been tested on Node 22.

## Key answers

| Task | What to check for | Key output |
| --- | --- | --- |
| 1 | `i <= 12` (not `< 12`); something changes inside the `while` | `7 x 12 = 84`, then `10` down to `1`, then `Session starts!` |
| 2 | Last item uses `length - 1`, not a hard-coded index | After push and splice: `['Sam', 'Priya', 'Alex', 'Mohammed', 'Chloe']` |
| 3 | `i < register.length`; the backwards loop goes down to `i >= 0` | Stretch with the starter names: `2` (Priya and Mohammed) |
| 4 | Assigning a new key adds it; `for...in` gives keys, not values | Object now has `present: true`, `minutesLate: 7`, `email` |
| 5 | Functions **return**, they don't print; rate uses `Math.round` | With the solution data: `4 here`, `80% attendance` |
| 6 | Prediction written down before running | `67`. An empty register gives `NaN` (0 / 0) |

## Common mistakes to look out for

- **Off by one:** `i <= register.length` prints `undefined` at the end. Ask what index the last item is at.
- **Infinite while loop:** they forget `count = count - 1`. CodePen stops it, but ask why it never ended.
- **`for...in` on an array:** it gives the indexes as strings (`'0'`, `'1'`...), not the names. Point them to `for...of`.
- **Printing instead of returning:** `countPresent` logs a number but `attendanceRate` gets `undefined`. This links back to the session 04 return task.
- **Integer maths in other languages:** in C#, `2 / 3` is `0` because both are `int`. Cast one side to `double` first. Python 3 and PHP give a decimal.
- **C# records can't be changed:** for Task 4, steps 3 and 4, they need a class with `{ get; set; }` properties, or `with`.

## Task 6 talking points

- `reduce` takes a function and a starting value (`0`). The function runs once per item and passes the running total along.
- Did the AI predict `67` or `66.67`? Many tools skip over `Math.round`, which is a good reason to run the code.
- Empty register: `0 / 0` is `NaN` in JavaScript. In C# integer division by zero throws an exception, and in Python it raises `ZeroDivisionError`. The fix is a guard: `if (list.length === 0) return 0;`
