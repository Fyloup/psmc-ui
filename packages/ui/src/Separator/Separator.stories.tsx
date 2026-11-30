import type { Meta, StoryObj } from "@storybook/react-vite";
import { Toolbar } from "react-aria-components";
import { Button } from "../Button/Button.tsx";
import { Separator } from "./Separator.tsx";

const meta = {
  title: "Status/Separator",
  component: Separator,
  args: { orientation: "horizontal" },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: (args) => (
    <div className="psmc-ui-story-width">
      <Separator {...args} />
    </div>
  ),
};

// A vertical rule stretches to the height of the row it sits in.
export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <div className="psmc-ui-story-row">
      <span className="psmc-ui-text-body">Home</span>
      <Separator {...args} />
      <span className="psmc-ui-text-body">Work</span>
    </div>
  ),
};

// Between inline actions in a toolbar the rule is 24px high.
export const InlineActions: Story = {
  render: () => (
    <Toolbar aria-label="Page actions" className="psmc-ui-story-row">
      <Button variant="tertiary">Read more</Button>
      <Separator orientation="vertical" />
      <Button variant="tertiary">See all</Button>
    </Toolbar>
  ),
};

export const Reference: Story = {
  parameters: { grid: true },
  render: (args) => (
    <div className="psmc-ui-story-measure psmc-ui-story-stack psmc-ui-story-tight psmc-ui-story-prose">
      <div className="psmc-ui-text-body">
        Design systems and internal tools.
      </div>
      <Separator {...args} />
      <Toolbar aria-label="Locations" className="psmc-ui-story-row">
        <span className="psmc-ui-text-body-sm">Paris</span>
        <Separator orientation="vertical" />
        <span className="psmc-ui-text-body-sm">Remote</span>
        <Separator orientation="vertical" />
        <span className="psmc-ui-text-body-sm">Freelance</span>
      </Toolbar>
    </div>
  ),
};
