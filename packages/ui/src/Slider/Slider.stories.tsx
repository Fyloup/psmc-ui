import type { Meta, StoryObj } from "@storybook/react-vite";
import { I18nProvider } from "react-aria-components";
import { userEvent, within } from "storybook/test";
import { Slider } from "./Slider.tsx";

const meta = {
  title: "Forms/Slider",
  component: Slider,
  args: {
    label: "Budget",
    defaultValue: 8000,
    minValue: 0,
    maxValue: 20000,
    step: 500,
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
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). The hover story points a real pointer at
// the thumb (marked with data-pointer-target), and the focus story tabs onto the thumb.
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const thumb = within(canvasElement)
    .getByRole("slider")
    .closest(".psmc-ui-slider__thumb");
  thumb?.setAttribute("data-pointer-target", "");
  return userEvent.hover(thumb as HTMLElement);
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

// Two thumbs: the filled part sits between them.
export const Range: Story = {
  args: {
    label: "Price range",
    defaultValue: [200, 650],
    maxValue: 1000,
    step: 10,
    formatOptions: {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    },
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled",
    defaultValue: 0.3,
    minValue: 0,
    maxValue: 1,
    step: 0.01,
    formatOptions: { style: "percent" },
    isDisabled: true,
  },
};

// The reference preview: a single value in euros, a range, a percentage, and a disabled slider.
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-column">
      <Slider
        label="Budget"
        defaultValue={8000}
        minValue={0}
        maxValue={20000}
        step={500}
        formatOptions={{
          style: "currency",
          currency: "EUR",
          maximumFractionDigits: 0,
        }}
      />
      <Slider
        label="Price range"
        defaultValue={[200, 650]}
        minValue={0}
        maxValue={1000}
        step={10}
        formatOptions={{
          style: "currency",
          currency: "EUR",
          maximumFractionDigits: 0,
        }}
      />
      <Slider
        label="Opacity"
        defaultValue={0.6}
        minValue={0}
        maxValue={1}
        step={0.01}
        formatOptions={{ style: "percent" }}
      />
      <Slider
        label="Disabled"
        defaultValue={0.3}
        minValue={0}
        maxValue={1}
        step={0.01}
        formatOptions={{ style: "percent" }}
        isDisabled
      />
    </div>
  ),
};
