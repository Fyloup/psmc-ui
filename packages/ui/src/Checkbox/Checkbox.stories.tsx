import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { Checkbox, CheckboxGroup } from "./Checkbox.tsx";

const meta = {
  title: "Forms/Checkbox",
  component: Checkbox,
  args: { children: "Default" },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). The hover play marks the row
// with data-pointer-target so the visual suite places a real pointer over the same label.
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const row = within(canvasElement).getByText("Hover").closest("label");
  row?.setAttribute("data-pointer-target", "");
  return userEvent.hover(row as HTMLElement);
}
function focus() {
  return userEvent.tab();
}

export const Default: Story = {};

export const Hover: Story = {
  args: { children: "Hover" },
  tags: ["pointer-hover"],
  play: hover,
};

export const Focus: Story = {
  args: { children: "Focus" },
  play: focus,
};

export const Selected: Story = {
  args: { children: "Selected", defaultSelected: true },
};

export const Indeterminate: Story = {
  args: { children: "Indeterminate", isIndeterminate: true },
};

export const Invalid: Story = {
  args: { children: "Invalid", isInvalid: true },
};

export const Disabled: Story = {
  args: { children: "Disabled", isDisabled: true },
};

export const DisabledSelected: Story = {
  args: {
    children: "Disabled selected",
    isDisabled: true,
    defaultSelected: true,
  },
};

const stackItems = ["React", "TypeScript", "Django"];

export const GroupStack: StoryObj<typeof CheckboxGroup> = {
  render: () => (
    <CheckboxGroup
      label="Stack"
      description="Select all that apply."
      defaultValue={["react", "typescript", "disabled-selected"]}
    >
      <Checkbox value="react">React</Checkbox>
      <Checkbox value="typescript">TypeScript</Checkbox>
      <Checkbox value="django">Django</Checkbox>
      <Checkbox value="disabled" isDisabled>
        Disabled
      </Checkbox>
      <Checkbox value="disabled-selected" isDisabled>
        Disabled selected
      </Checkbox>
    </CheckboxGroup>
  ),
};

export const GroupRow: StoryObj<typeof CheckboxGroup> = {
  render: () => (
    <CheckboxGroup label="Formats" orientation="horizontal">
      {stackItems.map((item) => (
        <Checkbox key={item} value={item.toLowerCase()}>
          {item}
        </Checkbox>
      ))}
    </CheckboxGroup>
  ),
};

export const GroupOptional: StoryObj<typeof CheckboxGroup> = {
  render: () => (
    <CheckboxGroup label="Topics" isOptional>
      <Checkbox value="design">Design</Checkbox>
      <Checkbox value="code">Code</Checkbox>
    </CheckboxGroup>
  ),
};

export const GroupInvalid: StoryObj<typeof CheckboxGroup> = {
  render: () => (
    <CheckboxGroup
      label="Stack"
      isInvalid
      errorMessage="Choose at least one option."
    >
      <Checkbox value="react">React</Checkbox>
      <Checkbox value="typescript">TypeScript</Checkbox>
    </CheckboxGroup>
  ),
};

// Static layout of the reference preview: the states as a column, then the stack group.
export const Reference: StoryObj<typeof meta> = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-cols">
      <div className="psmc-ui-story-column">
        <p className="psmc-ui-story-caption">States</p>
        <div className="psmc-ui-story-list">
          <Checkbox>Default</Checkbox>
          <Checkbox isIndeterminate>Indeterminate</Checkbox>
          <Checkbox defaultSelected>Selected</Checkbox>
          <Checkbox isInvalid>Invalid</Checkbox>
        </div>
      </div>
      <CheckboxGroup
        label="Stack"
        description="Select all that apply."
        defaultValue={["react", "typescript", "disabled-selected"]}
      >
        <Checkbox value="react">React</Checkbox>
        <Checkbox value="typescript">TypeScript</Checkbox>
        <Checkbox value="django">Django</Checkbox>
        <Checkbox value="disabled" isDisabled>
          Disabled
        </Checkbox>
        <Checkbox value="disabled-selected" isDisabled>
          Disabled selected
        </Checkbox>
      </CheckboxGroup>
    </div>
  ),
};
