import { Calendar as CalendarIcon } from "@fyloup/psmc-icons";
import type { DateValue } from "@internationalized/date";
import type { ReactNode } from "react";
import {
  DatePicker as AriaDatePicker,
  type DatePickerProps as AriaDatePickerProps,
  DateRangePicker as AriaDateRangePicker,
  type DateRangePickerProps as AriaDateRangePickerProps,
  Button,
  DateInput,
  Dialog,
  Group,
} from "react-aria-components";
import { Calendar, RangeCalendar } from "../Calendar/Calendar.tsx";
import { renderSegment } from "../DateField/DateField.tsx";
import { Popover } from "../Popover/Popover.tsx";
import { joinClasses } from "../shared/classes.ts";
import {
  FieldDescription,
  FieldError,
  type FieldErrorMessage,
  FieldLabel,
} from "../shared/field/FieldParts.tsx";

// DatePicker and DateRangePicker are React Aria's components with the props unchanged (design.md P3, P5). The
// field is typed or picked: the segments take input without the popover, and the popover holds the Calendar (or the
// RangeCalendar). The visual props are label, description, errorMessage and isOptional.

export interface DatePickerProps<T extends DateValue>
  extends Omit<
    AriaDatePickerProps<T>,
    "children" | "label" | "description" | "errorMessage"
  > {
  /** The label, in the uppercase label style. */
  label?: ReactNode;
  /** Help text, linked to the field as its description. */
  description?: ReactNode;
  /** The error text, shown while the value is invalid. A string, or a function of the validation result. */
  errorMessage?: FieldErrorMessage;
  /** Appends "(optional)" to the label. Required fields show no asterisk. */
  isOptional?: boolean;
  className?: string;
}

export function DatePicker<T extends DateValue>(props: DatePickerProps<T>) {
  const {
    label,
    description,
    errorMessage,
    isOptional = false,
    className,
    ...rest
  } = props;
  return (
    <AriaDatePicker
      {...rest}
      className={joinClasses("psmc-ui-date-picker", className)}
    >
      {(state) => (
        <>
          {label ? (
            <FieldLabel isOptional={isOptional}>{label}</FieldLabel>
          ) : null}
          <Group
            className={joinClasses(
              "psmc-ui-field-control",
              "psmc-ui-date-picker__control",
              state.isOpen && "psmc-ui-date-picker__control--open",
            )}
            isDisabled={state.isDisabled}
            isInvalid={state.isInvalid}
          >
            <DateInput className="psmc-ui-date-picker__input">
              {renderSegment}
            </DateInput>
            <Button className="psmc-ui-field-button">
              <CalendarIcon aria-hidden="true" />
            </Button>
          </Group>
          {description ? (
            <FieldDescription>{description}</FieldDescription>
          ) : null}
          <FieldError message={errorMessage} />
          <Popover
            placement="bottom start"
            className="psmc-ui-date-picker__popover"
          >
            <Dialog
              className="psmc-ui-date-picker__dialog"
              aria-label={typeof label === "string" ? label : "Choose a date"}
            >
              <Calendar
                aria-label={typeof label === "string" ? label : "Choose a date"}
              />
            </Dialog>
          </Popover>
        </>
      )}
    </AriaDatePicker>
  );
}

export interface DateRangePickerProps<T extends DateValue>
  extends Omit<
    AriaDateRangePickerProps<T>,
    "children" | "label" | "description" | "errorMessage"
  > {
  /** The label, in the uppercase label style. */
  label?: ReactNode;
  /** Help text, linked to the field as its description. */
  description?: ReactNode;
  /** The error text, shown while the value is invalid. A string, or a function of the validation result. */
  errorMessage?: FieldErrorMessage;
  /** Appends "(optional)" to the label. Required fields show no asterisk. */
  isOptional?: boolean;
  className?: string;
}

// Two segment groups in one control, separated by an en dash (ink-subtle, space-2 each side).
export function DateRangePicker<T extends DateValue>(
  props: DateRangePickerProps<T>,
) {
  const {
    label,
    description,
    errorMessage,
    isOptional = false,
    className,
    ...rest
  } = props;
  const calendarLabel = typeof label === "string" ? label : "Choose a range";
  return (
    <AriaDateRangePicker
      {...rest}
      className={joinClasses("psmc-ui-date-picker", className)}
    >
      {(state) => (
        <>
          {label ? (
            <FieldLabel isOptional={isOptional}>{label}</FieldLabel>
          ) : null}
          <Group
            className={joinClasses(
              "psmc-ui-field-control",
              "psmc-ui-date-picker__control",
              state.isOpen && "psmc-ui-date-picker__control--open",
            )}
            isDisabled={state.isDisabled}
            isInvalid={state.isInvalid}
          >
            <DateInput slot="start" className="psmc-ui-date-picker__input">
              {renderSegment}
            </DateInput>
            <span aria-hidden="true" className="psmc-ui-date-picker__separator">
              –
            </span>
            <DateInput slot="end" className="psmc-ui-date-picker__input">
              {renderSegment}
            </DateInput>
            <Button className="psmc-ui-field-button">
              <CalendarIcon aria-hidden="true" />
            </Button>
          </Group>
          {description ? (
            <FieldDescription>{description}</FieldDescription>
          ) : null}
          <FieldError message={errorMessage} />
          <Popover
            placement="bottom start"
            className="psmc-ui-date-picker__popover"
          >
            <Dialog
              className="psmc-ui-date-picker__dialog"
              aria-label={calendarLabel}
            >
              <RangeCalendar aria-label={calendarLabel} />
            </Dialog>
          </Popover>
        </>
      )}
    </AriaDateRangePicker>
  );
}
