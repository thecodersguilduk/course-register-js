const formatDate = (isoDate) =>
  new Date(isoDate).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

// cohorts (from cohorts.json) is optional – it adds the coach and next session
export default function CohortSummary({ summary, cohorts = [] }) {
  return (
    <ul className="cohort-list">
      {summary.map(({ cohort, learners, average }) => {
        const details = cohorts.find((c) => c.name === cohort);
        return (
          <li key={cohort}>
            <span>
              <strong>{cohort}</strong> · {learners} learners
              {details && ` · ${details.coach} · next ${formatDate(details.nextSession)}`}
            </span>
            <span>{average === null ? "No attendance yet" : `${average}%`}</span>
          </li>
        );
      })}
    </ul>
  );
}
