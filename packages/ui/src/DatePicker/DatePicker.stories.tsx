import { parseDate } from "@internationalized/date";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { I18nProvider } from "../index.ts";
import { DatePicker, DateRangePicker } from "./DatePicker.tsx";

// Today is 27 November 2026 in these stories (design.md P9): the Playwright visual suite fixes the clock.
const meta = {
  title: "Dates/DatePicker",
  component: DatePicker,
  args: { "aria-label": "Start date", label: "Start date" },
  decorators: [
    (Story) => (
      <I18nProvider locale="fr-FR">
        <Story />
      </I18nProvider>
    ),
  ],
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { defaultValue: parseDate("2026-11-27") },
};

export const Empty: Story = {};

// The popover is open: the field border is brand-strong and the Calendar shows the value.
export const Open: Story = {
  args: { defaultValue: parseDate("2026-11-27"), isOpen: true },
};

export const Invalid: Story = {
  args: {
    defaultValue: parseDate("2026-12-31"),
    maxValue: parseDate("2026-12-01"),
    validationBehavior: "aria",
    errorMessage: "Choose a date on or before 1 December 2026",
  },
};

export const Disabled: Story = {
  args: { defaultValue: parseDate("2026-11-27"), isDisabled: true },
};

export const RangeClosed: Story = {
  render: () => (
    <I18nProvider locale="fr-FR">
      <DateRangePicker
        aria-label="Stay"
        label="Stay"
        defaultValue={{
          start: parseDate("2026-11-10"),
          end: parseDate("2026-11-14"),
        }}
      />
    </I18nProvider>
  ),
};

export const RangeOpen: Story = {
  render: () => (
    <I18nProvider locale="fr-FR">
      <DateRangePicker
        aria-label="Stay"
        label="Stay"
        isOpen
        defaultValue={{
          start: parseDate("2026-11-10"),
          end: parseDate("2026-11-14"),
        }}
      />
    </I18nProvider>
  ),
};

// Static layout of the reference preview: the open field with 27 November, in the French format.
export const Reference: Story = {
  parameters: { grid: true },
  args: { defaultValue: parseDate("2026-11-27"), isOpen: true },
};
