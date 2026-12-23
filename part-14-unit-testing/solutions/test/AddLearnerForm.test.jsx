// Task 4 model answer
import { describe, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AddLearnerForm from "../src/components/AddLearnerForm.jsx";

function setup() {
  const onAdd = vi.fn();
  const user = userEvent.setup();
  render(<AddLearnerForm onAdd={onAdd} />);
  return { onAdd, user };
}

describe("AddLearnerForm", () => {
  test("has a name field and an Add learner button", () => {
    setup();
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /add learner/i })).toBeInTheDocument();
  });

  test('submitting with no name shows "Please enter a name." and does not call onAdd', async () => {
    const { onAdd, user } = setup();
    await user.click(screen.getByRole("button", { name: /add learner/i }));
    expect(screen.getByRole("alert")).toHaveTextContent("Please enter a name.");
    expect(onAdd).not.toHaveBeenCalled();
  });

  test("25 sessions in the Otter cohort (only 20 have run) shows an error", async () => {
    const { onAdd, user } = setup();
    await user.type(screen.getByLabelText(/name/i), "Priya Shah");
    await user.type(screen.getByLabelText(/sessions attended/i), "25");
    await user.click(screen.getByRole("button", { name: /add learner/i }));
    expect(screen.getByRole("alert")).toHaveTextContent("from 0 to 20");
    expect(onAdd).not.toHaveBeenCalled();
  });

  test("a valid learner calls onAdd with the new learner", async () => {
    const { onAdd, user } = setup();
    await user.type(screen.getByLabelText(/name/i), "  Priya Shah ");
    await user.selectOptions(screen.getByLabelText(/cohort/i), "Hare");
    await user.type(screen.getByLabelText(/sessions attended/i), "11");
    await user.click(screen.getByRole("button", { name: /add learner/i }));
    expect(onAdd).toHaveBeenCalledWith({ name: "Priya Shah", cohort: "Hare", sessionsRun: 12, sessionsAttended: 11, onBreak: false });
  });

  test("the error has gone after a valid submit", async () => {
    const { user } = setup();
    await user.click(screen.getByRole("button", { name: /add learner/i }));
    expect(screen.getByRole("alert")).toBeInTheDocument();
    await user.type(screen.getByLabelText(/name/i), "Priya Shah");
    await user.type(screen.getByLabelText(/sessions attended/i), "5");
    await user.click(screen.getByRole("button", { name: /add learner/i }));
    expect(screen.queryByRole("alert")).toBeNull(); // queryBy returns null instead of throwing
  });
});
