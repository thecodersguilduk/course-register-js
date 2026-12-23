// ============================================================
// Course Register – Part 7: Asynchronous JavaScript – SOLUTION
// ============================================================
// One possible answer. There are other good ways to do it.
// Run it from a local server at the repo root (npx serve .), then open /part-7-async-js/.
// All learners in the data are fictional.

const DATA_URL = "../data";
// const DATA_URL = "https://raw.githubusercontent.com/thecodersguilduk/course-register-js/main/data";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function fakeRequest(value, ms = 1000, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error(`The request for "${value}" failed`));
      } else {
        resolve(value);
      }
    }, ms);
  });
}


// 1. The event loop
console.log("A: register opens");
setTimeout(() => console.log("B: timer finished"), 0);
Promise.resolve().then(() => console.log("C: promise resolved"));
console.log("D: register closes");
setTimeout(() => console.log("E: second timer"), 0);
// Order: A, D, C, B, E.
// A and D are ordinary code, so they run straight away on the call stack.
// The promise's .then goes in the MICROTASK queue, which empties as soon as the stack is clear.
// The timers go in the TASK queue, which only runs after the microtasks, in the order they were added.
// setTimeout(..., 0) means "as soon as possible after everything else", not "now".


// 2. Promises
fakeRequest("Otter register", 500)
  .then((value) => console.log(`2a: got ${value}`))
  .finally(() => console.log("2a: Request finished"));

fakeRequest("Badger register", 500, true)
  .catch((error) => console.log(`2b: ${error.message}`))
  .finally(() => console.log("2b: Request finished"));

fakeRequest("Otter register", 500)
  .then((first) => {
    console.log(`2d: got ${first}`);
    return fakeRequest("Badger register", 500);
  })
  .then((second) => console.log(`2d: then got ${second}`))
  .catch((error) => console.log(`2d: ${error.message}`));


// 3. async / await
async function loadTwoRegisters(secondShouldFail = false) {
  try {
    const first = await fakeRequest("Otter register", 500);
    const second = await fakeRequest("Badger register", 500, secondShouldFail);
    console.log(`3: got ${first} and ${second}`);
  } catch (error) {
    console.log(`3: ${error.message}`);
  } finally {
    console.log("3: Request finished");
  }
}
loadTwoRegisters();
loadTwoRegisters(true);


// 4. fetch
async function loadJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    const fileName = url.split("/").pop();
    throw new Error(`Couldn't load ${fileName} (${response.status})`);
  }
  return response.json();
}

(async () => {
  const learners = await loadJSON(`${DATA_URL}/learners.json`);
  console.log(`4: loaded ${learners.length} learners`);
  try {
    await loadJSON(`${DATA_URL}/no-such-file.json`);
  } catch (error) {
    console.log(`4: ${error.message}`);
  }
})();


// 5. Loading, success and error on the page
const statusEl = document.querySelector("#status");
const retryButton = document.querySelector("#retry");
const learnerList = document.querySelector("#learners");
const cohortGrid = document.querySelector("#cohorts");

const calculateAttendance = (sessionsRun, sessionsAttended) =>
  sessionsRun > 0 ? Math.round((sessionsAttended / sessionsRun) * 1000) / 10 : null;

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.classList.toggle("error", isError);
  retryButton.hidden = !isError;
}

async function showLearners(fileName = "learners.json") {
  setStatus("Loading the register…");
  learnerList.replaceChildren();
  try {
    await wait(1000);
    const learners = await loadJSON(`${DATA_URL}/${fileName}`);
    for (const learner of learners) {
      const item = document.createElement("li");
      const attendance = calculateAttendance(learner.sessionsRun, learner.sessionsAttended);
      item.textContent = `${learner.name} – ${learner.cohort} – ${attendance}%`;
      learnerList.append(item);
    }
    setStatus(`Loaded ${learners.length} learners`);
  } catch (error) {
    console.error(error);
    setStatus("Sorry, we couldn't load the register. Check your connection and try again.", true);
  }
}

retryButton.addEventListener("click", () => showLearners());


// 6. Promise.all
const formatDate = (isoDate) =>
  new Date(isoDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

function cohortCard(cohort, learners) {
  const card = document.createElement("article");
  card.className = "cohort";
  const count = learners.filter((l) => l.cohort === cohort.name).length;
  const lines = [`Coach: ${cohort.coach}`, `${count} learners`, `Next session: ${formatDate(cohort.nextSession)}`];
  const heading = document.createElement("h3");
  heading.textContent = cohort.name;
  card.append(heading);
  for (const line of lines) {
    const p = document.createElement("p");
    p.textContent = line;
    card.append(p);
  }
  return card;
}

async function showCohorts() {
  console.time("one after the other");
  await loadJSON(`${DATA_URL}/learners.json`);
  await loadJSON(`${DATA_URL}/cohorts.json`);
  console.timeEnd("one after the other");

  console.time("Promise.all");
  const [learners, cohorts] = await Promise.all([
    loadJSON(`${DATA_URL}/learners.json`),
    loadJSON(`${DATA_URL}/cohorts.json`),
  ]);
  console.timeEnd("Promise.all");
  // On a fast local server the difference is tiny. With throttling on (Slow 3G),
  // Promise.all takes about as long as the slowest file, not the two added together.

  cohortGrid.replaceChildren(...cohorts.map((cohort) => cohortCard(cohort, learners)));
}

showLearners();
showCohorts();
