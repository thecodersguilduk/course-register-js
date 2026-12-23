// Course Register Dashboard – React Part 1 SOLUTION (static data)
import { learners } from "./data/learners.js";
import { withAttendance, averageAttendance, cohortSummary } from "./utils/register.js";
import Header from "./components/Header.jsx";
import StatCard from "./components/StatCard.jsx";
import Panel from "./components/Panel.jsx";
import CohortSummary from "./components/CohortSummary.jsx";
import LearnerTable from "./components/LearnerTable.jsx";

export default function App() {
  const register = withAttendance(learners);
  const needsSupport = register.filter((l) => l.status === "Needs support").length;
  const onBreak = register.filter((l) => l.onBreak).length;

  return (
    <main className="dashboard">
      <Header title="Course Register Dashboard">
        <p>Attendance across all cohorts. Learners on a break aren’t counted in the averages.</p>
      </Header>

      <section className="stats" aria-label="Key numbers">
        <StatCard label="Learners" value={register.length} hint={`${register.length - onBreak} active`} />
        <StatCard label="Average attendance" value={`${averageAttendance(learners)}%`} hint="Target: 95%" />
        <StatCard label="Need support" value={needsSupport} hint="Under 90% attendance" />
        <StatCard label="On a break" value={onBreak} />
      </section>

      <div className="panels">
        <Panel title="Cohorts">
          <CohortSummary summary={cohortSummary(learners)} />
        </Panel>
        <Panel title="Who needs support?">
          <ul className="cohort-list">
            {register
              .filter((l) => l.status === "Needs support")
              .map((l) => (
                <li key={l.id}>
                  <span>{l.name}</span>
                  <span>{l.attendance}%</span>
                </li>
              ))}
          </ul>
        </Panel>
      </div>

      <LearnerTable learners={register} />
    </main>
  );
}
