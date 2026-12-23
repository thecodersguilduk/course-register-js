// Routes for /api/learners
// The paths here are relative: "/" means /api/learners and "/:id" means /api/learners/:id
import { Router } from "express";

// The same shape as data/learners.json, so your React dashboard can use it unchanged.
// sessionsRun and sessionsAttended are worked out from the sessions and attendance tables.
const LEARNER_SQL = `
  SELECT l.id, l.name, c.name AS cohort,
         (SELECT COUNT(*) FROM sessions s WHERE s.cohort_id = c.id) AS sessionsRun,
         (SELECT COALESCE(SUM(a.present), 0) FROM attendance a WHERE a.learner_id = l.id) AS sessionsAttended,
         l.on_break AS onBreak
  FROM learners l
  JOIN cohorts c ON c.id = l.cohort_id`;

// Always pass values with ? placeholders, e.g. db.prepare("... WHERE l.id = ?").get(id).
// Never glue user input into the SQL string yourself: that's how SQL injection happens.

// SQLite stores true/false as 1/0, so turn onBreak back into a real boolean
const toLearner = (row) => ({ ...row, onBreak: row.onBreak === 1 });

export default function learnersRouter(db) {
  const router = Router();

  // Worked example – GET /api/learners: every learner
  router.get("/", (req, res) => {
    const rows = db.prepare(`${LEARNER_SQL} ORDER BY l.id`).all();
    res.json(rows.map(toLearner));
  });

  // TODO Task 5.1 – GET /api/learners/:id
  //   Find one learner. 200 and the learner if found, 404 and { error } if not.
  //   Hint: add  WHERE l.id = ?  to LEARNER_SQL and use .get(id). It returns undefined if there's no row.

  // TODO Task 5.2 – POST /api/learners
  //   Body: { "name": "Rosa Diaz", "cohort": "Badger" }  (onBreak is optional, default false)
  //   400 and { error } if the name is missing or empty, or the cohort doesn't exist.
  //   Otherwise INSERT the learner, then send 201 and the new learner (look it up by its new id).
  //   Hint: .run() returns { lastInsertRowid }.

  // TODO Task 5.3 – PATCH /api/learners/:id
  //   Body: any of name, cohort, onBreak. Change only what's sent.
  //   404 if the learner doesn't exist, 400 if a field is invalid, otherwise 200 and the updated learner.

  // TODO Task 5.4 – DELETE /api/learners/:id
  //   204 and no body if deleted, 404 if the learner doesn't exist.
  //   Hint: .run() returns { changes }: how many rows were deleted.

  return router;
}
