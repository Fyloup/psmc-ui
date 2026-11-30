import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { TechTag } from "./TechTag.tsx";

describe("TechTag", () => {
  it("renders its label", () => {
    render(<TechTag>React</TechTag>);
    expect(screen.getByText("React")).toHaveClass("psmc-ui-tag");
  });

  it("is not focusable and stays out of the tab order", async () => {
    render(
      <>
        <button type="button">Before</button>
        <TechTag>React</TechTag>
        <button type="button">After</button>
      </>,
    );
    await keyboard.tab();
    await keyboard.tab();
    expect(screen.getByText("After")).toHaveFocus();
    expect(screen.getByText("React")).not.toHaveAttribute("tabindex");
  });

  it("hides the optional icon from assistive technology", () => {
    render(<TechTag icon={<svg data-testid="ico" />}>React</TechTag>);
    expect(screen.getByTestId("ico").parentElement).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(theme, <TechTag>React</TechTag>);
    expect(screen.getByText("React")).toBeInTheDocument();
    resetTheme();
  });

  it("has no axe violations", async () => {
    const { container } = render(<TechTag>React</TechTag>);
    await expectNoAxeViolations(container);
  });
});
