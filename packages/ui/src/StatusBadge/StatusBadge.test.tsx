import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { StatusBadge } from "./StatusBadge.tsx";

const STATUSES = ["success", "warning", "danger", "info"] as const;

describe("StatusBadge", () => {
  it("renders its label in a span pill", () => {
    render(<StatusBadge status="success">Live</StatusBadge>);
    const badge = screen.getByText("Live");
    expect(badge.tagName).toBe("SPAN");
    expect(badge).toHaveClass("psmc-ui-status", "psmc-ui-status--success");
    expect(badge).toHaveClass("psmc-ui-text-badge");
  });

  it.each(STATUSES)("applies the %s status class", (status) => {
    render(<StatusBadge status={status}>Label</StatusBadge>);
    expect(screen.getByText("Label")).toHaveClass(`psmc-ui-status--${status}`);
  });

  it("defaults to the info status", () => {
    render(<StatusBadge>Draft</StatusBadge>);
    expect(screen.getByText("Draft")).toHaveClass("psmc-ui-status--info");
  });

  it("shows the default icon for each status, hidden from assistive technology", () => {
    const { container } = render(
      STATUSES.map((status) => (
        <StatusBadge key={status} status={status}>
          {status}
        </StatusBadge>
      )),
    );
    const icons = container.querySelectorAll(".psmc-ui-status__icon");
    expect(icons).toHaveLength(4);
    for (const icon of icons) {
      expect(icon).toHaveAttribute("aria-hidden", "true");
      expect(icon.querySelector("svg")).not.toBeNull();
    }
  });

  it("replaces the default icon with the icon prop and keeps the status colour", () => {
    render(
      <StatusBadge status="warning" icon={<svg data-testid="custom-icon" />}>
        Queued
      </StatusBadge>,
    );
    const badge = screen.getByText("Queued");
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
    expect(badge).toHaveClass("psmc-ui-status--warning");
    expect(badge.querySelectorAll(".psmc-ui-status__icon svg")).toHaveLength(1);
  });

  it("exposes only the label as its accessible text", () => {
    render(<StatusBadge status="danger">Blocked</StatusBadge>);
    const badge = screen.getByText("Blocked");
    expect(badge.textContent).toBe("Blocked");
    expect(badge).not.toHaveAttribute("role");
    expect(badge).not.toHaveAttribute("tabindex");
  });

  it("is not focusable and stays out of the tab order", async () => {
    render(
      <>
        <button type="button">Before</button>
        <StatusBadge>Live</StatusBadge>
        <button type="button">After</button>
      </>,
    );
    await keyboard.tab();
    await keyboard.tab();
    expect(screen.getByText("After")).toHaveFocus();
    expect(screen.getByText("Live")).not.toHaveAttribute("tabindex");
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(theme, <StatusBadge status="info">In review</StatusBadge>);
    expect(screen.getByText("In review")).toBeInTheDocument();
    resetTheme();
  });

  it.each(THEMES)(
    "has no axe violations under data-theme=%s",
    async (theme) => {
      const { container } = renderInTheme(
        theme,
        <div>
          {STATUSES.map((status) => (
            <StatusBadge key={status} status={status}>
              {status}
            </StatusBadge>
          ))}
        </div>,
      );
      await expectNoAxeViolations(container);
      resetTheme();
    },
  );
});
