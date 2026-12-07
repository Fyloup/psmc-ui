import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { Slider } from "./Slider.tsx";

describe("Slider", () => {
  it("names the slider from its label and shows the value in the output", () => {
    const { container } = render(
      <Slider label="Budget" defaultValue={40} aria-label="Budget" />,
    );
    expect(screen.getByRole("slider", { name: "Budget" })).toHaveValue("40");
    expect(container.querySelector(".psmc-ui-slider__value")).toHaveTextContent(
      "40",
    );
    expect(container.querySelector(".psmc-ui-field__label")).toHaveTextContent(
      "Budget",
    );
  });

  it("changes the value with the arrow keys and updates the output", async () => {
    const onChange = vi.fn();
    const { container } = render(
      <Slider aria-label="Opacity" defaultValue={60} onChange={onChange} />,
    );
    await keyboard.tab();
    const thumb = screen.getByRole("slider", { name: "Opacity" });
    expect(thumb).toHaveFocus();
    await keyboard.press("{ArrowRight}");
    expect(thumb).toHaveValue("61");
    expect(container.querySelector(".psmc-ui-slider__value")).toHaveTextContent(
      "61",
    );
    expect(onChange).toHaveBeenLastCalledWith(61);
    await keyboard.press("{ArrowLeft}{ArrowLeft}");
    expect(thumb).toHaveValue("59");
  });

  it("renders two thumbs for a range value and steps each one", async () => {
    render(
      <Slider
        aria-label="Price range"
        defaultValue={[200, 650]}
        minValue={0}
        maxValue={1000}
        step={10}
      />,
    );
    const thumbs = screen.getAllByRole("slider");
    expect(thumbs).toHaveLength(2);
    expect(thumbs[0]).toHaveValue("200");
    expect(thumbs[1]).toHaveValue("650");
    await userEvent.click(thumbs[0]!);
    await keyboard.press("{ArrowRight}");
    expect(thumbs[0]).toHaveValue("210");
    expect(thumbs[1]).toHaveValue("650");
  });

  it("is disabled: the data-disabled state is set and the thumb is not focusable", async () => {
    const { container } = render(
      <Slider aria-label="Disabled" defaultValue={30} isDisabled />,
    );
    expect(container.querySelector(".psmc-ui-slider")).toHaveAttribute(
      "data-disabled",
    );
    await keyboard.tab();
    expect(screen.getByRole("slider", { name: "Disabled" })).not.toHaveFocus();
  });

  it("renders the rail, the fill and a thumb with the PSMC classes", () => {
    const { container } = render(
      <Slider aria-label="Opacity" defaultValue={60} />,
    );
    expect(container.querySelector(".psmc-ui-slider__track")).not.toBeNull();
    expect(container.querySelector(".psmc-ui-slider__rail")).not.toBeNull();
    expect(container.querySelector(".psmc-ui-slider__fill")).not.toBeNull();
    expect(container.querySelector(".psmc-ui-slider__thumb")).toContainElement(
      screen.getByRole("slider"),
    );
  });

  it("is axe-clean in both themes", async () => {
    for (const theme of THEMES) {
      const { container, unmount } = renderInTheme(
        theme,
        <Slider label="Budget" defaultValue={40} />,
      );
      await expectNoAxeViolations(container);
      unmount();
      resetTheme();
    }
  });
});
