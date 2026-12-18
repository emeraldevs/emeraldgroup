import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CompanyShowcase } from "@/components/emerald/showcase";

describe("interactive company examples", () => {
  it("lets visitors switch the Health schedule and explore a sample care journey", () => {
    render(<CompanyShowcase company="health" />);

    fireEvent.click(screen.getByRole("button", { name: "Tomorrow" }));
    expect(screen.getByText("09:30")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Care journey" }));
    fireEvent.click(screen.getByRole("button", { name: /Consultation/ }));
    expect(
      screen.getByText("The professional records the visit and next steps in one workflow."),
    ).toBeInTheDocument();
  });

  it("updates the illustrative Health indicators when the period changes", () => {
    render(<CompanyShowcase company="health" />);

    fireEvent.click(screen.getByRole("button", { name: "Indicators" }));
    fireEvent.click(screen.getByRole("button", { name: "Week view" }));

    expect(screen.getByText("76")).toBeInTheDocument();
    expect(screen.getByText("Example service overview")).toBeInTheDocument();
  });

  it("lets visitors explore Systems architecture and simulated automation", () => {
    render(<CompanyShowcase company="systems" />);

    fireEvent.click(screen.getByRole("button", { name: /Integration layer/ }));
    expect(
      screen.getByText("APIs and adapters that let independent systems communicate."),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Integration" }));
    fireEvent.click(screen.getByRole("button", { name: /Business rules/ }));
    expect(
      screen.getByText("Application logic checks the event and routes the next action."),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Automation" }));
    fireEvent.click(screen.getByRole("button", { name: /Route requests automatically/ }));
    expect(screen.getByText("Rule paused in simulation")).toBeInTheDocument();
    expect(screen.getByText("Incoming requests wait for manual review.")).toBeInTheDocument();
  });

  it("updates the simulated Systems service units with the load control", () => {
    render(<CompanyShowcase company="systems" />);

    fireEvent.click(screen.getByRole("button", { name: "Scale test" }));
    fireEvent.change(screen.getByLabelText("Example workload"), { target: { value: "100" } });

    expect(screen.getByText("05")).toBeInTheDocument();
    expect(screen.getByText("100", { selector: ".scale-number strong" })).toBeInTheDocument();
  });
});
