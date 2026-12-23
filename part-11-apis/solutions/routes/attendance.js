// POST /api/attendance – Part 11 SOLUTION (take-home stretch)
// Body: { "learnerId": 13, "sessionId": 46, "present": true }
// Marks a learner present or absent for one session. Marking them again updates the same row.
import { Router } from "express";

export default function attendanceRouter(db, { requireApiKey = (req, res, next) => next() } = {}) {
  const router = Router();

  router.post("/", requireApiKey, (req, res) => {
    const { learnerId, sessionId, present } = req.body ?? {};
    if (!Number.isInteger(learnerId) || !Number.isInteger(sessionId) || typeof present !== "boolean") {
      return res.status(400).json({ error: "Send learnerId and sessionId as whole numbers, and present as true or false" });
    }

    const learner = db.prepare("SELECT cohort_id FROM learners WHERE id = ?").get(learnerId);
    if (!learner) return res.status(404).json({ error: `No learner with id ${learnerId}` });
    const session = db.prepare("SELECT cohort_id FROM sessions WHERE id = ?").get(sessionId);
    if (!session) return res.status(404).json({ error: `No session with id ${sessionId}` });
    if (session.cohort_id !== learner.cohort_id) {
      return res.status(400).json({ error: "That session belongs to a different cohort" });
    }

    db.prepare(
      `INSERT INTO attendance (learner_id, session_id, present) VALUES (?, ?, ?)
       ON CONFLICT (learner_id, session_id) DO UPDATE SET present = excluded.present`
    ).run(learnerId, sessionId, present ? 1 : 0);

    res.json({ learnerId, sessionId, present });
  });

  return router;
}
