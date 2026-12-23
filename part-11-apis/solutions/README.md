# Part 11 model answers

- [`routes/learners.js`](routes/learners.js): all four learner endpoints from Task 5, with validation, plus the `?cohort=` filter.
- [`routes/attendance.js`](routes/attendance.js): `POST /api/attendance` from the take-home.
- [`server.js`](server.js): the starter server plus the API key middleware and the attendance route.
- [`react/`](react): connecting the Part 8 dashboard to the API.

To run them, copy `server.js` and the `routes` folder into `../api`, replacing the starter files, then `npm run dev` and `npm run check` (22 checks should pass).

If you switch the API key on, `npm run check` will get 401s for POST, PATCH and DELETE. That's the key doing its job. Remove `API_KEY` from `.env` to run the checks.

These are one way to do it. Yours can be different and still be right, as long as the checks pass and every error comes back as JSON with a sensible status code.
