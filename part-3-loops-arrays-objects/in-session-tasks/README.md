# Loops, Arrays and Objects – in-session tasks

These are the six short tasks you'll do **during** the Loops, Arrays and Objects session (slide deck 06). They warm you up for the Part 3 session task in the folder above, which builds on your Course Register.

Each task folder has an `index.html` and a `script.js`, the same as the main parts. Open `index.html` in your browser and use the console, or copy `script.js` into CodePen's JS panel.

Tasks 2 to 5 build a small register step by step. You can carry on in the same file, or start each task from its own `script.js`.

| Task | What you'll practise |
|---|---|
| [Task 1: Times tables](task-1-times-tables) | `for` and `while` loops, `continue` |
| [Task 2: Start your register](task-2-start-your-register) | Arrays, indexes, `length`, `push`, `splice` |
| [Task 3: Call the register](task-3-call-the-register) | `for...of` and counter loops through an array |
| [Task 4: One learner's record](task-4-one-learners-record) | Objects, properties, `for...in` |
| [Task 5: The full register](task-5-the-full-register) | Arrays of objects, functions that return values, `filter` |
| [Task 6: Explain it with AI](task-6-explain-it-with-ai) | Reading unfamiliar code, `reduce`, edge cases |

---

## Task 1: Times tables

1. Write a loop that prints the 7 times table, one line each: `7 x 1 = 7` up to `7 x 12 = 84`.
2. Wrap it in a function, `timesTable(n)`, so it works for any number.
3. Call it for 3 and for 9.
4. Use a `while` loop to count down from 10 to 1, then print `Session starts!`.

**Stretch:** put a loop inside a loop to print every table from 1 to 12. Use `continue` to skip the 10 times table.

## Task 2: Start your register

1. Create an array called `register` with five first names (made up is fine).
2. Print the first name, the last name and how many are on the register.
3. A late arrival turns up: add them to the end.
4. Someone has left the course: remove them by position.
5. Print the whole array to check it.

**Stretch:** before adding a name, check it isn't already on the register. In JavaScript that's `includes()`. What's it called in your work language?

## Task 3: Call the register

1. Loop through your register and print `Here, Sam?` for each name.
2. Use a counter loop to number them: `1. Sam`, `2. Priya`...
3. Print only the names that start with a letter you choose.
4. Print the register backwards.

**Stretch:** count how many names are longer than four letters, without using `filter`. Hint: a counter variable outside the loop.

## Task 4: One learner's record

1. Create an object for one learner with `name`, `employer`, `present` (true or false), `minutesLate` and `languages` (an array).
2. Print a sentence that uses at least three of its properties.
3. They've just walked in: set `present` to `true` and `minutesLate` to `7`.
4. Add a new property, `email`, then print the whole object.

**Stretch:** loop through the `languages` array and print each one. Then use `for...in` to print every key and value.

## Task 5: The full register

1. Turn your register into an array of five learner objects.
2. Loop through it and print each name with `here` or `absent`.
3. Write `countPresent(register)` that returns how many are here.
4. Write `attendanceRate(register)` that returns a rounded percentage.
5. Print the names of everyone who was late.

**Stretch:** add a `markPresent(name)` method to a `session` object. Rewrite `countPresent` with `filter`. Which version is easier to read?

## Task 6: Explain it with AI

1. Write down your prediction for the code in `script.js`. **Don't run it yet.**
2. Paste the code and the prompt below into an approved AI tool.
3. Run the code: were you right, and was the AI?
4. Try an empty register. What happens, and how would you fix it?

> Explain this JavaScript line by line for a beginner.
> What will it print, and why?
> What happens if the register is empty?
> Show the same logic as a for...of loop.
> Don't change what it does.

**Rules:** your task code only, never work code. An AI tool your employer or TCG approves. The AI's explanation isn't proof. Running the code is.

---

## In your work language

You can do any of these tasks in the language you use at work. The same jobs, four ways:

| Job | JavaScript | Python | PHP | C# (`List<string>`) |
|---|---|---|---|---|
| Loop through a list | `for (const x of a)` | `for x in a:` | `foreach ($a as $x)` | `foreach (var x in a)` |
| Add to the end | `a.push(x)` | `a.append(x)` | `$a[] = $x` | `a.Add(x)` |
| Remove by position | `a.splice(i, 1)` | `a.pop(i)` | `array_splice($a, $i, 1)` | `a.RemoveAt(i)` |
| Is it in the list? | `a.includes(x)` | `x in a` | `in_array($x, $a)` | `a.Contains(x)` |
| How many items? | `a.length` | `len(a)` | `count($a)` | `a.Count` |
| One record | object `{ name: "Sam" }` | dictionary `{"name": "Sam"}` | `["name" => "Sam"]` | a class or record |
| Keep items that pass a test | `a.filter(...)` | list comprehension | `array_filter(...)` | LINQ `Where(...)` |

In C#, a record's properties can't be changed after it's made, so use a class with `{ get; set; }` properties for Task 4.
