import { Time as ClockTime, parseDate } from "@internationalized/date";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, waitFor, within } from "storybook/test";
import { I18nProvider } from "../index.ts";
import { DateField, TimeField } from "./DateField.tsx";

// Today is 27 November 2026 in these stories (design.md P9). The field order follows the locale: fr-FR shows day,
// month, year, as the reference preview does.
const meta = {
  title: "Dates/DateField",
  component: DateField,
  args: { "aria-label": "Start date", label: "Start date" },
  decorators: [
    (Story) => (
      <I18nProvider locale="fr-FR">
        <Story />
      </I18nProvider>
    ),
  ],
} satisfies Meta<typeof DateField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { defaultValue: parseDate("2026-11-27") },
};

export const Empty: Story = {
  args: { label: "Birth date", "aria-label": "Birth date" },
};

// Keyboard focus on the month segment: the segment is brand-soft with brand-strong text.
export const Focus: Story = {
  args: { defaultValue: parseDate("2026-11-27") },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const segments = await waitFor(() =>
      within(canvasElement).getAllByRole("spinbutton"),
    );
    await userEvent.click(segments[1] as HTMLElement);
  },
};

export const Invalid: Story = {
  args: {
    label: "End date",
    "aria-label": "End date",
    defaultValue: parseDate("2026-12-31"),
    maxValue: parseDate("2026-12-01"),
    validationBehavior: "aria",
    errorMessage: "Enter a date on or before 1 December 2026.",
  },
};

export const Disabled: Story = {
  args: { defaultValue: parseDate("2026-11-27"), isDisabled: true },
};

export const TimeOfDay: Story = {
  render: () => (
    <I18nProvider locale="fr-FR">
      <TimeField
        aria-label="Time"
        label="Time"
        defaultValue={new ClockTime(9, 30)}
      />
    </I18nProvider>
  ),
};

// Static layout of the reference preview: a start date, an empty birth date, a time and an invalid end date.
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <I18nProvider locale="fr-FR">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-start",
          gap: "var(--psmc-ui-space-6)",
        }}
      >
        <DateField
          aria-label="Start date"
          label="Start date"
          defaultValue={parseDate("2026-11-27")}
        />
        <DateField aria-label="Birth date" label="Birth date" />
        <TimeField
          aria-label="Time"
          label="Time"
          defaultValue={new ClockTime(9, 30)}
        />
        <DateField
          aria-label="End date"
          label="End date"
          defaultValue={parseDate("2026-12-31")}
          maxValue={parseDate("2026-12-01")}
          validationBehavior="aria"
          errorMessage="Enter a valid date."
        />
      </div>
    </I18nProvider>
  ),
};
