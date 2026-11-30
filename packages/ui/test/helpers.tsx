import { type RenderResult, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactElement } from "react";
import { expect } from "vitest";
import { axe } from "vitest-axe";

export const THEMES = ["light", "dark"] as const;
export type Theme = (typeof THEMES)[number];

// Renders ui with <html data-theme> set to the given theme (the only theme switch, design.md D16).
export function renderInTheme(theme: Theme, ui: ReactElement): RenderResult {
  document.documentElement.setAttribute("data-theme", theme);
  return render(ui);
}

// Runs one check per theme. Each theme renders into a fresh tree with <html data-theme> set, and the
// tree is unmounted before the next theme (design.md D16).
export function renderInThemes(
  ui: ReactElement,
  check: (theme: Theme, result: RenderResult) => void,
): void {
  for (const theme of THEMES) {
    document.documentElement.setAttribute("data-theme", theme);
    const result = render(ui);
    check(theme, result);
    result.unmount();
  }
}

export function resetTheme(): void {
  document.documentElement.removeAttribute("data-theme");
}

// Runs axe on the rendered container. Region landmarks are not required for a component in isolation.
export async function expectNoAxeViolations(container: Element): Promise<void> {
  const results = await axe(container, {
    rules: { region: { enabled: false } },
  });
  expect(results).toHaveNoViolations();
}

export function pressTab() {
  return userEvent.tab();
}

export const keyboard = {
  tab: () => userEvent.tab(),
  shiftTab: () => userEvent.tab({ shift: true }),
  press: (key: string) => userEvent.keyboard(key),
};

// Shared with the coverage check: a test file must call these helpers (design.md D17).
export const REQUIRED_TEST_HELPERS = [
  "expectNoAxeViolations",
  "keyboard",
] as const;
