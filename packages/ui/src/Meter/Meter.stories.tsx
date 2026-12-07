import type { Meta, StoryObj } from "@storybook/react-vite";
import { Meter } from "./Meter.tsx";

const meta = {
  title: "Status/Meter",
  component: Meter,
  args: {
    label: "Storage",
    value: 42,
    maxValue: 100,
    valueLabel: "4.2 of 10 GB",
  },
} satisfies Meta<typeof Meter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Success: Story = {
  args: {
    label: "Profile complete",
    value: 90,
    valueLabel: "90 %",
    tone: "success",
  },
};

export const Warning: Story = {
  args: {
    label: "Monthly quota",
    value: 82,
    valueLabel: "82 %",
    tone: "warning",
  },
};

// The value is over the limit: the fill and the value text are danger.
export const Danger: Story = {
  args: {
    label: "Seats",
    value: 10,
    maxValue: 10,
    valueLabel: "11 of 10",
    tone: "danger",
  },
};

// The reference preview: brand, success, warning and danger meters in one column.
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-column">
      <Meter label="Storage" value={42} valueLabel="4.2 of 10 GB" />
      <Meter
        label="Profile complete"
        value={90}
        valueLabel="90 %"
        tone="success"
      />
      <Meter
        label="Monthly quota"
        value={82}
        valueLabel="82 %"
        tone="warning"
      />
      <Meter
        label="Seats"
        value={10}
        maxValue={10}
        valueLabel="11 of 10"
        tone="danger"
      />
    </div>
  ),
};
