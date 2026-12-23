// npm run check: tests your API's learner routes (Tasks 5 and 6).
// Start your API first (npm run dev), then run this in a second terminal.
// It adds a test learner and deletes it again at the end.
const BASE = process.env.API_URL || "http://localhost:3000";
let passed = 0;
let failed = 0;

function check(label, condition, detail = "") {
  if (condition) {
    passed++;
    console.log(`  ✓ ${label}`);
  } else {
    failed++;
    console.log(`  ✗ ${label}${detail ? `  (${detail})` : ""}`);
  }
}

async function call(method, path, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = typeof body === "string" ? body : JSON.stringify(body);
  }
  const res = await fetch(BASE + path, options);
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    // not JSON – leave json as null
  }
  return { status: res.status, json, text };
}

async function main() {
  try {
    await fetch(`${BASE}/health`);
  } catch {
    console.log(`Can't reach ${BASE}. Start your API with npm run dev, then try again.`);
    process.exit(1);
  }

  console.log("\nGET /api/learners");
  let r = await call("GET", "/api/learners");
  check("returns 200", r.status === 200, `got ${r.status}`);
  check("returns an array of learners", Array.isArray(r.json) && r.json.length > 0);

  console.log("\nGET /api/learners/:id");
  r = await call("GET", "/api/learners/13");
  check("GET /api/learners/13 returns 200", r.status === 200, `got ${r.status}`);
  check("…and it's Maya Singh in Hare", r.json?.name === "Maya Singh" && r.json?.cohort === "Hare");
  check("…with onBreak as true/false, not 1/0", r.json?.onBreak === false);
  r = await call("GET", "/api/learners/9999");
  check("GET /api/learners/9999 returns 404", r.status === 404, `got ${r.status}`);
  check("…with an error message in JSON", typeof r.json?.error === "string");

  console.log("\nPOST /api/learners");
  r = await call("POST", "/api/learners", { name: "Test Learner", cohort: "Badger" });
  check("valid learner returns 201", r.status === 201, `got ${r.status}`);
  const created = r.json;
  check("…and the new learner, with an id", Number.isInteger(created?.id));
  check("…in Badger, not on a break, with 0 sessions attended",
    created?.cohort === "Badger" && created?.onBreak === false && created?.sessionsAttended === 0);
  r = await call("POST", "/api/learners", { cohort: "Badger" });
  check("missing name returns 400", r.status === 400, `got ${r.status}`);
  r = await call("POST", "/api/learners", { name: "   ", cohort: "Badger" });
  check("blank name returns 400", r.status === 400, `got ${r.status}`);
  r = await call("POST", "/api/learners", { name: "Test Learner", cohort: "Penguin" });
  check("unknown cohort returns 400", r.status === 400, `got ${r.status}`);
  r = await call("POST", "/api/learners", "{ not json");
  check("invalid JSON returns 400", r.status === 400, `got ${r.status}`);

  if (Number.isInteger(created?.id)) {
    const path = `/api/learners/${created.id}`;

    console.log("\nPATCH /api/learners/:id");
    r = await call("PATCH", path, { onBreak: true });
    check("PATCH onBreak returns 200", r.status === 200, `got ${r.status}`);
    check("…and only onBreak changed", r.json?.onBreak === true && r.json?.name === "Test Learner");
    r = await call("PATCH", path, { cohort: "Penguin" });
    check("unknown cohort returns 400", r.status === 400, `got ${r.status}`);
    r = await call("PATCH", "/api/learners/9999", { onBreak: true });
    check("PATCH /api/learners/9999 returns 404", r.status === 404, `got ${r.status}`);

    console.log("\nDELETE /api/learners/:id");
    r = await call("DELETE", path);
    check("DELETE returns 204", r.status === 204, `got ${r.status}`);
    check("…with no body", r.text === "");
    r = await call("GET", path);
    check("the learner has gone (GET returns 404)", r.status === 404, `got ${r.status}`);
    r = await call("DELETE", path);
    check("deleting it again returns 404", r.status === 404, `got ${r.status}`);
  } else {
    console.log("\n(Skipping PATCH and DELETE: POST didn't return a learner with an id.)");
  }

  console.log(`\n${passed} passed, ${failed} failed`);
  if (failed > 0) {
    console.log("If a test learner was left behind, run npm run reset-db to start again.");
    process.exitCode = 1;
  }
}

main();
