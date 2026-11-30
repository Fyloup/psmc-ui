import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionLabel } from "./SectionLabel.tsx";

const meta = {
  title: "Content/SectionLabel",
  component: SectionLabel,
  args: { children: "Selected work" },
} satisfies Meta<typeof SectionLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Level3: Story = { args: { as: "h3" } };

export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-stack">
      <SectionLabel>Work</SectionLabel>
    </div>
  ),
};
