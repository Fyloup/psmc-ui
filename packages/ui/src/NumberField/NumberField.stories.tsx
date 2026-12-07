import type { Meta, StoryObj } from "@storybook/react-vite";
import { I18nProvider } from "react-aria-components";
import { userEvent, within } from "storybook/test";
import { NumberField } from "./NumberField.tsx";

const meta = {
  title: "Forms/NumberField",
  component: NumberField,
  args: { label: "Guests", defaultValue: 4 },
} satisfies Meta<typeof NumberField>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). The hover story marks the input with
// data-pointer-target so the visual suite places a real pointer over the control box.
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const input = within(canvasElement).getByRole("textbox");
  input.setAttribute("data-pointer-target", "");
  return userEvent.hover(input);
}
function focus() {
  return userEvent.tab();
}

export const Default: Story = {};

export const Hover: Story = {
  tags: ["pointer-hover"],
  play: hover,
};

export const Focus: Story = {
  play: focus,
};

// formatOptions carries the unit. The label names the field only. The I18nProvider sets the locale.
export const Currency: Story = {
  args: {
    label: "Budget",
    defaultValue: 12500,
    formatOptions: {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    },
  },
  decorators: [
    (Story) => (
      <I18nProvider locale="fr-FR">
        <Story />
      </I18nProvider>
    ),
  ],
};

// The increment button is disabled at maxValue and drawn in line-strong.
export const AtMaximum: Story = {
  args: { label: "Rooms", defaultValue: 5, maxValue: 5 },
};

// The decrement button is disabled at minValue, with a description that says why.
export const AtMinimum: Story = {
  args: {
    label: "Discount",
    defaultValue: 0,
    minValue: 0,
    maxValue: 50,
    formatOptions: { style: "percent" },
    description: "Minimum reached.",
  },
};

export const Invalid: Story = {
  args: {
    label: "Guests",
    defaultValue: 40,
    maxValue: 20,
    isInvalid: true,
    errorMessage: "Enter at most 20 guests.",
  },
};

export const Disabled: Story = {
  args: { isDisabled: true },
};

// The reference preview: three short fields, with a currency, a percentage and a bound.
export const Reference: Story = {
  parameters: { grid: true },
  decorators: [
    (Story) => (
      <I18nProvider locale="fr-FR">
        <Story />
      </I18nProvider>
    ),
  ],
  render: () => (
    <div className="psmc-ui-story-cols">
      <NumberField label="Guests" defaultValue={4} />
      <NumberField
        label="Budget"
        defaultValue={12500}
        formatOptions={{
          style: "currency",
          currency: "EUR",
          maximumFractionDigits: 0,
        }}
      />
      <NumberField
        label="Discount"
        defaultValue={0}
        minValue={0}
        maxValue={50}
        formatOptions={{ style: "percent" }}
        description="Minimum reached."
      />
    </div>
  ),
};
