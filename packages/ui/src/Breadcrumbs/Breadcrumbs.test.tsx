import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { Link } from "../Link/Link.tsx";
import { Breadcrumb, Breadcrumbs } from "./Breadcrumbs.tsx";

function Trail() {
  return (
    <Breadcrumbs aria-label="Breadcrumbs">
      <Breadcrumb>
        <Link href="#home">Home</Link>
      </Breadcrumb>
      <Breadcrumb>
        <Link href="#work">Work</Link>
      </Breadcrumb>
      <Breadcrumb>
        <Link href="#design">Design systems</Link>
      </Breadcrumb>
      <Breadcrumb>
        <Link href="#psmc">PSMC</Link>
      </Breadcrumb>
    </Breadcrumbs>
  );
}

describe("Breadcrumbs", () => {
  it("marks the last item as the current page", () => {
    render(<Trail />);
    expect(screen.getByRole("link", { name: "PSMC" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("hides the separators from the accessible tree and drops the one after the last item", () => {
    const { container } = render(<Trail />);
    const separators = container.querySelectorAll(
      ".psmc-ui-breadcrumb__separator",
    );
    expect(separators).toHaveLength(3);
    for (const separator of separators) {
      expect(separator).toHaveAttribute("aria-hidden", "true");
    }
    const items = container.querySelectorAll("li");
    expect(
      items[3]?.querySelector(".psmc-ui-breadcrumb__separator"),
    ).toBeNull();
    expect(
      screen.queryByText("/", { selector: ":not([aria-hidden])" }),
    ).toBeNull();
  });

  it("gives keyboard focus to the links in order", async () => {
    render(<Trail />);
    await keyboard.tab();
    expect(screen.getByRole("link", { name: "Home" })).toHaveFocus();
    await keyboard.tab();
    expect(screen.getByRole("link", { name: "Work" })).toHaveFocus();
  });

  it("uses the psmc-ui link class inside the trail", () => {
    render(<Trail />);
    expect(screen.getByRole("link", { name: "Home" })).toHaveClass(
      "psmc-ui-link",
    );
  });

  it("is axe-clean in both themes", async () => {
    for (const theme of THEMES) {
      const { container, unmount } = renderInTheme(theme, <Trail />);
      await expectNoAxeViolations(container);
      unmount();
      resetTheme();
    }
  });
});
