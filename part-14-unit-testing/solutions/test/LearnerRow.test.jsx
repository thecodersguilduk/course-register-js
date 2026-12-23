// Task 4 extra: LearnerRow
import { describe, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LearnerRow from "../src/components/LearnerRow.jsx";

const liam = { id: 12, name: "Liam Evans", cohort: "Hare", sessionsRun: 12, sessionsAttended: 11, attendance: 91.7, status: "At risk", onBreak: false };

function renderRow(learner, onMarkPresent = vi.fn()) {
  render(
    <table>
      <tbody>
        <LearnerRow learner={learner} onMarkPresent={onMarkPresent} />
      </tbody>
    </table>,
  );
  return onMarkPresent;
}

describe("LearnerRow", () => {
  test("clicking Mark present calls onMarkPresent with the learner's id", async () => {
    const onMarkPresent = renderRow(liam);
    await userEvent.setup().click(screen.getByRole("button", { name: "Mark Liam Evans present" }));
    expect(onMarkPresent).toHaveBeenCalledWith(12);
  });

  test("a learner on a break has no Mark present button", () => {
    renderRow({ ...liam, onBreak: true, status: "On a break" });
    expect(screen.queryByRole("button")).toBeNull();
  });
});
