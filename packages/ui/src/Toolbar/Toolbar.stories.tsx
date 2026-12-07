import {
  Download,
  Ellipsis,
  LayoutGrid,
  List,
  TextAlignCenter,
  TextAlignStart,
  Upload,
} from "@fyloup/psmc-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { IconButton } from "../IconButton/IconButton.tsx";
import { Separator } from "../Separator/Separator.tsx";
import { ToggleButton } from "../ToggleButton/ToggleButton.tsx";
import { Toolbar } from "./Toolbar.tsx";

const meta = {
  title: "Actions/Toolbar",
  component: Toolbar,
  args: { "aria-label": "Formatting" },
  render: (args) => (
    <Toolbar {...args}>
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
  ),
} satisfies Meta<typeof Toolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). The hover story points at the
// Download action, and the focus story tabs into the toolbar (one tab stop, on its first item).
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const download = within(canvasElement).getByRole("button", {
    name: "Download",
  });
  download.setAttribute("data-pointer-target", "");
  return userEvent.hover(download);
}
function focus() {
  return userEvent.tab();
}

export const Default: Story = {};

export const Hover: Story = {
  tags: ["pointer-hover"],
  play: hover,
};

export const Focus: Story = {
  play: focus,
};

// The reference preview: the toolbar with a selected toggle, a second toggle, the vertical rules and
// three tertiary icon actions.
export const Reference: Story = {
  parameters: { grid: true },
};
