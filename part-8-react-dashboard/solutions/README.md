# Part 8 solutions

These are on the `solutions` branch only. One possible answer for each session; there are other good ways to do it.

| Folder | What it is |
|---|---|
| `react-1/src` | The static dashboard at the end of React Part 1 (Tasks 3–6 plus the take-home "Who needs support?" panel) |
| `react-2/src` | The interactive dashboard at the end of React Part 2 (Tasks 2–6 and the stretch) |

To run one, copy its `src` folder over the `src` folder in `../starter-app`, then run `npm install` and `npm run dev`.

## Points to draw out in the sessions

- **Derived data isn't state.** `register`, `visible` and the stat numbers are worked out from `learners`, `selectedCohort` and `searchText` on every render. Storing them in state too means two copies that can drift apart.
- **Functional updates.** `setLearners((current) => markPresent(current, id))` always works from the latest state, even if two updates happen together.
- **Immutable updates.** `markPresent` and `addLearner` (from Part 6) return new arrays, so React can see something changed. `learners.push(...)` followed by `setLearners(learners)` won't re-render.
- **Keys.** Rows use `learner.id`. With the index as the key, adding or filtering learners can mix up which row is which.
- **useEffect clean-up.** The `ignore` flag stops a slow response updating state after the component has gone. In development, StrictMode runs effects twice on purpose, so learners will see the data load twice in the Network tab.
- **Loading and error states** follow the same pattern as Part 7: loading → data or error.
