import LearnerRow from "./LearnerRow.jsx";

export default function LearnerTable({ learners }) {
  return (
    <table className="register">
      <caption>Attendance for all learners (fictional data)</caption>
      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col">Cohort</th>
          <th scope="col">Sessions attended</th>
          <th scope="col">Attendance</th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        {learners.length === 0 ? (
          <tr>
            <td colSpan={5}>No learners match your filters</td>
          </tr>
        ) : (
          learners.map((learner) => <LearnerRow key={learner.id} learner={learner} />)
        )}
      </tbody>
    </table>
  );
}
