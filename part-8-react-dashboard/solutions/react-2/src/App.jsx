// Course Register Dashboard – React Part 2 SOLUTION (state, events, forms, fetching data)
import { useEffect, useState } from "react";
import {
  withAttendance,
  averageAttendance,
  cohortSummary,
  byCohort,
  searchByName,
  markPresent,
  addLearner,
} from "./utils/register.js";
import Header from "./components/Header.jsx";
import StatCard from "./components/StatCard.jsx";
import Panel from "./components/Panel.jsx";
import CohortSummary from "./components/CohortSummary.jsx";
import CohortFilters from "./components/CohortFilters.jsx";
import SearchBox from "./components/SearchBox.jsx";
import AddLearnerForm from "./components/AddLearnerForm.jsx";
import LearnerTable from "./components/LearnerTable.jsx";

async function loadJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Couldn't load ${url} (${response.status})`);
  return response.json();
}

export default function App() {
  // State: the data, plus what the user has chosen
  const [learners, setLearners] = useState([]);
  const [cohorts, setCohorts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCohort, setSelectedCohort] = useState("All");
  const [searchText, setSearchText] = useState("");

  // Effect 1: load the data once, when the dashboard first appears (empty dependency array)
  useEffect(() => {
    let ignore = false; // stops a late response updating state after the component has gone
    async function loadData() {
      try {
        const [learnerData, cohortData] = await Promise.all([loadJSON("/learners.json"), loadJSON("/cohorts.json")]);
        if (!ignore) {
          setLearners(learnerData);
          setCohorts(cohortData);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }
    loadData();
    return () => {
      ignore = true;
    };
  }, []);

  // Derived data: worked out from state on every render, never stored in state itself
  const register = withAttendance(learners);
  const visible = searchByName(byCohort(register, selectedCohort), searchText);
  const needsSupport = register.filter((l) => l.status === "Needs support").length;
  const onBreak = register.filter((l) => l.onBreak).length;

  // Effect 2: keep the browser tab title in sync – runs whenever needsSupport changes
  useEffect(() => {
    document.title = needsSupport ? `(${needsSupport}) Course Register Dashboard` : "Course Register Dashboard";
  }, [needsSupport]);

  // Event handlers: always update state with a NEW array (functional updates)
  const handleMarkPresent = (id) => setLearners((current) => markPresent(current, id));
  const handleAdd = (newLearner) => setLearners((current) => addLearner(current, newLearner));

  if (isLoading) return <p className="dashboard message">Loading the register…</p>;
  if (error) {
    return (
      <div className="dashboard">
        <p className="message error" role="alert">
          Sorry, we couldn’t load the register. {error}
        </p>
      </div>
    );
  }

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
          <CohortSummary summary={cohortSummary(learners)} cohorts={cohorts} />
        </Panel>
        <Panel title="Add a learner">
          <AddLearnerForm onAdd={handleAdd} />
        </Panel>
      </div>

      <div className="controls">
        <CohortFilters selected={selectedCohort} onSelect={setSelectedCohort} />
        <SearchBox value={searchText} onChange={setSearchText} />
      </div>

      <LearnerTable learners={visible} onMarkPresent={handleMarkPresent} />
    </main>
  );
}
