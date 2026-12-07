import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { Disclosure, DisclosureGroup } from "./Disclosure.tsx";

const meta = {
  title: "Navigation/Disclosure",
  component: DisclosureGroup,
  args: {
    children: [
      <Disclosure
        key="audit"
        id="audit"
        title="What is included in a design system audit?"
      >
        A review of tokens, components and documentation, a contrast report for
        both themes and a prioritised list of fixes. Delivered in two weeks.
      </Disclosure>,
      <Disclosure
        key="codebase"
        id="codebase"
        title="Do you work with existing codebases?"
      >
        Yes. The audit starts from the code that ships, so the tokens match what
        the product renders.
      </Disclosure>,
      <Disclosure
        key="handover"
        id="handover"
        title="How do you hand over the work?"
      >
        A repository with the tokens, the components and their stories, and a
        short guide for the team.
      </Disclosure>,
    ],
  },
} satisfies Meta<typeof DisclosureGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). The hover story points a real pointer at the
// second trigger, and the focus story tabs onto the first trigger.
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const trigger = within(canvasElement).getByRole("button", {
    name: "Do you work with existing codebases?",
  });
  trigger.setAttribute("data-pointer-target", "");
  return userEvent.hover(trigger);
}
function focus() {
  return userEvent.tab();
}

export const Collapsed: Story = {};

export const Expanded: Story = {
  args: { defaultExpandedKeys: ["audit"] },
};

export const Hover: Story = {
  tags: ["pointer-hover"],
  play: hover,
};

export const Focus: Story = {
  play: focus,
};

// Several sections open at once, when the sections are independent.
export const Multiple: Story = {
  args: {
    allowsMultipleExpanded: true,
    defaultExpandedKeys: ["audit", "codebase"],
  },
};

// The reference preview: the first section open, the others collapsed.
export const Reference: Story = {
  parameters: { grid: true },
  args: { defaultExpandedKeys: ["audit"] },
};
