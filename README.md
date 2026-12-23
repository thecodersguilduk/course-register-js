# Course Register – JavaScript session tasks

Starter code for The Coders Guild's Software Development JavaScript sessions.
You'll build one app, a course register, step by step: from variables in Part 1, to an interactive page in Part 5, to a React dashboard in Part 8. In Part 9 you step back and design it with analysis artefacts, in Part 10 you build its database, in Part 11 you put an API in front of it, in Part 12 you automate the checks and reports around it, in Part 13 you turn its styles into a design system, and in Part 14 you unit test it.

| Folder | Session |
|---|---|
| [`part-1-variables`](part-1-variables) | Introduction to Programming Concepts |
| [`part-2-functions`](part-2-functions) | Functions and Control Flow |
| [`part-3-loops-arrays-objects`](part-3-loops-arrays-objects) | Loops, Arrays and Objects |
| [`part-4-pseudocode`](part-4-pseudocode) | Pseudocode and Comments |
| [`part-5-dom`](part-5-dom) | Introduction to the DOM |
| [`part-6-modern-js`](part-6-modern-js) | Self-study before React Part 1: modern JavaScript |
| [`part-7-async-js`](part-7-async-js) | Self-study before React Part 2: asynchronous JavaScript and `fetch` |
| [`part-8-react-dashboard`](part-8-react-dashboard) | React Part 1 and React Part 2 |
| [`part-9-designing-artefacts`](part-9-designing-artefacts) | Designing and Using Artefacts: design the Course Register |
| [`part-10-databases`](part-10-databases) | Database Fundamentals: build and query the Course Register database |
| [`part-11-apis`](part-11-apis) | Creating and Consuming APIs: build a REST API for the Course Register |
| [`part-12-automation`](part-12-automation) | Automation: linting, tests, CI, scheduled jobs and AI-assisted coding |
| [`part-13-design-system`](part-13-design-system) | Design Systems: design tokens, accessible components and a living style guide |
| [`part-14-unit-testing`](part-14-unit-testing) | Unit Testing in JS and PHP: hand-rolled tests, Vitest, mocks, component tests and PHPUnit |

Each task's full brief is in the Session Tasks tab of your dashboard.

Some sessions also have short **in-session tasks** that you do live during the session. They live in an `in-session-tasks` folder inside that session's part:

| Folder | Session |
|---|---|
| [`part-3-loops-arrays-objects/in-session-tasks`](part-3-loops-arrays-objects/in-session-tasks) | Loops, Arrays and Objects (slide deck 06) |

## Getting started

**Option 1: fork this repo (recommended)**

1. Click **Fork** at the top of this page to get your own copy.
2. Clone your fork, open the folder for the part you're working on and open `index.html` in your browser.
3. Parts 1–4 and 6 run in the console. Open your browser's developer tools (F12, or Cmd+Option+J on a Mac) to see your output.
4. Commit as you go, with clear messages. Push to your fork when you're done.
5. For Part 5, you can switch on GitHub Pages for your fork so the finished page has a live link.
6. Part 7 uses `fetch`, so it needs a local server: use VS Code's Live Server extension, or run `npx serve .` from the root of the repo.
7. Part 8 is a React app built with Vite, Part 11 is a Node.js API, and Parts 12 to 14 are Node.js toolkits (Part 14 also has a PHP version). Their READMEs explain how to set them up.

**Option 2: CodePen**

Works for Parts 1–7. Create a new pen and copy each file into the matching panel. Copy what's inside `<body>` (without the `<script>` tag) into the HTML panel, `style.css` into the CSS panel and `script.js` into the JS panel. Use CodePen's **Console** button to see your output. For Part 7, switch `DATA_URL` to the CodePen line at the top of `script.js`.

## Submitting

Add the link to your work (your fork, GitHub Pages or pen) to **Learner Feedback** on your dashboard.

## Data

Every learner in this repo is made up. If you swap in your own data, for example in the Part 3 stretch, keep it fictional. Never use real people's details.
