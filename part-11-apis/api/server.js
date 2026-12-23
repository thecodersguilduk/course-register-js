// Course Register API – Part 11 starter
// Run it with: npm run dev   (restarts whenever you save a file)
import express from "express";
import cors from "cors";
import { openDatabase } from "./db.js";
import learnersRouter from "./routes/learners.js";

const PORT = process.env.PORT || 3000;
const db = openDatabase();
const app = express();

// ---------- 1. Middleware: runs on every request, before the routes ----------

// Turns a JSON request body into req.body
app.use(express.json());

// Lets your React dashboard (Vite runs on port 5173) call this API from the browser
app.use(cors({ origin: "http://localhost:5173" }));

// A tiny logger: prints every request to the terminal
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next(); // without next(), the request would hang here
});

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
app.use("/api/learners", learnersRouter(db));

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
