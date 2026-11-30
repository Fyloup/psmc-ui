import { render, screen } from "@testing-library/react";
import { Toolbar } from "react-aria-components";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { Button } from "../Button/Button.tsx";
import { Separator } from "./Separator.tsx";

describe("Separator", () => {
  it("renders a horizontal separator by default", () => {
    render(<Separator />);
    const el = screen.getByRole("separator");
    expect(el.tagName).toBe("HR");
    expect(el).not.toHaveAttribute("aria-orientation");
  });

  it("exposes aria-orientation when vertical", () => {
    render(<Separator orientation="vertical" />);
    expect(screen.getByRole("separator")).toHaveAttribute(
      "aria-orientation",
      "vertical",
    );
  });

  it("keeps the separator role inside a toolbar between actions", () => {
    render(
      <Toolbar aria-label="Actions">
        <Button variant="tertiary">Read more</Button>
        <Separator orientation="vertical" />
        <Button variant="tertiary">See all</Button>
      </Toolbar>,
    );
    const rule = screen.getByRole("separator");
    expect(rule).toHaveAttribute("aria-orientation", "vertical");
    expect(rule.closest("[role='toolbar']")).not.toBeNull();
  });

  it("is not in the tab order", async () => {
    render(
      <>
        <button type="button">Before</button>
        <Separator />
        <button type="button">After</button>
      </>,
    );
    await keyboard.tab();
    expect(screen.getByText("Before")).toHaveFocus();
    await keyboard.tab();
    expect(screen.getByText("After")).toHaveFocus();
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(theme, <Separator />);
    expect(screen.getByRole("separator")).toBeInTheDocument();
    resetTheme();
  });

  it("merges a consumer className without dropping the PSMC class", () => {
    render(<Separator className="hero-rule" />);
    const el = screen.getByRole("separator");
    expect(el).toHaveClass("psmc-ui-separator");
    expect(el).toHaveClass("hero-rule");
  });

  it("has no axe violations", async () => {
    const { container } = render(<Separator />);
    await expectNoAxeViolations(container);
  });
});
