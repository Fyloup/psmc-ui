import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { SectionLabel } from "./SectionLabel.tsx";

describe("SectionLabel", () => {
  it("renders an h2 by default", () => {
    render(<SectionLabel>Work</SectionLabel>);
    expect(
      screen.getByRole("heading", { level: 2, name: "Work" }),
    ).toBeInTheDocument();
  });

  it("renders an h3 when as is h3", () => {
    render(<SectionLabel as="h3">Work</SectionLabel>);
    expect(
      screen.getByRole("heading", { level: 3, name: "Work" }),
    ).toBeInTheDocument();
  });

  it("is not in the tab order", async () => {
    render(
      <>
        <button type="button">Before</button>
        <SectionLabel>Work</SectionLabel>
        <button type="button">After</button>
      </>,
    );
    await keyboard.tab();
    await keyboard.tab();
    expect(screen.getByText("After")).toHaveFocus();
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(theme, <SectionLabel>Work</SectionLabel>);
    expect(screen.getByRole("heading")).toHaveClass("psmc-ui-section-label");
    resetTheme();
  });

  it("has no axe violations", async () => {
    const { container } = render(<SectionLabel>Work</SectionLabel>);
    await expectNoAxeViolations(container);
  });
});
