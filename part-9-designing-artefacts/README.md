# Part 9: Designing the Course Register (analysis artefacts)

For the session **Designing and Using Artefacts** (slide deck 17).

You've spent the JavaScript and React sessions building the Course Register. In this session you design it properly, the way you would before writing any code. Each task produces one **analysis artefact**, and by the end you'll have a small **design pack**:

| Task | Artefact | Answers the question |
|---|---|---|
| 1 | Personas | Who is it for? |
| 2 | Use case diagram, user stories and acceptance criteria | What do they need to do? |
| 3 | Object map | What things does the system deal with? |
| 4 | Entity Relationship Diagram (ERD) | How is the data stored? |
| 5 | Logic flow diagram and unit test plan | How does it behave, and how do we know it works? |

Your ERD goes straight into the next session, **Database Fundamentals**, where you'll build the database it describes.

## Getting started

1. Make a copy of [`design-pack-template.md`](design-pack-template.md) in your fork, or in a Google Doc, Miro or draw.io if you'd rather draw by hand.
2. Fill in one section per task.
3. Diagrams can be photos of paper sketches, draw.io exports or [Mermaid](https://mermaid.js.org/) code. GitHub draws Mermaid in any Markdown file, and [mermaid.live](https://mermaid.live) previews it as you type.

The data you've been using is in [`../data`](../data). All the learners and coaches are fictional, so keep anything you add fictional too.

---

## Task 1: Personas (group task, 15 minutes)

Create **two personas** for the dashboard:

- a **skills coach** (the main user)
- one other: a **learner**, their **line manager** or a **delivery manager**

For each, write a name, role, goals, pain points, how they'd use the dashboard, and how comfortable they are with technology. Base them on people you've actually worked with, so they feel real, but don't use real names.

## Task 2: Use cases and user stories (pairs, 20 minutes)

1. Sketch a **use case diagram**: the actors (your personas, plus any other systems) outside a box for the system, and their goals as ovals inside it.
2. Write **five user stories** for your coach persona: *As a… I want… so that…*
3. Add **acceptance criteria** to two of them, using *Given / When / Then*.
4. Check every story against **INVEST**: Independent, Negotiable, Valuable, Estimable, Small, Testable.

## Task 3: Object map (individual, 15 minutes)

1. Pull the **nouns** out of your user stories. Which are real objects (Learner, Cohort, Coach, Session…), and which are just views or lists of them (a report, a table, a dashboard)?
2. For each object, list its **core content** and its **metadata** (things you'd sort or filter by).
3. **Nest** objects inside each other to show how they relate, e.g. a cohort shows its learners.

Sticky notes on a whiteboard, Miro or a simple table all work.

## Task 4: ERD (pairs, 20 minutes)

Turn your object map into an **Entity Relationship Diagram**:

- Each object becomes an **entity** (a table), and its content becomes **attributes** (columns).
- Give every entity a **primary key** (`id`).
- Show each relationship with **crow's foot** notation, and add **foreign keys** where one entity points at another.
- Include **coaches, cohorts, learners, sessions and attendance**.

Look at `learners.json`: each learner stores `sessionsRun` and `sessionsAttended` as totals. A database would usually store each attendance record and work the totals out. What does that change in your design?

Draw it in draw.io or write it in Mermaid. Here's the shape of Mermaid's ERD syntax, using a different example:

```mermaid
erDiagram
  CUSTOMER ||--o{ ORDER : places
  PRODUCT ||--o{ ORDER : "appears in"
  CUSTOMER {
    int id PK
    string first_name
    string last_name
  }
  ORDER {
    int id PK
    int customer_id FK
    int product_id FK
    int quantity
  }
```

## Task 5: Logic flow and unit test plan (individual, 15 minutes)

You wrote `getStatus` in [Part 2](../part-2-functions). It returns:

- `"On track"` for 95 and over
- `"At risk"` for 90 to under 95
- `"Needs support"` for under 90
- `"Unknown"` for `null`

1. Draw a **logic flow diagram** (flowchart) for `getStatus`: start and end, decisions as diamonds, steps as rectangles.
2. Write a **unit test plan** for it as a table: test, input, expected output.
3. Include the **boundaries**: 95, 94.9, 90, 89.9, and `null`.
4. Bonus: run your plan against your Part 2 code. Did every test pass?

---

## Take-home task (about 6 hours)

Pick a project at work and produce analysis artefacts that show your planning. They **must** include use cases and user stories. Add others that fit, such as data flow or logic flow diagrams, an ERD, an object map or an impact map. Use your Course Register design pack as a model.

Upload them to your portfolio and write about them: why you chose each artefact, who you shared it with, and what changed because of it.

**Submit:** add the link to **Learner Feedback** on your dashboard.

Remember: anything from work may be confidential. Check what you're allowed to share, and redact names and sensitive details (and say what you redacted).
