import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProgressBar } from "./ProgressBar.tsx";

const meta = {
  title: "Status/ProgressBar",
  component: ProgressBar,
  args: { label: "Uploading cv-2026.pdf", value: 64 },
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

// A known value, shown as a percentage.
export const Determinate: Story = {};

// A count in place of the percentage.
export const WithValueLabel: Story = {
  args: {
    label: "Importing projects",
    value: 3,
    maxValue: 8,
    valueLabel: "3 of 8",
  },
};

// No value is known: a 30% segment moves along the track. Captures run with the animation disabled.
export const Indeterminate: Story = {
  args: { label: "Loading", isIndeterminate: true, value: undefined },
};

// The reference preview: two determinate bars and one indeterminate bar.
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-column">
      <ProgressBar label="Uploading cv-2026.pdf" value={64} />
      <ProgressBar
        label="Importing projects"
        value={3}
        maxValue={8}
        valueLabel="3 of 8"
      />
      <ProgressBar label="Loading" isIndeterminate />
    </div>
  ),
};
