# Instructions for AI coding agents

This file tells AI coding tools (Copilot, Claude Code, Codex, Cursor and others) how to work in this folder.
Many tools read an AGENTS.md automatically. Humans can read it too.

## Commands

- Install: `npm install`
- Test: `npm test` (Node's built-in test runner, no extra packages)
- Lint: `npm run lint` (oxlint)
- Format: `npm run format` (Prettier)

Run lint, format and tests before you say a change is finished.

## Rules

- The status rules are fixed: on a break → "On a break"; 95 and over → "On track"; 90 to under 95 → "At risk"; under 90 → "Needs support".
- Functions must not change the arrays or objects passed to them. Return new ones.
- Don't add npm packages. Use what's built into Node.
- All learner data is fictional. Never add real people's names or details.
- Write or update a test for every change.
