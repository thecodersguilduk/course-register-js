export default function CohortSummary({ summary }) {
  return (
    <ul className="cohort-list">
      {summary.map(({ cohort, learners, average }) => (
        <li key={cohort}>
          <span>
            <strong>{cohort}</strong> · {learners} learners
          </span>
          <span>{average === null ? "No attendance yet" : `${average}% average`}</span>
        </li>
      ))}
    </ul>
  );
}
