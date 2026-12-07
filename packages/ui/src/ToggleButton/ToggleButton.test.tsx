import { LayoutGrid, List } from "@fyloup/psmc-icons";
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
import { ToggleButton, ToggleButtonGroup } from "./ToggleButton.tsx";

describe("ToggleButton", () => {
  it("toggles aria-pressed on press and keeps the label unchanged", async () => {
    const onChange = vi.fn();
    render(<ToggleButton onChange={onChange}>Favourite</ToggleButton>);
    const button = screen.getByRole("button", { name: "Favourite" });
    expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(button).toHaveTextContent("Favourite");
    expect(button).toHaveAttribute("data-selected");
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it("toggles with the keyboard (Space) and takes focus with Tab", async () => {
    render(<ToggleButton>Remote only</ToggleButton>);
    await keyboard.tab();
    const button = screen.getByRole("button", { name: "Remote only" });
    expect(button).toHaveFocus();
    await keyboard.press(" ");
    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("does not change its state when disabled", async () => {
    render(<ToggleButton isDisabled>Grid</ToggleButton>);
    const button = screen.getByRole("button", { name: "Grid" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("data-disabled");
    await userEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
    await keyboard.tab();
    expect(button).not.toHaveFocus();
  });

  it("renders the icon before the label, hidden from assistive technology", () => {
    const { container } = render(
      <ToggleButton icon={<List />}>List</ToggleButton>,
    );
    const icon = container.querySelector(".psmc-ui-toggle-button__icon");
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(icon?.querySelector("svg")).not.toBeNull();
    expect(
      container.querySelector(".psmc-ui-toggle-button--icon-only"),
    ).toBeNull();
  });

  it("renders an icon-only toggle named by aria-label", () => {
    const { container } = render(
      <ToggleButton icon={<LayoutGrid />} aria-label="Grid view" />,
    );
    const button = screen.getByRole("button", { name: "Grid view" });
    expect(button).toHaveClass("psmc-ui-toggle-button--icon-only");
    expect(
      container.querySelector(".psmc-ui-toggle-button__icon"),
    ).not.toBeNull();
  });

  it("is axe-clean in both themes", async () => {
    for (const theme of THEMES) {
      const { container, unmount } = renderInTheme(
        theme,
        <ToggleButton>Favourite</ToggleButton>,
      );
      expect(document.documentElement).toHaveAttribute("data-theme", theme);
      await expectNoAxeViolations(container);
      unmount();
      resetTheme();
    }
  });
});

describe("ToggleButtonGroup", () => {
  it("selects a single segment and moves the selection with arrow keys", async () => {
    const onSelectionChange = vi.fn();
    render(
      <ToggleButtonGroup
        aria-label="View"
        selectionMode="single"
        defaultSelectedKeys={["list"]}
        onSelectionChange={onSelectionChange}
      >
        <ToggleButton id="list" icon={<List />} aria-label="List" />
        <ToggleButton id="grid" icon={<LayoutGrid />} aria-label="Grid" />
      </ToggleButtonGroup>,
    );
    // Single selection makes React Aria expose the segments as radios in a radiogroup.
    const list = screen.getByRole("radio", { name: "List" });
    const grid = screen.getByRole("radio", { name: "Grid" });
    expect(list).toHaveAttribute("aria-checked", "true");
    await keyboard.tab();
    expect(list).toHaveFocus();
    await keyboard.press("{ArrowRight}");
    expect(grid).toHaveFocus();
    await keyboard.press(" ");
    expect(grid).toHaveAttribute("aria-checked", "true");
    expect(list).toHaveAttribute("aria-checked", "false");
    expect(onSelectionChange).toHaveBeenLastCalledWith(new Set(["grid"]));
  });

  it("allows several segments to be selected in multiple mode", async () => {
    render(
      <ToggleButtonGroup aria-label="Days" selectionMode="multiple">
        <ToggleButton id="mon">Mon</ToggleButton>
        <ToggleButton id="tue">Tue</ToggleButton>
      </ToggleButtonGroup>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Mon" }));
    await userEvent.click(screen.getByRole("button", { name: "Tue" }));
    expect(screen.getByRole("button", { name: "Mon" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: "Tue" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("does not select a disabled segment", async () => {
    render(
      <ToggleButtonGroup aria-label="Period" selectionMode="single">
        <ToggleButton id="day">Day</ToggleButton>
        <ToggleButton id="year" isDisabled>
          Year
        </ToggleButton>
      </ToggleButtonGroup>,
    );
    await userEvent.click(screen.getByRole("radio", { name: "Year" }));
    expect(screen.getByRole("radio", { name: "Year" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
  });

  it("is a segmented control with the group class and is axe-clean", async () => {
    const { container } = render(
      <ToggleButtonGroup
        aria-label="Period"
        selectionMode="single"
        defaultSelectedKeys={["week"]}
      >
        <ToggleButton id="day">Day</ToggleButton>
        <ToggleButton id="week">Week</ToggleButton>
      </ToggleButtonGroup>,
    );
    expect(
      container.querySelector(".psmc-ui-toggle-button-group"),
    ).not.toBeNull();
    await expectNoAxeViolations(container);
  });
});
