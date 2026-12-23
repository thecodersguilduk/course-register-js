// Task 4: component tests. Render the component, then check what a user would see.
import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import StatusBadge from "../src/components/StatusBadge.jsx";

describe("StatusBadge", () => {
  test("shows the status text", () => {
    render(<StatusBadge status="At risk" />); // arrange
    const badge = screen.getByText("At risk"); // act: find it the way a user would
    expect(badge).toBeInTheDocument(); // assert
  });

  test.todo('gets the right class: "Needs support" → status-needs-support (toHaveClass)');
});
