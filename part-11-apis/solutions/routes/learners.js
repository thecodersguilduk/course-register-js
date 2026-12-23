// Routes for /api/learners – Part 11 SOLUTION (Task 5 and the ?cohort= stretch)
import { Router } from "express";

const LEARNER_SQL = `
  SELECT l.id, l.name, c.name AS cohort,
         (SELECT COUNT(*) FROM sessions s WHERE s.cohort_id = c.id) AS sessionsRun,
         (SELECT COALESCE(SUM(a.present), 0) FROM attendance a WHERE a.learner_id = l.id) AS sessionsAttended,
         l.on_break AS onBreak
  FROM learners l
  JOIN cohorts c ON c.id = l.cohort_id`;

const toLearner = (row) => ({ ...row, onBreak: row.onBreak === 1 });

export default function learnersRouter(db, { requireApiKey = (req, res, next) => next() } = {}) {
  const router = Router();

  // Prepared once, reused on every request. Values always go in through ? placeholders.
  const findLearner = db.prepare(`${LEARNER_SQL} WHERE l.id = ?`);
  const findCohort = db.prepare("SELECT id FROM cohorts WHERE name = ?");
  const cohortNames = () => db.prepare("SELECT name FROM cohorts ORDER BY id").pluck().all();

  const getLearner = (id) => {
    const row = findLearner.get(id);
    return row ? toLearner(row) : undefined;
  };

  // Checks a request body. Returns { error } or { values } ready for the database.
  // With partial: true (PATCH), every field is optional but at least one is needed.
  function validate(body, { partial = false } = {}) {
    if (!body || typeof body !== "object" || Array.isArray(body)) return { error: "Send the learner as a JSON object" };

    const allowed = ["name", "cohort", "onBreak"];
    const unknown = Object.keys(body).filter((key) => !allowed.includes(key));
    if (unknown.length) return { error: `Unknown field(s): ${unknown.join(", ")}. You can send ${allowed.join(", ")}.` };
    if (partial && Object.keys(body).length === 0) return { error: `Send at least one of: ${allowed.join(", ")}` };

    const values = {};
    if (!partial || "name" in body) {
      if (typeof body.name !== "string" || body.name.trim() === "") return { error: "name is required and can't be blank" };
      if (body.name.trim().length > 100) return { error: "name must be 100 characters or fewer" };
      values.name = body.name.trim();
    }
    if (!partial || "cohort" in body) {
      const cohort = typeof body.cohort === "string" ? findCohort.get(body.cohort) : undefined;
      if (!cohort) return { error: `cohort must be one of: ${cohortNames().join(", ")}` };
      values.cohort_id = cohort.id;
    }
    if ("onBreak" in body) {
      if (typeof body.onBreak !== "boolean") return { error: "onBreak must be true or false" };
      values.on_break = body.onBreak ? 1 : 0;
    } else if (!partial) {
      values.on_break = 0;
    }
    return { values };
  }

  // Turns "13" into 13. Anything that isn't a positive whole number can't be a learner id.
  const parseId = (raw) => (/^\d+$/.test(raw) ? Number(raw) : null);

  // GET /api/learners  (stretch: ?cohort=Hare)
  router.get("/", (req, res) => {
    const { cohort } = req.query;
    const rows = cohort
      ? db.prepare(`${LEARNER_SQL} WHERE c.name = ? ORDER BY l.id`).all(cohort)
      : db.prepare(`${LEARNER_SQL} ORDER BY l.id`).all();
    res.json(rows.map(toLearner));
  });

  // GET /api/learners/:id
  router.get("/:id", (req, res) => {
    const learner = getLearner(parseId(req.params.id));
    if (!learner) return res.status(404).json({ error: `No learner with id ${req.params.id}` });
    res.json(learner);
  });

  // POST /api/learners
  router.post("/", requireApiKey, (req, res) => {
    const { error, values } = validate(req.body);
    if (error) return res.status(400).json({ error });

    const result = db
      .prepare("INSERT INTO learners (name, cohort_id, on_break) VALUES (?, ?, ?)")
      .run(values.name, values.cohort_id, values.on_break);
    const learner = getLearner(result.lastInsertRowid);
    res.status(201).location(`/api/learners/${learner.id}`).json(learner);
  });

  // PATCH /api/learners/:id
  router.patch("/:id", requireApiKey, (req, res) => {
    const id = parseId(req.params.id);
    if (!getLearner(id)) return res.status(404).json({ error: `No learner with id ${req.params.id}` });

    const { error, values } = validate(req.body, { partial: true });
    if (error) return res.status(400).json({ error });

    // Build "name = ?, on_break = ?" from the fields that were sent.
    // The column names come from our own validate(), never from the request, so this is safe.
    const columns = Object.keys(values);
    db.prepare(`UPDATE learners SET ${columns.map((col) => `${col} = ?`).join(", ")} WHERE id = ?`).run(
      ...columns.map((col) => values[col]),
      id
    );
    res.json(getLearner(id));
  });

  // DELETE /api/learners/:id  (their attendance rows go too: ON DELETE CASCADE in schema.sql)
  router.delete("/:id", requireApiKey, (req, res) => {
    const { changes } = db.prepare("DELETE FROM learners WHERE id = ?").run(parseId(req.params.id));
    if (changes === 0) return res.status(404).json({ error: `No learner with id ${req.params.id}` });
    res.status(204).end();
  });

  return router;
}
