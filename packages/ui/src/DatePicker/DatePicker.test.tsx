import { parseDate } from "@internationalized/date";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { I18nProvider } from "../index.ts";
import { DatePicker, DateRangePicker } from "./DatePicker.tsx";

// Design.md P9: today is 27 November 2026 in every calendar test.
beforeEach(() => {
  vi.setSystemTime(new Date(2026, 10, 27, 12));
});
afterEach(() => {
  vi.useRealTimers();
});

function dayCell(day: number): HTMLElement {
  const cells = [
    ...document.querySelectorAll<HTMLElement>(
      ".psmc-ui-calendar__cell:not([data-outside-month])",
    ),
  ];
  const cell = cells.find(
    (candidate) =>
      candidate.querySelector(".psmc-ui-calendar__day")?.textContent ===
      String(day),
  );
  if (!cell) throw new Error(`no day ${day}`);
  return cell;
}

function openButton(): HTMLElement {
  return screen.getByRole("button", { name: /calendar/i });
}

describe("DatePicker", () => {
  it("accepts a typed date without opening the popover", async () => {
    const onChange = vi.fn();
    render(
      <I18nProvider locale="fr-FR">
        <DatePicker aria-label="Date" label="Date" onChange={onChange} />
      </I18nProvider>,
    );
    const [day, month, year] = screen.getAllByRole("spinbutton");
    day!.focus();
    await userEvent.keyboard("27");
    await userEvent.keyboard("11");
    await userEvent.keyboard("2026");
    expect(onChange).toHaveBeenLastCalledWith(parseDate("2026-11-27"));
    expect(month).toHaveTextContent("11");
    expect(year).toHaveTextContent("2026");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("opens the calendar, picks a day, closes and returns focus to the field", async () => {
    const onChange = vi.fn();
    render(
      <DatePicker
        aria-label="Date"
        label="Date"
        defaultValue={parseDate("2026-11-14")}
        onChange={onChange}
      />,
    );
    await userEvent.click(openButton());
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await userEvent.click(dayCell(18));
    expect(onChange).toHaveBeenLastCalledWith(parseDate("2026-11-18"));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(openButton()).toHaveFocus();
  });

  it("picks a range in a DateRangePicker", async () => {
    const onChange = vi.fn();
    render(
      <DateRangePicker aria-label="Stay" label="Stay" onChange={onChange} />,
    );
    await userEvent.click(openButton());
    await userEvent.click(dayCell(10));
    await userEvent.click(dayCell(14));
    expect(onChange).toHaveBeenLastCalledWith({
      start: parseDate("2026-11-10"),
      end: parseDate("2026-11-14"),
    });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("shows the separator between the two groups of a DateRangePicker", () => {
    const { container } = render(
      <DateRangePicker aria-label="Stay" label="Stay" />,
    );
    const separator = container.querySelector(
      ".psmc-ui-date-picker__separator",
    );
    expect(separator).toHaveTextContent("–");
    expect(separator).toHaveAttribute("aria-hidden", "true");
  });

  it("is invalid with its message, and disabled", () => {
    const { container, unmount } = render(
      <DatePicker
        aria-label="Deadline"
        label="Deadline"
        validationBehavior="aria"
        maxValue={parseDate("2026-12-01")}
        defaultValue={parseDate("2026-12-31")}
        errorMessage="Choose a date on or before 1 December 2026"
      />,
    );
    expect(
      container.querySelector(".psmc-ui-date-picker__control"),
    ).toHaveAttribute("data-invalid");
    expect(
      screen.getByText("Choose a date on or before 1 December 2026"),
    ).toBeInTheDocument();
    unmount();
    const disabled = render(
      <DatePicker
        aria-label="Date"
        label="Date"
        isDisabled
        defaultValue={parseDate("2026-11-27")}
      />,
    );
    expect(
      disabled.container.querySelector(".psmc-ui-date-picker__control"),
    ).toHaveAttribute("data-disabled");
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(theme, <DatePicker aria-label="Date" label="Date" />);
    expect(screen.getByText("Date")).toBeInTheDocument();
    resetTheme();
  });

  it.each(THEMES)(
    "has no axe violations with the popover open under data-theme=%s",
    async (theme) => {
      renderInTheme(
        theme,
        <DatePicker
          aria-label="Date"
          label="Date"
          defaultValue={parseDate("2026-11-14")}
          isOpen
        />,
      );
      await expectNoAxeViolations(document.body);
      resetTheme();
    },
  );
});

describe("DateRangePicker", () => {
  it("has no axe violations with the range popover open", async () => {
    renderInTheme(
      "light",
      <DateRangePicker
        aria-label="Stay"
        label="Stay"
        isOpen
        defaultValue={{
          start: parseDate("2026-11-10"),
          end: parseDate("2026-11-14"),
        }}
      />,
    );
    await expectNoAxeViolations(document.body);
    resetTheme();
  });
});
