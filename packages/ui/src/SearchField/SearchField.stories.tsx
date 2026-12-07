import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { SearchField } from "./SearchField.tsx";

const meta = {
  title: "Forms/SearchField",
  component: SearchField,
  args: { label: "Search", placeholder: "Search projects" },
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). The hover story marks the control box
// with data-pointer-target so the visual suite places a real pointer over it.
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const input = within(canvasElement).getByRole("searchbox");
  input.setAttribute("data-pointer-target", "");
  return userEvent.hover(input);
}
function focus() {
  return userEvent.tab();
}

export const Default: Story = {};

export const Filled: Story = {
  args: { defaultValue: "design system" },
};

export const Hover: Story = {
  tags: ["pointer-hover"],
  play: hover,
};

export const Focus: Story = {
  args: { defaultValue: "design system" },
  play: focus,
};

export const WithoutLabel: Story = {
  args: { label: undefined, "aria-label": "Search projects" },
};

export const Invalid: Story = {
  args: {
    label: "Search",
    defaultValue: "a",
    isInvalid: true,
    errorMessage: "Use at least 3 characters.",
  },
};

export const Disabled: Story = {
  args: { isDisabled: true, defaultValue: "design system" },
};

// The reference preview: an empty field with its placeholder, and a field with text and the clear button.
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-cols">
      <SearchField label="Search" placeholder="Search projects" />
      <SearchField label="Search" defaultValue="design system" />
    </div>
  ),
};
