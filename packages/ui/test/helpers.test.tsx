import { screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  pressTab,
  renderInTheme,
  renderInThemes,
  resetTheme,
  THEMES,
} from "./helpers.tsx";

afterEach(resetTheme);

describe("shared test helpers (4.2)", () => {
  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(theme, <p>Hello</p>);
    expect(document.documentElement.getAttribute("data-theme")).toBe(theme);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });

  it("passes axe on a clean container and fails on an unlabelled button", async () => {
    const { container } = renderInTheme(
      "light",
      <main>
        <p>Clean</p>
      </main>,
    );
    await expectNoAxeViolations(container);
    const bad = document.createElement("div");
    bad.innerHTML = "<button></button>";
    await expect(expectNoAxeViolations(bad)).rejects.toThrow();
  });

  it("renders in each theme with data-theme set and unmounts between themes", () => {
    const seen: string[] = [];
    renderInThemes(<p>Themed</p>, (theme) => {
      seen.push(
        `${theme}:${document.documentElement.getAttribute("data-theme")}`,
      );
      expect(screen.getByText("Themed")).toBeInTheDocument();
    });
    expect(seen).toEqual(["light:light", "dark:dark"]);
    expect(screen.queryByText("Themed")).toBeNull();
  });

  it("pressTab moves focus to the next focusable element", async () => {
    renderInTheme(
      "light",
      <>
        <a href="#one">one</a>
        <a href="#two">two</a>
      </>,
    );
    await pressTab();
    expect(document.activeElement?.textContent).toBe("one");
    await pressTab();
    expect(document.activeElement?.textContent).toBe("two");
  });
});
