import {
  Download,
  Ellipsis,
  LayoutGrid,
  List,
  TextAlignCenter,
  TextAlignStart,
  Upload,
} from "@fyloup/psmc-icons";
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
import { IconButton } from "../IconButton/IconButton.tsx";
import { Separator } from "../Separator/Separator.tsx";
import { ToggleButton } from "../ToggleButton/ToggleButton.tsx";
import { Toolbar } from "./Toolbar.tsx";

function Formatting({ label = "Formatting" }: { label?: string }) {
  return (
    <Toolbar aria-label={label}>
      <ToggleButton
        icon={<TextAlignStart />}
        aria-label="Align left"
        defaultSelected
      />
      <ToggleButton icon={<TextAlignCenter />} aria-label="Align center" />
      <Separator orientation="vertical" />
      <ToggleButton icon={<List />} aria-label="List view" />
      <ToggleButton icon={<LayoutGrid />} aria-label="Grid view" />
      <Separator orientation="vertical" />
      <IconButton variant="tertiary" size="sm" label="Download">
        <Download />
      </IconButton>
      <IconButton variant="tertiary" size="sm" label="Upload">
        <Upload />
      </IconButton>
      <IconButton variant="tertiary" size="sm" label="More actions">
        <Ellipsis />
      </IconButton>
    </Toolbar>
  );
}

describe("Toolbar", () => {
  it("is a single tab stop: Tab enters it once and leaves it, arrow keys move between items", async () => {
    render(
      <>
        <Formatting />
        <button type="button">After</button>
      </>,
    );
    await keyboard.tab();
    expect(screen.getByRole("button", { name: "Align left" })).toHaveFocus();
    await keyboard.press("{ArrowRight}");
    expect(screen.getByRole("button", { name: "Align center" })).toHaveFocus();
    await keyboard.press("{ArrowRight}{ArrowRight}");
    expect(screen.getByRole("button", { name: "Grid view" })).toHaveFocus();
    await keyboard.tab();
    expect(screen.getByRole("button", { name: "After" })).toHaveFocus();
  });

  it("names the toolbar from aria-label and renders the vertical separators", () => {
    const { container } = render(<Formatting />);
    expect(screen.getByRole("toolbar", { name: "Formatting" })).toHaveClass(
      "psmc-ui-toolbar",
    );
    expect(
      container.querySelectorAll(
        '[role="toolbar"] .psmc-ui-separator[aria-orientation="vertical"]',
      ),
    ).toHaveLength(2);
  });

  it("shows the selected icon-only toggle with data-selected and keeps the toggle state on press", async () => {
    render(<Formatting />);
    const center = screen.getByRole("button", { name: "Align center" });
    expect(center).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(center);
    expect(center).toHaveAttribute("aria-pressed", "true");
    expect(center).toHaveAttribute("data-selected");
    expect(screen.getByRole("button", { name: "Align left" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("passes axe with a labelled toolbar", async () => {
    const { container } = render(<Formatting />);
    await expectNoAxeViolations(container);
  });

  it("is axe-clean in both themes", async () => {
    for (const theme of THEMES) {
      const { container, unmount } = renderInTheme(theme, <Formatting />);
      await expectNoAxeViolations(container);
      unmount();
      resetTheme();
    }
  });
});
