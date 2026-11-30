import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { Radio, RadioGroup } from "./RadioGroup.tsx";

const meta = {
  title: "Forms/RadioGroup",
  component: RadioGroup,
  args: {
    label: "Contract",
    defaultValue: "full-time",
    children: [
      <Radio key="full-time" value="full-time">
        Full time
      </Radio>,
      <Radio key="freelance" value="freelance">
        Freelance
      </Radio>,
      <Radio key="part-time" value="part-time">
        Part time
      </Radio>,
    ],
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). The hover play marks the option
// with data-pointer-target so the visual suite places a real pointer over the same label.
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const row = within(canvasElement).getByText("Freelance").closest("label");
  row?.setAttribute("data-pointer-target", "");
  return userEvent.hover(row as HTMLElement);
}
function focus() {
  return userEvent.tab();
}

export const Default: Story = {};

export const Hover: Story = {
  args: { defaultValue: "part-time" },
  tags: ["pointer-hover"],
  play: hover,
};

export const Focus: Story = {
  args: { defaultValue: "full-time" },
  play: focus,
};

export const Horizontal: Story = {
  args: {
    label: "Availability",
    orientation: "horizontal",
    defaultValue: "one-month",
    children: [
      <Radio key="now" value="now">
        Now
      </Radio>,
      <Radio key="one-month" value="one-month">
        1 month
      </Radio>,
      <Radio key="three-months" value="three-months">
        3 months
      </Radio>,
    ],
  },
};

export const Invalid: Story = {
  args: {
    label: "Availability",
    orientation: "horizontal",
    isInvalid: true,
    errorMessage: "Choose an availability.",
    children: [
      <Radio key="now" value="now">
        Now
      </Radio>,
      <Radio key="one-month" value="one-month">
        1 month
      </Radio>,
    ],
  },
};

export const Optional: Story = {
  args: { label: "Referral", isOptional: true, defaultValue: undefined },
};

// The option states side by side: unselected, selected and disabled (a radio is always in a group).
export const OptionStates: Story = {
  args: {
    label: "States",
    defaultValue: "selected",
    children: [
      <Radio key="default" value="default">
        Default
      </Radio>,
      <Radio key="selected" value="selected">
        Selected
      </Radio>,
      <Radio key="disabled" value="disabled" isDisabled>
        Disabled
      </Radio>,
    ],
  },
};

// Static layout of the reference preview: the contract options stacked, the availability row with its
// error. The hover and focus options are the dedicated stories (design.md D11).
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-cols">
      <RadioGroup label="Contract" defaultValue="full-time">
        <Radio value="full-time">Full time</Radio>
        <Radio value="freelance">Freelance</Radio>
        <Radio value="part-time">Part time</Radio>
        <Radio value="internship" isDisabled>
          Internship (closed)
        </Radio>
      </RadioGroup>
      <RadioGroup
        label="Availability"
        orientation="horizontal"
        isInvalid
        errorMessage="Choose an availability."
        defaultValue="one-month"
      >
        <Radio value="now">Now</Radio>
        <Radio value="one-month">1 month</Radio>
        <Radio value="three-months">3 months</Radio>
      </RadioGroup>
    </div>
  ),
};
