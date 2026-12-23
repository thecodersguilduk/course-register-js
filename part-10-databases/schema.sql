-- Course Register database (SQLite)
-- One way to turn the Part 9 ERD into tables. Yours may differ, and that's fine:
-- from Task 2 onwards, use this one so everyone's queries give the same answers.

PRAGMA foreign_keys = ON;  -- SQLite only checks foreign keys when this is on

CREATE TABLE coaches (
  id    INTEGER PRIMARY KEY,
  name  TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE
);

CREATE TABLE cohorts (
  id         INTEGER PRIMARY KEY,
  name       TEXT NOT NULL UNIQUE,
  start_date TEXT NOT NULL,              -- SQLite stores dates as text: 'YYYY-MM-DD'
  coach_id   INTEGER NOT NULL REFERENCES coaches(id)
);

CREATE TABLE learners (
  id        INTEGER PRIMARY KEY,
  name      TEXT NOT NULL,
  cohort_id INTEGER NOT NULL REFERENCES cohorts(id),
  on_break  INTEGER NOT NULL DEFAULT 0 CHECK (on_break IN (0, 1))
);

CREATE TABLE sessions (
  id           INTEGER PRIMARY KEY,
  cohort_id    INTEGER NOT NULL REFERENCES cohorts(id),
  session_date TEXT NOT NULL,
  title        TEXT NOT NULL
);

-- The joining table: one row per learner per session
CREATE TABLE attendance (
  learner_id INTEGER NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  session_id INTEGER NOT NULL REFERENCES sessions(id),
  present    INTEGER NOT NULL CHECK (present IN (0, 1)),
  PRIMARY KEY (learner_id, session_id)    -- a learner can only be marked once per session
);
