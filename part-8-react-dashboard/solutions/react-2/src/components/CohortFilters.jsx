const COHORTS = ["All", "Otter", "Badger", "Hare"];

export default function CohortFilters({ selected, onSelect }) {
  return (
    <div className="filters" role="group" aria-label="Filter by cohort">
      {COHORTS.map((cohort) => (
        <button
          key={cohort}
          type="button"
          className="filter"
          aria-pressed={selected === cohort}
          onClick={() => onSelect(cohort)}
        >
          {cohort}
        </button>
      ))}
    </div>
  );
}
