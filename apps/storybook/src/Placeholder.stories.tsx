import type { Meta, StoryObj } from "@storybook/react-vite";

function Placeholder() {
  return (
    <p className="psmc-ui-text-body">
      Storybook is running. Components arrive with the Phase 1 stories.
    </p>
  );
}

const meta = {
  title: "Foundations/Placeholder",
  component: Placeholder,
} satisfies Meta<typeof Placeholder>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
