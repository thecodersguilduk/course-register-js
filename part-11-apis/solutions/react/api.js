// src/api.js – Part 11 SOLUTION (take-home): your dashboard talks to the API instead of the JSON files.
// Start the API first (npm run dev in part-11-apis/api), then the dashboard (npm run dev in your React app).
const API_URL = "http://localhost:3000/api";

// The reusable helper from the session: check res.ok, use the API's error message, handle 204
async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, options);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `HTTP ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}

export const getLearners = () => request("/learners");
export const getCohorts = () => request("/cohorts");

export const createLearner = (learner) =>
  request("/learners", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(learner),
  });

export const deleteLearner = (id) => request(`/learners/${id}`, { method: "DELETE" });
