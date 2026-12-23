# Part 8: Course Register Dashboard in React

Across **React Part 1** and **React Part 2** you'll rebuild your Course Register as a React dashboard: stat cards, a cohort summary, filters, a search box, a form to add learners and data loaded with `fetch`.

- React Part 1: components, props, JSX and lists. By the end of the session you'll have a dashboard built from static data.
- React Part 2: state, events, controlled forms and `useEffect`. By the end the dashboard is interactive and loads its data like a real app.

You'll use everything from [Part 6: Modern JavaScript](../part-6-modern-js) and [Part 7: Asynchronous JavaScript](../part-7-async-js), so do those first.

## What's in this folder

| Path | What it is |
|---|---|
| `starter-app/src/dashboard.css` | All the styling, so you can focus on React. The class names are listed at the top of the file. |
| `starter-app/src/data/learners.js` | The register as a JavaScript module (React Part 1). |
| `starter-app/src/utils/register.js` | Your Part 6 functions, exported so components can import them. |
| `starter-app/public/learners.json` and `cohorts.json` | The same data as JSON files to `fetch` (React Part 2). |
| `starter-app/` | A complete Vite project with all of the above. Use it if setting up your own project goes wrong. |

All learners are fictional. If you swap in your own data, keep it fictional.

---

## React Part 1: in-session tasks

### Task 1: A VS Code snippet (follow along)

1. Open the settings cog in VS Code (bottom left) and choose **Snippets**.
2. Create a global snippets file and call it whatever you like.
3. Paste the snippet your trainer shares in Slack inside the `{ }`.
4. In any `.jsx` file, type `rfc` and press Tab. You'll use this for every component today.

### Task 2: React Developer Tools (group task, 10 minutes)

1. Install **React Developer Tools** in Chrome (or your browser).
2. Go to a site built with React, such as airbnb.co.uk.
3. Open the **Components** tab and explore. How has the page been split into components? Discuss with the group.

### Task 3: Set up your dashboard (15 minutes)

1. In the folder where you keep your projects, run:

   ```bash
   npm create vite@latest course-register-dashboard -- --template react
   cd course-register-dashboard
   npm install
   npm run dev
   ```

2. Open the link it shows you. You should see the Vite starter page.
3. Copy these three files from `starter-app/src` into your project's `src` folder, keeping the same folders: `dashboard.css`, `data/learners.js` and `utils/register.js`.
4. In `src/main.jsx`, change `import './index.css'` to `import './dashboard.css'`. Delete `App.css` and `index.css`.
5. Replace everything in `App.jsx` so it just returns:

   ```jsx
   <main className="dashboard">
     <h1>Course Register Dashboard</h1>
   </main>
   ```

**Stuck?** Copy the whole `starter-app` folder, then run `npm install` and `npm run dev` inside it.

### Task 4: Your first components (15 minutes)

1. Create a `Header` component that takes a `title` prop and shows it in an `<h1>`. Give it a `children` prop too, and show the children underneath, so you can write:

   ```jsx
   <Header title="Course Register Dashboard">
     <p>Attendance across all cohorts.</p>
   </Header>
   ```

2. Create a `StatCard` component that takes `label`, `value` and `hint` props. Use the classes `stat-card`, `stat-label`, `stat-value` and `stat-hint`.
3. In `App`, show four stat cards inside `<section className="stats">`. Use made-up numbers for now: Learners, Average attendance, Need support, On a break.

### Task 5: Real data in, props out (20 minutes)

1. In `App.jsx`, import `learners` from `./data/learners.js` and the functions you need from `./utils/register.js`.
2. Work out the real numbers (`withAttendance`, `averageAttendance` and a `filter` or two) and pass them to your stat cards as props. You should get 15 learners, 89.7% average attendance, 4 who need support and 2 on a break.
3. Create a `Panel` component that takes a `title` and `children`. Inside a `Panel` titled "Cohorts", show the result of `cohortSummary(learners)` as a list (`className="cohort-list"`).

### Task 6: Lists and keys (20 minutes)

1. Create `LearnerTable` and `LearnerRow` components. `LearnerTable` takes the array of learners and uses `.map()` to render one `LearnerRow` per learner.
2. Give each row a `key`. Use the learner's `id`, not the array index. Why?
3. Create a `StatusBadge` component that turns a status into a coloured badge: "Needs support" needs the classes `status-badge status-needs-support`.

**Stretch:** show "–" instead of a percentage for learners on a break, and show a single "No learners match your filters" row if the array is empty.

---

## React Part 2: in-session tasks

### Task 1: Back to your dashboard (5 minutes)

Open your dashboard project and run `npm run dev`. Check your Part 1 dashboard still shows.

### Task 2: Your first state (15 minutes)

1. In `App`, import `useState` and create a `selectedCohort` state that starts as `"All"`.
2. Create a `CohortFilters` component with four buttons: All, Otter, Badger and Hare (`className="filter"`). Pass it `selected` and `onSelect` props.
3. Clicking a button calls `onSelect` with that cohort. Set `aria-pressed` to `true` on the selected button.
4. Show only learners in the selected cohort in the table, using `byCohort`. Don't store the filtered list in state; work it out on every render.

### Task 3: Events that change the data (15 minutes)

1. Move the learners into state: `const [learners, setLearners] = useState(initialLearners)`. You'll need to rename the import.
2. Add a "Mark present" button to each row (except learners on a break).
3. Clicking it calls `setLearners((current) => markPresent(current, learner.id))`.
4. Watch the stat cards and cohort summary update by themselves. Why do they?

### Task 4: A controlled input (15 minutes)

1. Create a `searchText` state.
2. Create a `SearchBox` component with a label and an `<input type="search">`. Its `value` comes from state, and `onChange` updates state.
3. Filter the table by cohort **and** search text: `searchByName(byCohort(register, selectedCohort), searchText)`.

### Task 5: Add a learner (20 minutes)

1. Create an `AddLearnerForm` component (`className="add-learner"`) with a name input, a cohort `<select>` and a sessions attended number input. Keep all three in one state object.
2. On submit, call `event.preventDefault()`, then pass the new learner up to `App`, which adds it with `setLearners((current) => addLearner(current, newLearner))`.
3. Sessions run comes from the cohort: Otter 20, Badger 16, Hare 12.
4. Validate it: the name can't be empty, and sessions attended must be a whole number between 0 and sessions run. Show errors in `<p className="form-error">`.
5. Clear the form after a successful submit.

### Task 6: Load the data with useEffect (25 minutes)

1. Start `learners` as an empty array, and add `isLoading` (true) and `error` (null) states.
2. In a `useEffect` with an empty dependency array, load `/learners.json` and `/cohorts.json` with `Promise.all`. (They're already in the `public` folder of the starter app; copy them into yours.) Use the `loadJSON` pattern from Part 7.
3. While loading, show `<p className="message">Loading the register…</p>`. If it fails, show the error in `<p className="message error">`. Test this by misspelling the file name.
4. Show each cohort's coach and next session in your cohort summary.

**Stretch:** add a second `useEffect` that sets `document.title` to include how many learners need support, and only runs when that number changes.

---

## Take-home tasks

The full briefs are in the Session Tasks tab of your dashboard.

- **After React Part 1:** finish your static dashboard. Every component goes in its own file in `src/components`. Add a "Who needs support?" panel, then commit and push to your fork.
- **After React Part 2:** make it yours. Pick at least three improvements from the brief (sorting, saving to `localStorage`, a cohort attendance chart, a learner detail panel, deploying it), then write a short README with a screenshot.
