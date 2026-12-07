import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { ProgressBar } from "./ProgressBar.tsx";

describe("ProgressBar", () => {
  it("exposes the value as aria-valuenow and shows the percentage", () => {
    const { container } = render(
      <ProgressBar label="Uploading cv-2026.pdf" value={64} />,
    );
    const bar = screen.getByRole("progressbar", {
      name: "Uploading cv-2026.pdf",
    });
    expect(bar).toHaveAttribute("aria-valuenow", "64");
    expect(
      container.querySelector(".psmc-ui-progress-bar__value"),
    ).toHaveTextContent("64%");
    expect(container.querySelector(".psmc-ui-progress-bar__fill")).toHaveStyle({
      width: "64%",
    });
  });

  it("shows a custom valueLabel in place of the percentage", () => {
    const { container } = render(
      <ProgressBar
        label="Importing projects"
        value={3}
        maxValue={8}
        valueLabel="3 of 8"
      />,
    );
    expect(
      container.querySelector(".psmc-ui-progress-bar__value"),
    ).toHaveTextContent("3 of 8");
    expect(
      screen.getByRole("progressbar", { name: "Importing projects" }),
    ).toHaveAttribute("aria-valuetext", "3 of 8");
  });

  it("has no aria-valuenow and no value text when indeterminate", () => {
    const { container } = render(
      <ProgressBar label="Loading" isIndeterminate />,
    );
    const bar = screen.getByRole("progressbar", { name: "Loading" });
    expect(bar).not.toHaveAttribute("aria-valuenow");
    expect(container.querySelector(".psmc-ui-progress-bar__value")).toBeNull();
    expect(container.querySelector(".psmc-ui-progress-bar__fill")).toHaveClass(
      "psmc-ui-progress-bar__fill--indeterminate",
    );
  });

  it("is not a tab stop: keyboard Tab skips the bar, which has nothing to press", async () => {
    render(
      <>
        <ProgressBar label="Uploading" value={64} />
        <button type="button">Next</button>
      </>,
    );
    await keyboard.tab();
    expect(screen.getByRole("button", { name: "Next" })).toHaveFocus();
  });

  it("is axe-clean in both themes, determinate and indeterminate", async () => {
    for (const theme of THEMES) {
      const { container, unmount } = renderInTheme(
        theme,
        <>
          <ProgressBar label="Uploading" value={64} />
          <ProgressBar label="Loading" isIndeterminate />
        </>,
      );
      await expectNoAxeViolations(container);
      unmount();
      resetTheme();
    }
  });
});
