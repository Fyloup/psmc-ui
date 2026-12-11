import { parseDate } from "@internationalized/date";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, waitFor, within } from "storybook/test";
import { I18nProvider } from "../index.ts";
import { Calendar, RangeCalendar } from "./Calendar.tsx";

// The fixed date of design.md P9: today is 27 November 2026 (the Playwright visual suite fixes the clock).
const FOCUSED = parseDate("2026-11-14");

const meta = {
  title: "Dates/Calendar",
  component: Calendar,
  args: { "aria-label": "Date", defaultFocusedValue: FOCUSED },
  decorators: [
    (Story) => (
      <I18nProvider locale="en-GB">
        <Story />
      </I18nProvider>
    ),
  ],
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

// Weekends are unavailable in the stories that show isDateUnavailable.
function isWeekend(date: { day: number; month: number; year: number }) {
  const day = new Date(date.year, date.month - 1, date.day).getDay();
  return day === 0 || day === 6;
}

export const Default: Story = {};

export const Selected: Story = {
  args: { defaultValue: parseDate("2026-11-18") },
};

// Hover is produced by a real pointer over a day (design.md D11). The play marks the day for the visual suite.
export const Hover: Story = {
  tags: ["pointer-hover"],
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const day = await waitFor(() => within(canvasElement).getByText("12"));
    const cell = day.closest<HTMLElement>(".psmc-ui-calendar__cell");
    cell?.setAttribute("data-pointer-target", "");
    await userEvent.hover(cell as HTMLElement);
  },
};

// Keyboard focus: Tab moves from the month buttons to the focused day.
export const Focus: Story = {
  play: async () => {
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
  },
};

export const Unavailable: Story = {
  args: { isDateUnavailable: isWeekend },
};

export const Range: Story = {
  render: () => (
    <I18nProvider locale="en-GB">
      <RangeCalendar
        aria-label="Stay"
        defaultFocusedValue={FOCUSED}
        value={{ start: parseDate("2026-11-10"), end: parseDate("2026-11-14") }}
      />
    </I18nProvider>
  ),
};

// The band runs towards the inside of the range, so it flips under dir="rtl".
export const RangeRtl: Story = {
  render: () => (
    <I18nProvider locale="ar-SA">
      <div dir="rtl">
        <RangeCalendar
          aria-label="Stay"
          defaultFocusedValue={FOCUSED}
          value={{
            start: parseDate("2026-11-10"),
            end: parseDate("2026-11-14"),
          }}
        />
      </div>
    </I18nProvider>
  ),
};

export const TwoMonths: Story = {
  render: () => (
    <I18nProvider locale="en-GB">
      <RangeCalendar
        aria-label="Stay"
        defaultFocusedValue={FOCUSED}
        visibleDuration={{ months: 2 }}
        value={{ start: parseDate("2026-11-10"), end: parseDate("2026-11-14") }}
      />
    </I18nProvider>
  ),
};

// Static layout of the reference preview: a single month on a surface-raised panel, 18 November selected, weekends
// unavailable and today (27 November) ringed. The preview's range is in the Range story.
export const Reference: Story = {
  parameters: { grid: true },
  args: {
    defaultValue: parseDate("2026-11-18"),
    isDateUnavailable: isWeekend,
  },
  render: (args) => (
    <I18nProvider locale="en-GB">
      <div
        style={{
          display: "inline-block",
          padding: "var(--psmc-ui-space-4)",
          background: "var(--psmc-ui-surface-raised)",
          borderRadius: "var(--psmc-ui-radius-lg)",
        }}
      >
        <Calendar {...args} aria-label="Date" />
      </div>
    </I18nProvider>
  ),
};
