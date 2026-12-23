// npm run report – writes a weekly attendance summary as Markdown.
// Reads data/learners.json, or your Part 11 API if you set API_URL, e.g.
//   API_URL=http://localhost:3000/api/learners npm run report
// In GitHub Actions it also adds the report to the run's summary page.
import { readFile, writeFile, appendFile } from "node:fs/promises";
import { withAttendance, countByStatus, STATUS } from "../src/register.js";

async function loadLearners() {
  if (process.env.API_URL) {
    const res = await fetch(process.env.API_URL);
    if (!res.ok)
      throw new Error(
        `Couldn't load ${process.env.API_URL} (HTTP ${res.status})`,
      );
    return res.json();
  }
  const file = new URL("../../../data/learners.json", import.meta.url);
  return JSON.parse(await readFile(file, "utf8"));
}

function buildReport(learners) {
  const register = withAttendance(learners);
  const counts = countByStatus(learners);
  const needsSupport = register
    .filter((l) => l.status === STATUS.NEEDS_SUPPORT)
    .sort((a, b) => a.attendance - b.attendance);

  const lines = [
    `# Course Register: weekly summary`,
    ``,
    `Generated ${new Date().toISOString().slice(0, 10)} for ${register.length} learners.`,
    ``,
    `| Status | Learners |`,
    `| --- | --- |`,
    ...Object.entries(counts).map(
      ([status, count]) => `| ${status} | ${count} |`,
    ),
    ``,
    `## Needs support`,
    ``,
    ...(needsSupport.length
      ? needsSupport.map((l) => `- ${l.name} (${l.cohort}): ${l.attendance}%`)
      : ["Nobody this week."]),
    ``,
  ];
  return lines.join("\n");
}

const report = buildReport(await loadLearners());
await writeFile(new URL("../report.md", import.meta.url), report);
if (process.env.GITHUB_STEP_SUMMARY)
  await appendFile(process.env.GITHUB_STEP_SUMMARY, report);
console.log(report);
