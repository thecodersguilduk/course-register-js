# Part 9: model answers (trainer notes)

These are **example** answers, not the only right ones. Good learner answers will differ, especially personas and stories. Judge them on whether they're specific, testable and consistent with each other.

## Task 1: Personas

**Sam Rivers, skills coach (Otter cohort)**
- About: coaches about 30 apprentices across three cohorts; spends most days in 1:1s and reviews.
- Goals: spot who's falling behind early; walk into a review with the facts ready; spend less time on admin.
- Pain points: attendance lives in three places; finds out someone's struggling too late; reports take an afternoon each month.
- Uses the dashboard: first thing every morning, and just before each 1:1.
- Comfort with technology: confident, but has no time to learn complicated tools.

**Jo Harper, line manager of an apprentice**
- About: team lead in a small software company; manages one apprentice alongside four developers.
- Goals: know the apprentice is on track without chasing; have something to bring to progress reviews.
- Pain points: hears about problems only at the quarterly review; doesn't want another login.
- Uses the dashboard: monthly, before progress reviews.
- Comfort with technology: high.

## Task 2: Use cases and user stories

**Use cases**
- Coach: view a cohort's attendance; filter learners by status; mark attendance for a session; add a learner; see who needs support.
- Line manager: view their apprentice's attendance.
- Delivery manager: export a monthly attendance report.

**User stories**
1. As a coach, I want to filter my learners by status, so that I can see who needs support first.
2. As a coach, I want to mark attendance during a session, so that the register is always up to date.
3. As a coach, I want to see each cohort's average attendance, so that I can compare how my cohorts are doing.
4. As a coach, I want to add a new learner to a cohort, so that they appear on the register from their first session.
5. As a line manager, I want to see my apprentice's attendance, so that I can raise problems before the progress review.

**Acceptance criteria (story 1)**
- Given I'm viewing the Otter cohort
- When I choose "Needs support"
- Then I only see learners with attendance under 90%
- And I can see how many learners that is

**Acceptance criteria (story 2)**
- Given today's session for the Otter cohort is open
- When I mark Ben Okafor present
- Then his sessions attended goes up by one
- And I can't mark him present twice for the same session

## Task 3: Object map

| Object | Core content | Metadata | Nested objects |
|---|---|---|---|
| Coach | name, email | number of cohorts | Cohorts |
| Cohort | name, start date | coach, next session, average attendance | Learners, Sessions |
| Learner | name | cohort, status, attendance %, on a break | Attendance records |
| Session | title, date | cohort | Attendance records |
| Attendance | present / absent | date | (Learner, Session) |

Not objects: the dashboard, the report, the learner table and the status badge are views of these objects. Status and attendance % are worked out from attendance records, not stored.

## Task 4: ERD

```mermaid
erDiagram
  COACH ||--o{ COHORT : coaches
  COHORT ||--o{ LEARNER : contains
  COHORT ||--o{ SESSION : runs
  LEARNER ||--o{ ATTENDANCE : has
  SESSION ||--o{ ATTENDANCE : records
  COACH {
    int id PK
    string name
    string email
  }
  COHORT {
    int id PK
    string name
    date start_date
    int coach_id FK
  }
  LEARNER {
    int id PK
    string name
    int cohort_id FK
    boolean on_break
  }
  SESSION {
    int id PK
    int cohort_id FK
    date session_date
    string title
  }
  ATTENDANCE {
    int id PK
    int learner_id FK
    int session_id FK
    boolean present
  }
```

Points to draw out:
- `learners.json` stores totals (`sessionsRun`, `sessionsAttended`). The database stores one attendance row per learner per session, and the totals are counted from it. That avoids the totals drifting out of step with reality.
- Learners and sessions are many-to-many, so `ATTENDANCE` is the joining table.
- In the JSON, a learner's cohort is a name (`"Otter"`); in the database it's a foreign key (`cohort_id`), so renaming a cohort only changes one row.

## Task 5: getStatus

```mermaid
flowchart TD
  A([Start: percentage]) --> B{Is it null?}
  B -- Yes --> U[Return Unknown]
  B -- No --> C{95 or over?}
  C -- Yes --> T[Return On track]
  C -- No --> D{90 or over?}
  D -- Yes --> R[Return At risk]
  D -- No --> N[Return Needs support]
  U --> Z([End])
  T --> Z
  R --> Z
  N --> Z
```

| Test | Input | Expected output |
|---|---|---|
| Well above the top band | 100 | On track |
| Top boundary | 95 | On track |
| Just under the top boundary | 94.9 | At risk |
| Lower boundary | 90 | At risk |
| Just under the lower boundary | 89.9 | Needs support |
| Well below | 50 | Needs support |
| No data | null | Unknown |

Good extras: 0, and what should happen with a value over 100 or a negative number (the plan should say, even if the answer is "not possible, `calculateAttendance` already returns null").
