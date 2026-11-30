import { Check } from "@<owner>/psmc-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { TechTag } from "./TechTag.tsx";

const meta = {
  title: "Content/TechTag",
  component: TechTag,
  args: { children: "React" },
} satisfies Meta<typeof TechTag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIcon: Story = {
  args: { icon: <Check aria-hidden="true" /> },
};

export const Group: Story = {
  render: () => (
    <div className="psmc-ui-story-row">
      <TechTag>React</TechTag>
      <TechTag>TypeScript</TechTag>
      <TechTag>React Aria</TechTag>
    </div>
  ),
};

export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-row psmc-ui-story-chips">
      {[
        "React",
        "TypeScript",
        "React Aria",
        "TanStack Query",
        "Django",
        "Vitest",
        "Docker",
      ].map((tag) => (
        <TechTag key={tag}>{tag}</TechTag>
      ))}
    </div>
  ),
};
