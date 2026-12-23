import { useState } from "react";

const SESSIONS_RUN = { Otter: 20, Badger: 16, Hare: 12 };
const EMPTY_FORM = { name: "", cohort: "Otter", sessionsAttended: "" };

export default function AddLearnerForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  // One change handler for every field: the input's name matches the key in form
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const sessionsRun = SESSIONS_RUN[form.cohort];
    const sessionsAttended = Number(form.sessionsAttended);

    if (!name) return setError("Please enter a name.");
    if (!Number.isInteger(sessionsAttended) || sessionsAttended < 0 || sessionsAttended > sessionsRun) {
      return setError(`Sessions attended must be a whole number from 0 to ${sessionsRun}.`);
    }

    onAdd({ name, cohort: form.cohort, sessionsRun, sessionsAttended, onBreak: false });
    setForm(EMPTY_FORM);
    setError("");
  };

  return (
    <form className="add-learner" onSubmit={handleSubmit} noValidate>
      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} autoComplete="off" />
      </label>
      <label>
        Cohort
        <select name="cohort" value={form.cohort} onChange={handleChange}>
          {Object.keys(SESSIONS_RUN).map((cohort) => (
            <option key={cohort}>{cohort}</option>
          ))}
        </select>
      </label>
      <label>
        Sessions attended (of {SESSIONS_RUN[form.cohort]})
        <input
          name="sessionsAttended"
          type="number"
          min="0"
          max={SESSIONS_RUN[form.cohort]}
          value={form.sessionsAttended}
          onChange={handleChange}
        />
      </label>
      <button type="submit">Add learner</button>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
