import { LayoutGrid, List } from "@fyloup/psmc-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { ToggleButton, ToggleButtonGroup } from "./ToggleButton.tsx";

const meta = {
  title: "Actions/ToggleButton",
  component: ToggleButton,
  args: { children: "Favourite" },
} satisfies Meta<typeof ToggleButton>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). Hover stories are tagged
// pointer-hover, and the play marks the hovered element with data-pointer-target so the visual suite
// places a real pointer over the same element.
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const target = within(canvasElement).getByRole("button");
  target.setAttribute("data-pointer-target", "");
  return userEvent.hover(target);
}
function focus() {
  return userEvent.tab();
}

export const Default: Story = {};

export const WithIcon: Story = {
  args: { children: "Remote only", icon: <List /> },
};

export const IconOnly: Story = {
  args: {
    children: undefined,
    icon: <LayoutGrid />,
    "aria-label": "Grid view",
  },
};

export const Selected: Story = {
  args: { defaultSelected: true },
};

export const Hover: Story = {
  tags: ["pointer-hover"],
  play: hover,
};

export const Focus: Story = {
  play: focus,
};

export const Disabled: Story = {
  args: { children: "Grid", isDisabled: true },
};

// Icon segments (single selection) and text segments (single selection), as the reference preview.
export const Group: Story = {
  render: () => (
    <ToggleButtonGroup aria-label="View" defaultSelectedKeys={["list"]}>
      <ToggleButton id="list" icon={<List />} aria-label="List" />
      <ToggleButton id="grid" icon={<LayoutGrid />} aria-label="Grid" />
    </ToggleButtonGroup>
  ),
};

function segmentedRender() {
  return (
    <ToggleButtonGroup aria-label="Period" defaultSelectedKeys={["week"]}>
      <ToggleButton id="day">Day</ToggleButton>
      <ToggleButton id="week">Week</ToggleButton>
      <ToggleButton id="month">Month</ToggleButton>
      <ToggleButton id="year">Year</ToggleButton>
    </ToggleButtonGroup>
  );
}

export const Segmented: Story = {
  render: () => segmentedRender(),
};

// The Month segment is hovered by a pointer, and the selected Week segment keeps brand-strong text.
export const SegmentedHover: Story = {
  tags: ["pointer-hover"],
  render: () => segmentedRender(),
  play: ({ canvasElement }) => {
    const month = within(canvasElement).getByRole("radio", { name: "Month" });
    month.setAttribute("data-pointer-target", "");
    return userEvent.hover(month);
  },
};

export const SegmentedFocus: Story = {
  render: () => segmentedRender(),
  play: focus,
};

// The reference preview: the toggles in one row, and the two segmented controls below them.
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-stack">
      <div className="psmc-ui-story-row">
        <ToggleButton icon={<List />}>Remote only</ToggleButton>
        <ToggleButton>Hover</ToggleButton>
        <ToggleButton defaultSelected>Selected</ToggleButton>
        <ToggleButton>Focus</ToggleButton>
        <ToggleButton isDisabled>Disabled</ToggleButton>
      </div>
      <div className="psmc-ui-story-row">
        <ToggleButtonGroup aria-label="View" defaultSelectedKeys={["list"]}>
          <ToggleButton id="list" icon={<List />} aria-label="List" />
          <ToggleButton id="grid" icon={<LayoutGrid />} aria-label="Grid" />
        </ToggleButtonGroup>
        <ToggleButtonGroup aria-label="Period" defaultSelectedKeys={["week"]}>
          <ToggleButton id="day">Day</ToggleButton>
          <ToggleButton id="week">Week</ToggleButton>
          <ToggleButton id="month">Month</ToggleButton>
          <ToggleButton id="year">Year</ToggleButton>
        </ToggleButtonGroup>
      </div>
    </div>
  ),
};
