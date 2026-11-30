import { Download } from "@<owner>/psmc-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { Button } from "../Button/Button.tsx";
import { Tooltip, TooltipTrigger } from "./index.ts";

const meta = {
  title: "Overlays/Tooltip",
  component: Tooltip,
  args: { children: "Download CV" },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

// A tooltip needs a trigger. The stories use a Button with an icon. IconButton (Actions) shows its own
// label in a Tooltip, so it is covered there.
// Hover is produced by a pointer move. The delay is zero here so the tooltip is open before the
// screenshot (React Aria waits 1.5s by default). The story is tagged pointer-hover and tooltip-open, so the
// visual suite waits for the tooltip (design.md D11).
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  return userEvent.hover(within(canvasElement).getByRole("button"));
}
function focus() {
  return userEvent.tab();
}

// Default is shown open with isOpen, the static state of the reference preview.
export const Default: Story = {
  render: () => (
    <TooltipTrigger isOpen>
      <Button variant="secondary" startIcon={<Download aria-hidden="true" />}>
        Download CV
      </Button>
      <Tooltip>Download CV</Tooltip>
    </TooltipTrigger>
  ),
};

export const Hover: Story = {
  tags: ["pointer-hover", "tooltip-open"],
  render: () => (
    <TooltipTrigger delay={0}>
      <Button variant="secondary" startIcon={<Download aria-hidden="true" />}>
        Download CV
      </Button>
      <Tooltip>Download CV</Tooltip>
    </TooltipTrigger>
  ),
  play: hover,
};

// Keyboard focus opens the tooltip at once (React Aria), so the focus story shows it.
export const Focus: Story = {
  render: () => (
    <TooltipTrigger>
      <Button variant="secondary" startIcon={<Download aria-hidden="true" />}>
        Download CV
      </Button>
      <Tooltip>Download CV</Tooltip>
    </TooltipTrigger>
  ),
  play: focus,
};

// The reference preview shows two open tooltips above round icon buttons. The round icon button is
// IconButton, so the triggers here are text buttons, and the two tooltips are shown open with isOpen.
// The reference's focus ring on the second trigger cannot be drawn without a fake state (design.md D11).
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-row psmc-ui-story-room-top">
      <TooltipTrigger isOpen>
        <Button variant="secondary" startIcon={<Download aria-hidden="true" />}>
          Download CV
        </Button>
        <Tooltip>Download CV</Tooltip>
      </TooltipTrigger>
      <TooltipTrigger isOpen>
        <Button variant="secondary">Copy email address</Button>
        <Tooltip>Copy email address</Tooltip>
      </TooltipTrigger>
    </div>
  ),
};
