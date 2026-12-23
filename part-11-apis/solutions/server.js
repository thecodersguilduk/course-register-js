// Course Register API – Part 11 SOLUTION (Tasks 4–6 and the take-home stretches)
// Copy this file and the routes folder into ../api, then run: npm run dev
// To switch on the API key, create api/.env with a line like  API_KEY=choose-a-long-random-string
// and start the API with:  node --env-file=.env --watch server.js
import express from "express";
import cors from "cors";
import { openDatabase } from "./db.js";
import learnersRouter from "./routes/learners.js";
import attendanceRouter from "./routes/attendance.js";

const PORT = process.env.PORT || 3000;
const db = openDatabase();
const app = express();

// ---------- 1. Middleware: runs on every request, before the routes ----------

// Turns a JSON request body into req.body
app.use(express.json());

// Lets your React dashboard (Vite runs on port 5173) call this API from the browser
app.use(cors({ origin: "http://localhost:5173", allowedHeaders: ["Content-Type", "X-API-Key"] }));

// A tiny logger: prints every request to the terminal
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next(); // without next(), the request would hang here
});

// Stretch: requests that change data need the right X-API-Key header.
// If API_KEY isn't set, the key isn't checked, so the API still works while you build it.
function requireApiKey(req, res, next) {
  if (!process.env.API_KEY) return next();
  if (req.get("X-API-Key") !== process.env.API_KEY) {
    return res.status(401).json({ error: "Send a valid X-API-Key header to change data" });
  }
  next();
}

// ---------- 2. Routes ----------

// Is the API up?
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Worked example: every cohort, with its coach and how many sessions it has run
app.get("/api/cohorts", (req, res) => {
  const cohorts = db
    .prepare(
      `SELECT c.id, c.name, co.name AS coach, c.start_date AS startDate, COUNT(s.id) AS sessionsRun
       FROM cohorts c
       JOIN coaches co ON co.id = c.coach_id
       LEFT JOIN sessions s ON s.cohort_id = c.id
       GROUP BY c.id
       ORDER BY c.start_date`
    )
    .all();
  res.json(cohorts);
});

// Everything under /api/learners lives in routes/learners.js
app.use("/api/learners", learnersRouter(db, { requireApiKey }));
app.use("/api/attendance", attendanceRouter(db, { requireApiKey }));

// ---------- 3. When nothing matched, or something broke ----------

// No route matched: send a JSON 404, not Express's HTML page
app.use((req, res) => {
  res.status(404).json({ error: `No route for ${req.method} ${req.originalUrl}` });
});

// Error-handling middleware has 4 parameters and goes last
app.use((err, req, res, next) => {
  // express.json() sends a 400 error when the body isn't valid JSON
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "The request body isn't valid JSON" });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server" });
});

app.listen(PORT, () => {
  console.log(`Course Register API running at http://localhost:${PORT}`);
});
