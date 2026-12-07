import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { Meter } from "./Meter.tsx";

describe("Meter", () => {
  it("has the meter role, the value, and the value text", () => {
    const { container } = render(
      <Meter
        label="Storage"
        value={4.2}
        maxValue={10}
        valueLabel="4.2 of 10 GB"
      />,
    );
    const meter = screen.getByRole("meter", { name: "Storage" });
    expect(meter).toHaveAttribute("aria-valuenow", "4.2");
    expect(container.querySelector(".psmc-ui-meter__value")).toHaveTextContent(
      "4.2 of 10 GB",
    );
    expect(container.querySelector(".psmc-ui-meter__fill")).toHaveStyle({
      width: "42%",
    });
  });

  it("gives each tone its fill class, and brand by default", () => {
    const tones = ["brand", "success", "warning", "danger"] as const;
    for (const tone of tones) {
      const { container, unmount } = render(
        <Meter label="Quota" value={50} tone={tone} />,
      );
      expect(container.querySelector(".psmc-ui-meter")).toHaveClass(
        `psmc-ui-meter--${tone}`,
      );
      unmount();
    }
    const { container } = render(<Meter label="Quota" value={50} />);
    expect(container.querySelector(".psmc-ui-meter")).toHaveClass(
      "psmc-ui-meter--brand",
    );
  });

  it("colours the value text in danger with the danger tone only", () => {
    const { container, rerender } = render(
      <Meter label="Seats" value={11} maxValue={10} tone="danger" />,
    );
    expect(
      container.querySelector(".psmc-ui-meter--danger .psmc-ui-meter__value"),
    ).not.toBeNull();
    rerender(<Meter label="Seats" value={8} maxValue={10} tone="warning" />);
    expect(
      container.querySelector(".psmc-ui-meter--danger .psmc-ui-meter__value"),
    ).toBeNull();
  });

  it("is not a tab stop: keyboard Tab skips the meter, which has nothing to press", async () => {
    render(
      <>
        <Meter label="Storage" value={42} />
        <button type="button">Next</button>
      </>,
    );
    await keyboard.tab();
    expect(screen.getByRole("button", { name: "Next" })).toHaveFocus();
  });

  it("is axe-clean in both themes, for each tone", async () => {
    for (const theme of THEMES) {
      const { container, unmount } = renderInTheme(
        theme,
        <>
          <Meter label="Storage" value={42} tone="brand" />
          <Meter label="Profile" value={90} tone="success" />
          <Meter label="Quota" value={82} tone="warning" />
          <Meter label="Seats" value={100} tone="danger" />
        </>,
      );
      await expectNoAxeViolations(container);
      unmount();
      resetTheme();
    }
  });
});
