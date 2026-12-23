# Connecting your dashboard to the API (take-home, part 2)

Copy [`api.js`](api.js) into your React app's `src` folder, then make these changes to `App.jsx`.

**1. Load the data from the API.** In the `useEffect` that loads the data, swap the two `loadJSON` calls:

```jsx
import { getLearners, getCohorts, createLearner, deleteLearner } from "./api.js";

const [learnerData, cohortData] = await Promise.all([getLearners(), getCohorts()]);
```

The API sends learners in the same shape as `learners.json`, so the rest of your dashboard works unchanged. `/api/cohorts` doesn't include `nextSession` (it isn't in the database), so hide that part of the cohort summary or add a column for it.

**2. Add learners through the API.** The database works out sessions attended from the attendance table, so a new learner starts on 0. Remove the sessions attended field from `AddLearnerForm`, then:

```jsx
const handleAdd = async ({ name, cohort }) => {
  try {
    const saved = await createLearner({ name, cohort });
    setLearners((current) => [...current, saved]);
  } catch (err) {
    setError(err.message);
  }
};
```

**3. Delete a learner.** Add a Delete button to `LearnerRow` that calls `onDelete(learner.id)`, and in `App`:

```jsx
const handleDelete = async (id) => {
  try {
    await deleteLearner(id);
    setLearners((current) => current.filter((l) => l.id !== id));
  } catch (err) {
    setError(err.message);
  }
};
```

Notice that the state only changes **after** the API says it worked. If the request fails, the dashboard doesn't pretend it succeeded.

**About the API key stretch:** don't put `API_KEY` in your React code. Anything in front-end code can be read by anyone who opens the browser's developer tools. A real app would have users log in and send a token instead.
