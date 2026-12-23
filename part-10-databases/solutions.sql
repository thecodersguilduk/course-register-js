-- Part 10 model answers. Run schema.sql and seed.sql first.

-- ============ Task 3: CRUD ============

-- 1. Every cohort
SELECT * FROM cohorts;

-- 2. Learners in the Hare cohort, alphabetically
SELECT name FROM learners WHERE cohort_id = 3 ORDER BY name;

-- 3. Add a fictional learner to Badger
INSERT INTO learners (name, cohort_id) VALUES ('Sam Example', 2);

-- 4. Ella Hughes is back from her break
UPDATE learners SET on_break = 0 WHERE name = 'Ella Hughes';

-- 5. Maya Singh was marked absent from Hare's Session 10 by mistake
SELECT id FROM sessions WHERE cohort_id = 3 AND title = 'Session 10';   -- 46
UPDATE attendance SET present = 1 WHERE learner_id = 13 AND session_id = 46;
SELECT SUM(present) FROM attendance WHERE learner_id = 13;              -- now 8

-- 6. Remove the learner you added
DELETE FROM learners WHERE name = 'Sam Example';

-- ============ Task 4: the dashboard in SQL ============

-- 1. How many learners in each cohort? (LEFT JOIN keeps Kestrel, with 0)
SELECT c.name, COUNT(l.id) AS learners
FROM cohorts c
LEFT JOIN learners l ON l.cohort_id = c.id
GROUP BY c.id
ORDER BY c.id;

-- 2. Each cohort and its coach
SELECT c.name AS cohort, co.name AS coach
FROM cohorts c
JOIN coaches co ON co.id = c.coach_id;

-- 3 and 4. Sessions attended, sessions run and attendance % for each learner
SELECT l.name,
       SUM(a.present) AS attended,
       COUNT(*) AS run,
       ROUND(100.0 * SUM(a.present) / COUNT(*), 1) AS percentage
FROM learners l
JOIN attendance a ON a.learner_id = l.id
GROUP BY l.id
ORDER BY percentage DESC;

-- 5. Status for each learner, then how many have each status
SELECT l.name,
       CASE
         WHEN l.on_break = 1 THEN 'On a break'
         WHEN 100.0 * SUM(a.present) / COUNT(*) >= 95 THEN 'On track'
         WHEN 100.0 * SUM(a.present) / COUNT(*) >= 90 THEN 'At risk'
         ELSE 'Needs support'
       END AS status
FROM learners l
JOIN attendance a ON a.learner_id = l.id
GROUP BY l.id;

SELECT status, COUNT(*) AS learners
FROM (
  SELECT CASE
           WHEN l.on_break = 1 THEN 'On a break'
           WHEN 100.0 * SUM(a.present) / COUNT(*) >= 95 THEN 'On track'
           WHEN 100.0 * SUM(a.present) / COUNT(*) >= 90 THEN 'At risk'
           ELSE 'Needs support'
         END AS status
  FROM learners l
  JOIN attendance a ON a.learner_id = l.id
  GROUP BY l.id
)
GROUP BY status;

-- 6. Who needs support? (not on a break, under 90%)
SELECT l.name, c.name AS cohort,
       ROUND(100.0 * SUM(a.present) / COUNT(*), 1) AS percentage
FROM learners l
JOIN cohorts c ON c.id = l.cohort_id
JOIN attendance a ON a.learner_id = l.id
WHERE l.on_break = 0
GROUP BY l.id
HAVING 100.0 * SUM(a.present) / COUNT(*) < 90
ORDER BY percentage;

-- 7. Stretch: average attendance for each cohort, leaving out learners on a break
SELECT cohort, ROUND(AVG(percentage), 1) AS average
FROM (
  SELECT c.name AS cohort, c.id AS cohort_id,
         100.0 * SUM(a.present) / COUNT(*) AS percentage
  FROM learners l
  JOIN cohorts c ON c.id = l.cohort_id
  JOIN attendance a ON a.learner_id = l.id
  WHERE l.on_break = 0
  GROUP BY l.id
)
GROUP BY cohort_id
ORDER BY cohort_id;

-- 8. Stretch: each learner's most recent absence
SELECT l.name, MAX(s.session_date) AS last_missed
FROM learners l
JOIN attendance a ON a.learner_id = l.id
JOIN sessions s ON s.id = a.session_id
WHERE a.present = 0
GROUP BY l.id
ORDER BY last_missed DESC;
