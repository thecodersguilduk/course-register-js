// ============================================================
// Course Register – Part 7: Asynchronous JavaScript (self-study)
// ============================================================
// So far your register data has lived inside your code. Real apps fetch it from
// somewhere else, and that takes time. In this part you'll learn how JavaScript
// waits for things without freezing the page: the event loop, promises,
// async/await and fetch.
//
// HOW TO RUN IT
// fetch won't load files if you just double-click index.html. You need a local server:
//   - VS Code: install the Live Server extension, then right-click index.html → "Open with Live Server"
//   - or, from the root of the repo, run:  npx serve .  then open /part-7-async-js/
// CodePen: copy the HTML, CSS and JS into a pen and use the CodePen DATA_URL below.
//
// All learners in the data are fictional.


// ------------------------------------------------------------
// Where the data lives
// ------------------------------------------------------------
// Local server (from the repo root):
const DATA_URL = "../data";
// CodePen – comment out the line above and use this one instead:
// const DATA_URL = "https://raw.githubusercontent.com/thecodersguilduk/course-register-js/main/data";


// ------------------------------------------------------------
// Helpers – you don't need to change these
// ------------------------------------------------------------
// wait(ms) returns a promise that resolves after ms milliseconds.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// fakeRequest pretends to be a slow server. After ms milliseconds it either
// resolves with value or rejects with an error (if shouldFail is true).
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


// ------------------------------------------------------------
// 1. The event loop – predict, then run
// ------------------------------------------------------------
// BEFORE you uncomment this, write down the order you think the five lines will log in.
// Then run it. Were you right? Write a comment explaining why it comes out in that order.
// Keywords to look up: call stack, task queue (macrotasks), microtasks.

// console.log("A: register opens");
// setTimeout(() => console.log("B: timer finished"), 0);
// Promise.resolve().then(() => console.log("C: promise resolved"));
// console.log("D: register closes");
// setTimeout(() => console.log("E: second timer"), 0);

// My prediction:
// Why it happened:


// ------------------------------------------------------------
// 2. Promises with .then, .catch and .finally
// ------------------------------------------------------------
// a) Call fakeRequest("Otter register", 1000). Use .then to log the value it gives you.
// b) Call it again with shouldFail set to true. Use .catch to log the error's message.
// c) Add .finally to both to log "Request finished", whatever happened.
// d) Chain two requests: when "Otter register" arrives, request "Badger register",
//    and log both. (Return the second promise from inside the first .then.)



// ------------------------------------------------------------
// 3. async / await
// ------------------------------------------------------------
// Rewrite task 2 as an async function called loadTwoRegisters.
// Use await instead of .then, and try / catch / finally instead of .catch / .finally.
// Call it twice: once where everything works, once where the second request fails.



// ------------------------------------------------------------
// 4. fetch – real data
// ------------------------------------------------------------
// Write an async function loadJSON(url) that:
//   - fetches the url
//   - throws an Error if response.ok is false, e.g. "Couldn't load learners.json (404)"
//     (fetch only rejects on network failures – a 404 still "succeeds"!)
//   - returns the parsed JSON: return response.json()
// Test it: log how many learners are in `${DATA_URL}/learners.json` (15),
// then try a file that doesn't exist and check you get your error message.



// ------------------------------------------------------------
// 5. Show it on the page: loading, success and error
// ------------------------------------------------------------
// Write an async function showLearners() that:
//   1. sets the #status text to "Loading the register…"
//   2. waits 1 second (await wait(1000)) so you can actually SEE the loading state
//   3. loads learners.json with your loadJSON
//   4. adds an <li> to #learners for each learner, e.g. "Asha Patel – Otter – 100%"
//      (bring your calculateAttendance from Part 6, and use textContent, not innerHTML)
//   5. sets #status to "Loaded 15 learners"
// If anything goes wrong: put a friendly message in #status, add the "error" class to it,
// and show the #retry button (retry.hidden = false). Clicking Try again runs showLearners again.
// Test the error path by changing the file name to one that doesn't exist.
// Every React data component you build will follow this same pattern: loading → data or error.



// ------------------------------------------------------------
// 6. Promise.all – load two things at once
// ------------------------------------------------------------
// Load learners.json AND cohorts.json at the same time with Promise.all.
// For each cohort, add a card to #cohorts:
//   <article class="cohort">
//     <h3>Otter</h3>
//     <p>Coach: Sam Rivers</p>
//     <p>5 learners</p>
//     <p>Next session: 14 May 2027</p>
//   </article>
// Format the date with toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }).
// Then use console.time / console.timeEnd to compare loading the two files one after the
// other with await, against Promise.all. Add a comment on what you found.



// ------------------------------------------------------------
// Stretch
// ------------------------------------------------------------
// a) Open DevTools → Network and set throttling to "Slow 3G". Reload. Does your loading
//    message show? Does the page stay usable while it waits?
// b) Use an AbortController to give up if the data takes longer than 3 seconds, and show
//    a "The server is taking too long" message.
// c) Swap one of the files for a real public API that needs no key, and show something
//    from it on the page.
