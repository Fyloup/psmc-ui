import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { ListBox, ListBoxItem, ListBoxSection } from "./ListBox.tsx";

const meta = {
  title: "Choice/ListBox",
  component: ListBox,
  args: { "aria-label": "Plan", selectionMode: "single" },
  render: (args) => (
    <ListBox {...args}>
      <ListBoxItem id="starter">Starter</ListBoxItem>
      <ListBoxItem id="studio">Studio</ListBoxItem>
      <ListBoxItem id="agency">Agency</ListBoxItem>
    </ListBox>
  ),
} satisfies Meta<typeof ListBox>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). The hover story points a real pointer at
// an option (marked with data-pointer-target), and the focus story tabs onto the list.
// The options appear once React Aria has built the collection, so the play function waits for them.
async function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const option = await within(canvasElement).findByRole("option", {
    name: "Studio",
  });
  option.setAttribute("data-pointer-target", "");
  return userEvent.hover(option);
}
function focus() {
  return userEvent.tab();
}

export const Default: Story = {
  args: { defaultSelectedKeys: ["studio"] },
};

export const Hover: Story = {
  tags: ["pointer-hover"],
  args: { defaultSelectedKeys: ["studio"] },
  play: hover,
};

export const Focus: Story = {
  args: { defaultSelectedKeys: ["studio"] },
  play: focus,
};

export const Multiple: Story = {
  args: {
    selectionMode: "multiple",
    defaultSelectedKeys: ["starter", "agency"],
  },
};

// Options with a second line: the description is the option's accessible description.
export const WithDescriptions: Story = {
  render: (args) => (
    <ListBox {...args}>
      <ListBoxSection title="Plan">
        <ListBoxItem id="starter" description="1 project, community support">
          Starter
        </ListBoxItem>
        <ListBoxItem id="studio" description="10 projects, email support">
          Studio
        </ListBoxItem>
        <ListBoxItem id="agency" description="Unlimited projects">
          Agency
        </ListBoxItem>
      </ListBoxSection>
      <ListBoxItem id="enterprise" description="Contact sales" isDisabled>
        Enterprise
      </ListBoxItem>
    </ListBox>
  ),
  args: { defaultSelectedKeys: ["studio"] },
};

// Two sections: an uppercase heading and a rule above the second section.
export const Sections: Story = {
  render: (args) => (
    <ListBox {...args}>
      <ListBoxSection title="Europe">
        <ListBoxItem id="belgium">Belgium</ListBoxItem>
        <ListBoxItem id="france">France</ListBoxItem>
      </ListBoxSection>
      <ListBoxSection title="Asia">
        <ListBoxItem id="japan">Japan</ListBoxItem>
        <ListBoxItem id="other" isDisabled>
          Other (unavailable)
        </ListBoxItem>
      </ListBoxSection>
    </ListBox>
  ),
  args: { "aria-label": "Country", defaultSelectedKeys: ["france"] },
};

// The reference preview: a panel with a heading, a selected option, a focused option and a disabled option.
export const Reference: Story = {
  parameters: { grid: true },
  render: (args) => (
    <ListBox {...args} aria-label="Plan">
      <ListBoxSection title="Plan">
        <ListBoxItem id="starter" description="1 project, community support">
          Starter
        </ListBoxItem>
        <ListBoxItem id="studio" description="10 projects, email support">
          Studio
        </ListBoxItem>
        <ListBoxItem id="agency" description="Unlimited projects">
          Agency
        </ListBoxItem>
        <ListBoxItem id="enterprise" description="Contact sales" isDisabled>
          Enterprise
        </ListBoxItem>
      </ListBoxSection>
    </ListBox>
  ),
  args: { selectionMode: "multiple", defaultSelectedKeys: ["studio"] },
};
