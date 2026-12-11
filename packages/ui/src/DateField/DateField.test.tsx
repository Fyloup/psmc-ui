import { parseDate, Time } from "@internationalized/date";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { Button, Form, I18nProvider } from "../index.ts";
import { DateField, TimeField } from "./DateField.tsx";

function segmentTexts(container: HTMLElement): string[] {
  return [...container.querySelectorAll('[role="spinbutton"]')].map(
    (segment) => segment.textContent ?? "",
  );
}

describe("DateField", () => {
  it("orders the segments day, month, year in fr-FR", () => {
    const { container } = render(
      <I18nProvider locale="fr-FR">
        <DateField aria-label="Date" defaultValue={parseDate("2026-11-27")} />
      </I18nProvider>,
    );
    expect(segmentTexts(container)).toEqual(["27", "11", "2026"]);
  });

  it("orders the segments month, day, year in en-US", () => {
    const { container } = render(
      <I18nProvider locale="en-US">
        <DateField aria-label="Date" defaultValue={parseDate("2026-11-27")} />
      </I18nProvider>,
    );
    expect(segmentTexts(container)).toEqual(["11", "27", "2026"]);
  });

  it("moves focus to the next segment after a full day is typed", async () => {
    render(
      <I18nProvider locale="fr-FR">
        <DateField aria-label="Date" />
      </I18nProvider>,
    );
    const [day, month] = screen.getAllByRole("spinbutton");
    day!.focus();
    await userEvent.keyboard("27");
    expect(day).toHaveTextContent("27");
    expect(month).toHaveFocus();
  });

  it("changes a segment with the arrow keys", async () => {
    const { container } = render(
      <I18nProvider locale="fr-FR">
        <DateField aria-label="Date" defaultValue={parseDate("2026-11-27")} />
      </I18nProvider>,
    );
    const month = screen.getAllByRole("spinbutton")[1]!;
    month.focus();
    await keyboard.press("{ArrowUp}");
    expect(segmentTexts(container)[1]).toBe("12");
  });

  it("is invalid with its message when the value is after maxValue", () => {
    const { container } = render(
      <DateField
        aria-label="Deadline"
        label="Deadline"
        validationBehavior="aria"
        maxValue={parseDate("2026-12-01")}
        defaultValue={parseDate("2026-12-31")}
        errorMessage="Choose a date on or before 1 December 2026"
      />,
    );
    expect(
      container.querySelector(".psmc-ui-date-field__control"),
    ).toHaveAttribute("data-invalid");
    expect(
      screen.getByText("Choose a date on or before 1 December 2026"),
    ).toBeInTheDocument();
  });

  it("submits a required DateField with the other fields of a Form", async () => {
    const onSubmit = (event: {
      preventDefault: () => void;
      currentTarget: HTMLFormElement;
    }) => {
      event.preventDefault();
      submitted.push(new FormData(event.currentTarget).get("start"));
    };
    const submitted: unknown[] = [];
    render(
      <Form onSubmit={onSubmit}>
        <DateField
          name="start"
          label="Start"
          isRequired
          defaultValue={parseDate("2026-11-27")}
        />
        <Button type="submit">Save</Button>
      </Form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(submitted).toEqual(["2026-11-27"]);
  });

  it("shows hours and minutes in a TimeField", () => {
    const { container } = render(
      <I18nProvider locale="fr-FR">
        <TimeField
          aria-label="Time"
          label="Start time"
          defaultValue={new Time(9, 30)}
        />
      </I18nProvider>,
    );
    expect(segmentTexts(container)).toEqual(["9", "30"]);
  });

  it("disables every segment when isDisabled is set", () => {
    const { container } = render(
      <DateField
        aria-label="Date"
        defaultValue={parseDate("2026-11-27")}
        isDisabled
      />,
    );
    expect(
      container.querySelector(".psmc-ui-date-field__control"),
    ).toHaveAttribute("data-disabled");
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(theme, <DateField aria-label="Date" label="Date" />);
    expect(screen.getByText("Date")).toBeInTheDocument();
    resetTheme();
  });

  it.each(THEMES)(
    "has no axe violations under data-theme=%s",
    async (theme) => {
      const { container } = renderInTheme(
        theme,
        <DateField
          aria-label="Deadline"
          label="Deadline"
          maxValue={parseDate("2026-12-01")}
          defaultValue={parseDate("2026-12-31")}
          errorMessage="Too late"
        />,
      );
      await expectNoAxeViolations(container);
      resetTheme();
    },
  );
});
