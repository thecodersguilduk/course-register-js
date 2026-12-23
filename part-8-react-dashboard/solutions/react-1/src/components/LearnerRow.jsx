import StatusBadge from "./StatusBadge.jsx";

export default function LearnerRow({ learner }) {
  const { name, cohort, sessionsRun, sessionsAttended, attendance, status, onBreak } = learner;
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
    </tr>
  );
}
