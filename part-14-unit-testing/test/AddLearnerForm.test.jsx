// Task 4: test the Add learner form the way a user would use it.
import { describe, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AddLearnerForm from "../src/components/AddLearnerForm.jsx";

describe("AddLearnerForm", () => {
  test("has a name field and an Add learner button", () => {
    render(<AddLearnerForm onAdd={vi.fn()} />);
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /add learner/i })).toBeInTheDocument();
  });

  // TODO Task 4: const user = userEvent.setup(); then await user.type(...) and await user.click(...). Don't forget await!
  test.todo('submitting with no name shows "Please enter a name." (getByRole("alert")) and does not call onAdd');
  test.todo("25 sessions in the Otter cohort (only 20 have run) shows an error");
  test.todo("a valid learner calls onAdd with { name, cohort, sessionsRun, sessionsAttended, onBreak: false }");
  test.todo("stretch: the error has gone after a valid submit (queryByRole returns null instead of throwing)");
  void userEvent; // delete this line once you use userEvent
});
