# Part 11: The Course Register API

For the session **Creating and Consuming APIs** (slide deck 20).

In Part 10 you built the Course Register database. In this part you consume someone else's API first, then put your own REST API in front of the database, so that your React dashboard from Part 8 can load and change real data.

| File | What it is |
|---|---|
| [`api/server.js`](api/server.js) | The Express app: middleware, `/health`, `/api/cohorts`, and the 404 and error handlers |
| [`api/routes/learners.js`](api/routes/learners.js) | The `/api/learners` routes. `GET /api/learners` is done; you write the rest in Task 5 |
| [`api/db.js`](api/db.js) | Opens the database. The first time, it builds `register.db` from Part 10's `schema.sql` and `seed.sql` |
| [`api/requests.http`](api/requests.http) | Ready-made requests for the VS Code REST Client extension (or copy them into Postman) |
| [`api/check.js`](api/check.js) | `npm run check`: tests your learner routes and tells you what's still failing |

All the data is fictional. Keep anything you add fictional too.

## What you need

- **Node.js 22 or later** ([nodejs.org](https://nodejs.org), choose the LTS version). Check with `node -v`.
- **An API client** for sending requests: [Postman](https://www.postman.com/downloads/), [Bruno](https://www.usebruno.com), the Thunder Client or REST Client extension for VS Code, or `curl` in your terminal. Any of them is fine.

## Running the API

```bash
cd part-11-apis/api
npm install
npm run dev
```

You should see `Course Register API running at http://localhost:3000`. `npm run dev` restarts the API whenever you save a file. Stop it with Ctrl+C.

If you get your data into a mess, `npm run reset-db` rebuilds the database from Part 10's files.

## The API

| Method | Path | Does | Success |
|---|---|---|---|
| GET | `/health` | Is the API up? | 200 |
| GET | `/api/cohorts` | Every cohort, with its coach and sessions run | 200 |
| GET | `/api/learners` | Every learner, in the same shape as `data/learners.json` | 200 |
| GET | `/api/learners/:id` | One learner (Task 5.1) | 200, or 404 |
| POST | `/api/learners` | Add a learner: `{ "name": "Rosa Diaz", "cohort": "Badger" }` (Task 5.2) | 201, or 400 |
| PATCH | `/api/learners/:id` | Change any of `name`, `cohort`, `onBreak` (Task 5.3) | 200, 400 or 404 |
| DELETE | `/api/learners/:id` | Remove a learner and their attendance (Task 5.4) | 204, or 404 |

Every error comes back as JSON: `{ "error": "what went wrong" }`.

---

## Part 1: consuming an API

### Task 1: Explore an API with an API client (10 minutes)

We'll use [JSONPlaceholder](https://jsonplaceholder.typicode.com), a free fake REST API for practice.

1. In your API client, send `GET https://jsonplaceholder.typicode.com/users/1`.
2. Look at the status code, the response body and the headers. What's the `Content-Type`?
3. Try `/users` (every user), `/posts/1` (one post) and `/posts?userId=2` (a query string).
4. Try `/users/999`. What status code do you get, and what's in the body?

**Discuss:** what's the difference between asking for a collection (`/users`) and one item (`/users/1`)?

### Task 2: Read the docs (10 minutes)

Open the JSONPlaceholder [guide](https://jsonplaceholder.typicode.com/guide/) and answer:

1. Which resources are there, and what are their paths?
2. Which HTTP methods can you use? Send a `POST` to `/posts` with a JSON body. What comes back, and with what status code?
3. Does the API need authentication? Why might a real API need it?
4. JSONPlaceholder doesn't really save your changes. How would a real API behave differently?

### Task 3: `fetch` in the console (10 minutes)

Open your browser's developer tools (F12, or Cmd+Option+J on a Mac) on any page and use `fetch` with `async`/`await`:

1. Get every user from `/users` and log just their names.
2. Get user 999. Check `res.ok` and log a helpful message when it's `false`, instead of carrying on.
3. `POST` a new post to `/posts` with `method`, a `Content-Type: application/json` header and a `JSON.stringify`'d body. Log the response.

**Stretch:** write the reusable `apiRequest(url, options)` helper from the slides and use it for all three.

---

## Part 2: creating an API

### Task 4: Run the Course Register API (10 minutes)

1. Install and run the API (see **Running the API** above).
2. Open [http://localhost:3000/health](http://localhost:3000/health) and [http://localhost:3000/api/learners](http://localhost:3000/api/learners) in your browser, then send the same requests from your API client.
3. Read `server.js` and `routes/learners.js`. Find: the middleware, a route handler, where the SQL runs, and where the 404 and error handlers are. Why does the error handler come last?
4. Watch the terminal while you send requests. Which middleware prints those lines?

### Task 5: Build the learner endpoints (pairs, 25 minutes)

Fill in the four TODOs in [`api/routes/learners.js`](api/routes/learners.js), in order:

1. `GET /api/learners/:id`: 200 and the learner, or 404.
2. `POST /api/learners`: check the name isn't blank and the cohort exists (400 if not). Insert the learner, then send 201 and the new learner.
3. `PATCH /api/learners/:id`: change only the fields that were sent. 404 if the learner doesn't exist, 400 if a field is invalid.
4. `DELETE /api/learners/:id`: 204 and no body, or 404.

Use the SQL you wrote in Part 10. **Always** pass values with `?` placeholders, for example `db.prepare("DELETE FROM learners WHERE id = ?").run(id)`. Never build SQL by joining strings with user input in them.

Test each one in your API client or with [`requests.http`](api/requests.http) as you go.

### Task 6: Test, harden and discuss (15 minutes)

1. With the API running, open a second terminal in `part-11-apis/api` and run `npm run check`. Fix anything that fails.
2. Try to break your API: send a name that's 500 characters long, a cohort that's a number, an id of `abc`, a body that isn't JSON. Does it always answer with a sensible status code and a JSON error?
3. **Discuss:**
   - What would someone need to do to add a learner if the API had no validation?
   - What could go wrong if the SQL were built with `` `... WHERE id = ${req.params.id}` ``?
   - Anyone can delete a learner at the moment. How would you stop that?
   - Which of these responses contain personal data? Who should be allowed to see them?

---

## Take-home task (about 6 hours)

The full brief is in the Session Tasks tab of your dashboard.

1. **Finish and extend the API.** Get `npm run check` passing, then add at least two of:
   - a `?cohort=Hare` filter on `GET /api/learners`
   - `POST /api/attendance` with `{ "learnerId": 13, "sessionId": 46, "present": true }`, which marks a learner present or absent (Part 10's Maya Singh fix, as an endpoint)
   - API key middleware: requests that change data need an `X-API-Key` header that matches `API_KEY` in a `.env` file. Run the API with `node --env-file=.env --watch server.js`, and never commit `.env`.
   - a short API reference in your own README: each endpoint, an example request and response, and the errors it can send
2. **Connect your dashboard.** Point your Part 8 React dashboard at the API instead of the JSON files: load learners and cohorts with `fetch`, make Add Learner `POST` to the API, and add a Delete button. Only update state once the API says the request worked.
3. **Portfolio:** write about an API you use or build at work. What does it do? How does it authenticate? How is it documented and tested? How does it handle errors and personal data?

**Submit:** add the link to your fork and your portfolio entry to **Learner Feedback** on your dashboard.
