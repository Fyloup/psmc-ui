import { Hourglass } from "@fyloup/psmc-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusBadge } from "./StatusBadge.tsx";

const meta = {
  title: "Status/StatusBadge",
  component: StatusBadge,
  args: { children: "Live", status: "success" },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

// A status badge is not interactive, so it has no hover or focus story (design.md P12).
export const Success: Story = {};

export const Warning: Story = {
  args: { children: "At risk", status: "warning" },
};

export const Danger: Story = {
  args: { children: "Blocked", status: "danger" },
};

export const Info: Story = {
  args: { children: "In review", status: "info" },
};

export const CustomIcon: Story = {
  args: {
    children: "Queued",
    status: "warning",
    icon: <Hourglass aria-hidden="true" />,
  },
};

// Static layout of the reference preview: the four statuses in one row.
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-row">
      <StatusBadge status="success">Live</StatusBadge>
      <StatusBadge status="warning">At risk</StatusBadge>
      <StatusBadge status="danger">Blocked</StatusBadge>
      <StatusBadge status="info">In review</StatusBadge>
    </div>
  ),
};
