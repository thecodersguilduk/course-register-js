// Task 4 model answer
import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import StatusBadge from "../src/components/StatusBadge.jsx";

describe("StatusBadge", () => {
  test("shows the status text", () => {
    render(<StatusBadge status="At risk" />);
    expect(screen.getByText("At risk")).toBeInTheDocument();
  });

  test.each([
    ["On track", "status-on-track"],
    ["At risk", "status-at-risk"],
    ["Needs support", "status-needs-support"],
    ["On a break", "status-on-a-break"],
  ])("gives %s the class %s", (status, className) => {
    render(<StatusBadge status={status} />);
    expect(screen.getByText(status)).toHaveClass("status-badge", className);
  });
});
