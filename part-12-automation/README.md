# Part 12: Automating the Course Register

For the session **Automation** (slide deck 21).

You've built the Course Register as a page, a React dashboard, a database and an API. In this part you automate the work around it: checks that run themselves, tests, continuous integration, a scheduled report, and AI tools that help you write and review code.

| File | What it is |
|---|---|
| [`register-tools/src/register.js`](register-tools/src/register.js) | The dashboard's rules as plain functions. There's a lint problem and some messy formatting to find in Task 2 |
| [`register-tools/test/register.test.js`](register-tools/test/register.test.js) | Unit tests with Node's built-in test runner. You add the boundary tests in Task 3 |
| [`register-tools/scripts/weekly-report.js`](register-tools/scripts/weekly-report.js) | `npm run report`: a weekly attendance summary as Markdown |
| [`register-tools/AGENTS.md`](register-tools/AGENTS.md) | Instructions for AI coding agents working in this folder (Task 5) |
| [`ci/register-tools.yml`](ci/register-tools.yml) | A GitHub Actions workflow that lints, checks formatting and runs the tests (Task 4) |
| [`ci/weekly-report.yml`](ci/weekly-report.yml) | A scheduled workflow that runs the weekly report every Monday (take-home) |

All the data is fictional. Keep anything you add fictional too, and never paste real learners' or colleagues' details into an AI tool.

## What you need

- **Node.js**, the current LTS version ([nodejs.org](https://nodejs.org)). Check with `node -v`.
- **Your fork** of this repo on GitHub, cloned to your machine.
- For Task 5, **an AI coding assistant you're allowed to use**: GitHub Copilot, Claude, ChatGPT, Gemini or whatever your employer has approved. Check your organisation's AI policy first.

```bash
cd part-12-automation/register-tools
npm install
npm test
```

---

## Task 1: Automate it or not? (group, 10 minutes)

1. Each list three things you do at work at least once a week that feel repetitive: in code, in Git, in testing, in reports or admin.
2. For each one, estimate: how often, how long it takes, and what goes wrong when it's done by hand.
3. Pick the best candidate for automation in the group. What would it cost to build and keep running? Is it worth it?

## Task 2: Let the tools do the checking (15 minutes)

`package.json` has scripts for linting (oxlint), formatting (Prettier) and tests (Node's test runner).

1. Run `npm run lint`. Read the warning, then fix `src/register.js` so it passes.
2. Run `npm run format:check`. Which file is messy? Run `npm run format` and look at what changed with `git diff`.
3. Add a `check` script to `package.json` that runs lint, the format check and the tests, one after the other, and stops at the first failure. Hint: `&&`.
4. Run `npm run check`. It should pass.

**Stretch:** turn on "format on save" for Prettier in VS Code, so you never have to run it by hand.

## Task 3: Tests that run themselves (15 minutes)

1. Open `test/register.test.js` and run `npm test`.
2. Add the boundary tests for `getStatus` from the test plan you wrote in Designing and Using Artefacts: 95 is On track, 94.9 is At risk, 90 is At risk and 89.9 is Needs support.
3. Break `getStatus` on purpose (change `>=` to `>`) and run the tests. Do they catch it? Put it back.

**Stretch:** run `node --test --watch` so the tests re-run every time you save.

## Task 4: Continuous integration with GitHub Actions (20 minutes)

1. In your fork, create the folder `.github/workflows` at the **root** of the repo, and copy [`ci/register-tools.yml`](ci/register-tools.yml) into it.
2. Commit and push. Open the **Actions** tab on GitHub and watch the workflow run. Click into each step.
3. Make a test fail on purpose, push again, and watch it go red. Where does GitHub tell you what failed?
4. Fix it and push. Green again?

**Discuss:** what else could this workflow do before code is merged? What would you not want it to do automatically?

## Task 5: Pair programming with AI (pairs, 20 minutes)

You're adding `sessionsToReach(learner, target = 95)` to `src/register.js`: how many sessions in a row a learner must attend to reach the target attendance %.

The rules:
- Return `0` if they're already at or above the target.
- Return `null` if they're on a break, or if they can never reach it (a target of 100 after missing a session).
- Throw a `RangeError` if the target isn't more than 0 and no more than 100.
- Don't change the learner object.

Work like this:
1. **Tests first, by you.** Write at least four tests for `sessionsToReach`. Work out the answers by hand: Ben Okafor (18 of 20) needs 20 sessions to reach 95%, because 38 of 40 is 95%.
2. **Ask your AI assistant** to write the function. Give it the rules above, your tests and `AGENTS.md`. Don't paste in anything confidential.
3. **Run your tests.** Did they pass first time? Read every line it wrote: could you explain it to someone else?
4. **Push back.** Ask it for edge cases you missed, then check each one yourself. Did it get anything wrong, or invent anything?
5. Commit with a message that says AI helped, if that's your team's practice.

**Discuss:** what did the AI do well? Where did your tests catch a mistake? What would you never hand to an AI tool at work?

## Task 6: Design an automation (group, 15 minutes)

Take the best candidate from Task 1, or this one: *every Monday, coaches get an email listing learners who need support.*

1. Sketch it as **trigger → steps → output**. Where does the data come from, and where does the result go?
2. Choose the tool: a script, a CI job, a scheduled job (cron or GitHub Actions), a workflow tool (n8n, Zapier, Make, Power Automate), or an AI agent. Why that one?
3. Where would AI help, and where must a person check before anything goes out?
4. What could go wrong? Think about personal data, errors, cost, and what happens when it breaks and nobody notices.

---

## Take-home task (about 6 hours)

The full brief is in the Session Tasks tab of your dashboard.

1. **Finish and extend the pipeline.** Get `npm run check` and your CI workflow passing with your `sessionsToReach` tests. Then add at least two of:
   - the scheduled weekly report: copy [`ci/weekly-report.yml`](ci/weekly-report.yml) into `.github/workflows`, run it by hand from the Actions tab and find the report on the run's summary page
   - a Git pre-commit hook that runs `npm run check` before every commit (Husky, or a plain `.git/hooks/pre-commit` script)
   - Dependabot, so dependency updates arrive as pull requests that your CI tests
   - a second CI job that runs your Part 11 API's `npm run check` against the running API
2. **Automate something real.** Pick one repetitive task from your job and automate it (a script, a CI step, a scheduled job, a workflow tool, or an AI-assisted step). Measure how long it took by hand before, and estimate the time it saves. Note the risks and who checks the output.
3. **Portfolio:** write about the automation in your team's workflow: CI, testing, deployment, code review and any AI tools. What does each one catch or save? What are your organisation's rules for using AI with code and data?

**Submit:** add the links to your fork, your workflow runs and your portfolio entry to **Learner Feedback** on your dashboard.
