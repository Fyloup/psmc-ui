import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { LinkButton } from "./LinkButton.tsx";

describe("LinkButton", () => {
  it("renders a link with the button classes", () => {
    render(
      <LinkButton href="/work" variant="secondary">
        All projects
      </LinkButton>,
    );
    const link = screen.getByRole("link", { name: "All projects" });
    expect(link).toHaveAttribute("href", "/work");
    expect(link).toHaveClass("psmc-ui-button", "psmc-ui-button--secondary");
  });

  it("is reached by the keyboard and runs React Aria onPress on Enter", async () => {
    // jsdom does not navigate, so the test checks the React Aria press and the href it navigates to.
    const onPress = vi.fn();
    render(
      <LinkButton href="/work" onPress={onPress}>
        All projects
      </LinkButton>,
    );
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/work");
    await keyboard.tab();
    expect(link).toHaveFocus();
    await keyboard.press("{Enter}");
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("renders the start and end icons around the label", () => {
    render(
      <LinkButton
        href="/cv.pdf"
        startIcon={<span data-testid="start" />}
        endIcon={<span data-testid="end" />}
      >
        Download CV
      </LinkButton>,
    );
    expect(screen.getByTestId("start").parentElement).toHaveClass(
      "psmc-ui-button__icon",
    );
    expect(screen.getByTestId("end").parentElement).toHaveClass(
      "psmc-ui-button__icon",
    );
  });

  it("does not navigate and is aria-disabled when isDisabled", async () => {
    render(
      <LinkButton href="/work" isDisabled>
        All projects
      </LinkButton>,
    );
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("data-disabled");
    expect(link).toHaveAttribute("aria-disabled", "true");
    await keyboard.tab();
    expect(link).not.toHaveFocus();
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(theme, <LinkButton href="/work">All projects</LinkButton>);
    expect(screen.getByRole("link")).toBeInTheDocument();
    resetTheme();
  });

  it("has no axe violations", async () => {
    const { container } = render(
      <LinkButton href="/work">All projects</LinkButton>,
    );
    await expectNoAxeViolations(container);
  });
});
