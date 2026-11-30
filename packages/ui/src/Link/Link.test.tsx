import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { Link } from "./Link.tsx";

describe("Link", () => {
  it("renders an anchor with the PSMC class", () => {
    render(<Link href="/about">About</Link>);
    expect(screen.getByRole("link", { name: "About" })).toHaveClass(
      "psmc-ui-link",
    );
  });

  it("is reached by the keyboard", async () => {
    render(<Link href="/about">About</Link>);
    await keyboard.tab();
    expect(screen.getByRole("link")).toHaveFocus();
  });

  it("is disabled without navigation", async () => {
    render(
      <Link href="/about" isDisabled>
        About
      </Link>,
    );
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("data-disabled");
    await keyboard.tab();
    expect(link).not.toHaveFocus();
  });

  it("adds an icon hidden from assistive technology when target is _blank", () => {
    const { container } = render(
      <Link href="https://example.com" target="_blank">
        Site
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Site" });
    expect(link).toHaveAttribute("target", "_blank");
    const icon = container.querySelector(".psmc-ui-link__external");
    expect(icon).not.toBeNull();
    expect(icon).toHaveAttribute("aria-hidden", "true");
  });

  it("adds no external icon when target is not _blank", () => {
    const { container } = render(<Link href="/about">About</Link>);
    expect(container.querySelector(".psmc-ui-link__external")).toBeNull();
  });

  it("is marked hovered by a pointer (the 2px underline is a CSS rule on data-hovered)", async () => {
    render(<Link href="/about">About</Link>);
    await userEvent.hover(screen.getByRole("link"));
    expect(screen.getByRole("link")).toHaveAttribute("data-hovered");
  });

  it("leaves rel as the consumer sets it", () => {
    render(
      <Link href="https://example.com" target="_blank" rel="noopener">
        Site
      </Link>,
    );
    expect(screen.getByRole("link")).toHaveAttribute("rel", "noopener");
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(theme, <Link href="/about">About</Link>);
    expect(screen.getByRole("link")).toBeInTheDocument();
    resetTheme();
  });

  it("has no axe violations", async () => {
    const { container } = render(<Link href="/about">About</Link>);
    await expectNoAxeViolations(container);
  });
});
