import StatusBadge from "./StatusBadge.jsx";

export default function LearnerRow({ learner, onMarkPresent }) {
  const { id, name, cohort, sessionsRun, sessionsAttended, attendance, status, onBreak } = learner;
  return (
    <tr>
      <td>{name}</td>
      <td>{cohort}</td>
      <td>
        {sessionsAttended} of {sessionsRun}
      </td>
      <td>{onBreak ? "–" : `${attendance}%`}</td>
      <td>
        <StatusBadge status={status} />
      </td>
      <td>
        {!onBreak && (
          <button type="button" onClick={() => onMarkPresent(id)} aria-label={`Mark ${name} present`}>
            Mark present
          </button>
        )}
      </td>
    </tr>
  );
}
