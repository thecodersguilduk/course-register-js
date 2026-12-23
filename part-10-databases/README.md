# Part 10: The Course Register database

For the session **Database Fundamentals** (slide deck 18).

Last session you designed the Course Register with an ERD. Now you build that database and query it: first by creating, reading, updating and deleting rows, then by rebuilding your dashboard's numbers in SQL.

| File | What it is |
|---|---|
| [`schema.sql`](schema.sql) | The tables: coaches, cohorts, learners, sessions and attendance (SQLite) |
| [`seed.sql`](seed.sql) | Sample data: the same learners as [`../data/learners.json`](../data/learners.json), with one attendance row per learner per session |
| [`queries.sql`](queries.sql) | The questions for Tasks 3 and 4, with checks so you know you've got it right |
| [`learner-document.json`](learner-document.json) | One learner stored as a document, the way a NoSQL database like MongoDB might store it (Task 5) |

All the data is fictional. Keep anything you add fictional too.

## Where to run SQL

We use **SQLite**: a whole database in one file, with nothing to install on a server. Pick one:

- **DB Fiddle** (no install): go to [db-fiddle.com](https://www.db-fiddle.com), choose **SQLite** from the database menu, paste `schema.sql` then `seed.sql` into the **Schema SQL** panel and write your queries in the **Query SQL** panel. DB Fiddle rebuilds the database every time you press **Run**, so put a change (`INSERT`, `UPDATE`, `DELETE`) and the `SELECT` that checks it in the same run.
- **DB Browser for SQLite** ([sqlitebrowser.org](https://sqlitebrowser.org)): create a new database, then run `schema.sql` and `seed.sql` in the **Execute SQL** tab. Your changes are saved in the file.
- **VS Code**: install a SQLite extension, or use the `sqlite3` command line: `sqlite3 register.db < schema.sql`, then `sqlite3 register.db < seed.sql`.

MySQL and PostgreSQL use the same SQL for almost everything here. The main differences are data types and how ids are generated (`AUTO_INCREMENT` in MySQL, `SERIAL` or `GENERATED ... AS IDENTITY` in PostgreSQL).

---

## Task 1: Recap your ERD (5 minutes)

Open the ERD you drew in [Part 9](../part-9-designing-artefacts). Check it has coaches, cohorts, learners, sessions and attendance, a primary key on every table, and foreign keys for every relationship. Fix anything you spot now.

## Task 2: Create your tables (15 minutes)

Write a `CREATE TABLE` statement for each entity in your ERD:

- choose a sensible data type for each column (`INTEGER`, `REAL`, `TEXT`)
- add a `PRIMARY KEY` to every table and `REFERENCES` for every foreign key
- use `NOT NULL`, `UNIQUE`, `DEFAULT` and `CHECK` where they make sense

Run them. Then compare yours with [`schema.sql`](schema.sql). What did you do differently, and why? From Task 3 onwards, use `schema.sql` and `seed.sql`, so everyone's answers match.

## Task 3: Create, read, update, delete (20 minutes)

Answer questions 1–6 in [`queries.sql`](queries.sql). Always write the `WHERE` before you run an `UPDATE` or `DELETE`.

## Task 4: Rebuild the dashboard in SQL (25 minutes)

Answer questions 1–6 in the Task 4 part of [`queries.sql`](queries.sql), then the stretch questions if you have time. You'll need `JOIN`, `GROUP BY`, `COUNT`, `SUM`, `ROUND` and `CASE`.

The status rules are the same as your dashboard's: on a break → "On a break"; 95 and over → "On track"; 90 to under 95 → "At risk"; under 90 → "Needs support".

## Task 5: Relational or document? And what's personal data? (10 minutes, discussion)

1. Look at [`learner-document.json`](learner-document.json). It's one learner stored as a document, with their cohort and attendance inside it. What's easier with this design? What's harder? (Think: renaming a cohort, or working out a cohort's average.)
2. Which design would you choose for the Course Register, and why?
3. Which columns in the database are personal data under UK GDPR? If we added a column for learners' support needs (for example, a health condition), what would change?

---

## Take-home task (about 6 hours)

1. **Finish and extend:** finish the stretch questions, then write at least three questions of your own that a coach might ask, and the SQL that answers them. Commit `queries.sql` to your fork.
2. **Portfolio:** write about the databases behind the applications you work on. What type are they (relational, document, key-value…) and why were they chosen? How does your application get data in and out (SQL, an ORM, an API)? How is personal data protected?

**Submit:** add the link to your fork and your portfolio entry to **Learner Feedback** on your dashboard.

In **Creating and Consuming APIs** you'll put an API in front of data like this, so your React dashboard could load it.
