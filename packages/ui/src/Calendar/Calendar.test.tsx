import { getLocalTimeZone, parseDate, today } from "@internationalized/date";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { I18nProvider } from "../index.ts";
import { Calendar, RangeCalendar } from "./Calendar.tsx";

// Design.md P9: "today" is 27 November 2026 in every calendar test.
beforeEach(() => {
  vi.setSystemTime(new Date(2026, 10, 27, 12));
});
afterEach(() => {
  vi.useRealTimers();
});

function isWeekend(date: {
  calendar: unknown;
  day: number;
  month: number;
  year: number;
}) {
  const day = new Date(date.year, date.month - 1, date.day).getDay();
  return day === 0 || day === 6;
}

// The day button inside a grid cell: React Aria renders the cell as a button in a gridcell, and its data
// attributes (data-today, data-selected and the rest) are on the button.
// Days of the previous or next month can share a number, so outside-month cells are skipped.
function dayCell(container: HTMLElement, day: number): HTMLElement {
  const cells = container.querySelectorAll<HTMLElement>(
    ".psmc-ui-calendar__cell:not([data-outside-month])",
  );
  const cell = [...cells].find(
    (candidate) =>
      candidate.querySelector(".psmc-ui-calendar__day")?.textContent ===
      String(day),
  );
  if (!cell) throw new Error(`no day ${day}`);
  return cell;
}

describe("Calendar", () => {
  it("shows the month and the weekday names, and today is ringed", () => {
    vi.setSystemTime(new Date(2026, 10, 27, 12));
    const { container } = render(
      <I18nProvider locale="en-GB">
        <Calendar
          aria-label="Date"
          defaultFocusedValue={parseDate("2026-11-14")}
        />
      </I18nProvider>,
    );
    expect(screen.getByRole("heading")).toHaveTextContent("November 2026");
    expect(
      container.querySelectorAll(".psmc-ui-calendar__weekday"),
    ).toHaveLength(7);
    expect(dayCell(container, 27)).toHaveAttribute("data-today", "true");
    expect(dayCell(container, 27).getAttribute("aria-label")).toContain(
      "Today",
    );
  });

  it("moves focus between days with the arrow keys", async () => {
    const { container } = render(
      <Calendar
        aria-label="Date"
        defaultFocusedValue={parseDate("2026-11-14")}
      />,
    );
    // Tab passes the two month buttons before the grid, which takes focus on the focused day.
    await keyboard.tab();
    await keyboard.tab();
    await keyboard.tab();
    expect(dayCell(container, 14)).toHaveFocus();
    await keyboard.press("{ArrowRight}");
    expect(dayCell(container, 15)).toHaveFocus();
    await keyboard.press("{ArrowDown}");
    expect(dayCell(container, 22)).toHaveFocus();
  });

  it("moves to the next and previous month with the buttons", async () => {
    render(
      <Calendar
        aria-label="Date"
        defaultFocusedValue={parseDate("2026-11-14")}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Next month" }));
    expect(screen.getByRole("heading")).toHaveTextContent("December 2026");
    await userEvent.click(
      screen.getByRole("button", { name: "Previous month" }),
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Previous month" }),
    );
    expect(screen.getByRole("heading")).toHaveTextContent("October 2026");
  });

  it("selects a day when it is pressed", async () => {
    const onChange = vi.fn();
    const { container } = render(
      <Calendar
        aria-label="Date"
        defaultFocusedValue={parseDate("2026-11-14")}
        onChange={onChange}
      />,
    );
    await userEvent.click(dayCell(container, 18));
    expect(onChange).toHaveBeenCalledWith(parseDate("2026-11-18"));
    expect(dayCell(container, 18)).toHaveAttribute("data-selected", "true");
  });

  it("does not select a day that isDateUnavailable marks", async () => {
    const onChange = vi.fn();
    const { container } = render(
      <Calendar
        aria-label="Date"
        defaultFocusedValue={parseDate("2026-11-14")}
        isDateUnavailable={isWeekend}
        onChange={onChange}
      />,
    );
    expect(dayCell(container, 21)).toHaveAttribute("data-unavailable", "true");
    await userEvent.click(dayCell(container, 21));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("selects a range with two presses in a RangeCalendar", async () => {
    const onChange = vi.fn();
    const { container } = render(
      <RangeCalendar
        aria-label="Stay"
        defaultFocusedValue={parseDate("2026-11-14")}
        onChange={onChange}
      />,
    );
    await userEvent.click(dayCell(container, 10));
    await userEvent.click(dayCell(container, 14));
    expect(onChange).toHaveBeenLastCalledWith({
      start: parseDate("2026-11-10"),
      end: parseDate("2026-11-14"),
    });
    expect(dayCell(container, 10)).toHaveAttribute(
      "data-selection-start",
      "true",
    );
    expect(dayCell(container, 12)).toHaveAttribute("data-selected", "true");
    expect(dayCell(container, 14)).toHaveAttribute(
      "data-selection-end",
      "true",
    );
  });

  it("shows two months side by side", () => {
    const { container } = render(
      <RangeCalendar
        aria-label="Stay"
        defaultFocusedValue={parseDate("2026-11-14")}
        visibleDuration={{ months: 2 }}
      />,
    );
    expect(container.querySelectorAll(".psmc-ui-calendar__grid")).toHaveLength(
      2,
    );
    expect(container.querySelector(".psmc-ui-calendar__months")).not.toBeNull();
  });

  it("renders in an RTL locale", () => {
    render(
      <I18nProvider locale="ar-SA">
        <div dir="rtl">
          <RangeCalendar
            aria-label="Stay"
            defaultFocusedValue={parseDate("2026-11-14")}
          />
        </div>
      </I18nProvider>,
    );
    expect(screen.getByRole("grid")).toBeInTheDocument();
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(
      theme,
      <Calendar
        aria-label="Date"
        defaultFocusedValue={parseDate("2026-11-14")}
      />,
    );
    expect(screen.getByRole("grid")).toBeInTheDocument();
    resetTheme();
  });

  it.each(THEMES)(
    "has no axe violations under data-theme=%s",
    async (theme) => {
      const { container } = renderInTheme(
        theme,
        <RangeCalendar
          aria-label="Stay"
          defaultFocusedValue={parseDate("2026-11-14")}
          visibleDuration={{ months: 2 }}
          value={{
            start: parseDate("2026-11-10"),
            end: parseDate("2026-11-14"),
          }}
        />,
      );
      await expectNoAxeViolations(container);
      resetTheme();
    },
  );

  it("uses the fixed today of the design reference", () => {
    expect(today(getLocalTimeZone()).toString()).toBe("2026-11-27");
  });
});
