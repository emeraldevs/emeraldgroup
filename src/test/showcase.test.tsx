import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CompanyShowcase } from "@/components/emerald/showcase";

describe("interactive company examples", () => {
  it("lets visitors switch the Health schedule and explore a sample care journey", () => {
    render(<CompanyShowcase company="health" />);

    fireEvent.click(screen.getByRole("button", { name: /Jordan Lee/ }));
    expect(screen.getByText("Dr. Sam Rivera")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Tomorrow" }));
    expect(screen.getByText("09:30")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Care journey" }));
    fireEvent.click(screen.getByRole("button", { name: /Consultation/ }));
    expect(
      screen.getByText("The professional records the visit and next steps in one workflow."),
    ).toBeInTheDocument();
    expect(screen.getByText("Care professional")).toBeInTheDocument();
  });

  it("lets visitors inspect Health metric trends and changes the period data", () => {
    const { container } = render(<CompanyShowcase company="health" />);

    fireEvent.click(screen.getByRole("button", { name: "Indicators" }));
    expect(screen.getByText("Service performance overview")).toBeInTheDocument();
    expect(container.querySelector(".indicator-chart")?.getAttribute("aria-label")).toContain(
      "Appointments: 18",
    );

    fireEvent.click(screen.getByRole("button", { name: /Follow-ups/ }));
    expect(container.querySelector(".indicator-chart")?.getAttribute("aria-label")).toContain(
      "Follow-ups: 7",
    );

    fireEvent.click(screen.getByRole("button", { name: "Week view" }));

    expect(screen.getByText("76")).toBeInTheDocument();
    expect(container.querySelector(".indicator-chart")?.getAttribute("aria-label")).toContain(
      "Follow-ups: 44",
    );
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

  it("simulates routing volume and manual review when the Systems rule changes", () => {
    const { container } = render(<CompanyShowcase company="systems" />);
    fireEvent.click(screen.getByRole("button", { name: "Automation" }));

    fireEvent.change(screen.getByRole("slider", { name: /Incoming sample requests/ }), {
      target: { value: "120" },
    });
    expect(
      container.querySelector(".automation-result-summary > div:nth-of-type(2) strong"),
    ).toHaveTextContent("96");
    expect(
      container.querySelector(".automation-result-summary > div:nth-of-type(3) strong"),
    ).toHaveTextContent("24");

    fireEvent.click(screen.getByRole("button", { name: /Route requests automatically/ }));
    expect(
      container.querySelector(".automation-result-summary > div:nth-of-type(2) strong"),
    ).toHaveTextContent("0");
    expect(
      container.querySelector(".automation-result-summary > div:nth-of-type(3) strong"),
    ).toHaveTextContent("120");
  });

  it("updates the simulated Systems capacity and active units with the load control", () => {
    const { container } = render(<CompanyShowcase company="systems" />);

    fireEvent.click(screen.getByRole("button", { name: "Scale test" }));
    fireEvent.change(screen.getByLabelText("Example workload"), { target: { value: "100" } });

    expect(screen.getByText("05")).toBeInTheDocument();
    expect(screen.getByText("100", { selector: ".scale-number strong" })).toBeInTheDocument();
    expect(container.querySelectorAll(".scale-node.is-active")).toHaveLength(5);

    fireEvent.change(screen.getByLabelText("Example workload"), { target: { value: "40" } });
    expect(container.querySelectorAll(".scale-node.is-active")).toHaveLength(2);
    expect(container.querySelector(".scale-capacity-track")).toHaveAttribute("aria-valuenow", "40");
  });
});
