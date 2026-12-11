import type { ComponentProps, ReactNode } from "react";
import {
  DateField as AriaDateField,
  type DateFieldProps as AriaDateFieldProps,
  TimeField as AriaTimeField,
  type TimeFieldProps as AriaTimeFieldProps,
  DateInput,
  DateSegment,
  type DateValue,
  type TimeValue,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";
import {
  FieldDescription,
  FieldError,
  type FieldErrorMessage,
  FieldLabel,
} from "../shared/field/FieldParts.tsx";

// DateField and TimeField are React Aria's components with the props unchanged (design.md P4). Value, onChange,
// minValue, maxValue, isDateUnavailable and the rest use @internationalized/date values, as React Aria does. The
// visual props are label, description, errorMessage and isOptional, through the shared field parts.

type SegmentState = ComponentProps<typeof DateSegment>["segment"];

// Renders the segments in the order the locale gives. Literals (the "/" or ":" separators) are ink-subtle.
export function renderSegment(segment: SegmentState) {
  return (
    <DateSegment
      segment={segment}
      className={joinClasses(
        "psmc-ui-date-segment",
        segment.type === "literal" && "psmc-ui-date-segment--literal",
      )}
    />
  );
}

export interface DateFieldProps<T extends DateValue>
  extends Omit<
    AriaDateFieldProps<T>,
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

export function DateField<T extends DateValue>(props: DateFieldProps<T>) {
  const {
    label,
    description,
    errorMessage,
    isOptional = false,
    className,
    ...rest
  } = props;
  return (
    <AriaDateField
      {...rest}
      className={joinClasses("psmc-ui-date-field", className)}
    >
      {label ? <FieldLabel isOptional={isOptional}>{label}</FieldLabel> : null}
      <DateInput className="psmc-ui-field-control psmc-ui-date-field__control">
        {renderSegment}
      </DateInput>
      {description ? <FieldDescription>{description}</FieldDescription> : null}
      <FieldError message={errorMessage} />
    </AriaDateField>
  );
}

export interface TimeFieldProps<T extends TimeValue>
  extends Omit<
    AriaTimeFieldProps<T>,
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

// The same anatomy as DateField, with hours and minutes (and seconds when the granularity asks for them).
export function TimeField<T extends TimeValue>(props: TimeFieldProps<T>) {
  const {
    label,
    description,
    errorMessage,
    isOptional = false,
    className,
    ...rest
  } = props;
  return (
    <AriaTimeField
      {...rest}
      className={joinClasses("psmc-ui-date-field", className)}
    >
      {label ? <FieldLabel isOptional={isOptional}>{label}</FieldLabel> : null}
      <DateInput className="psmc-ui-field-control psmc-ui-date-field__control">
        {renderSegment}
      </DateInput>
      {description ? <FieldDescription>{description}</FieldDescription> : null}
      <FieldError message={errorMessage} />
    </AriaTimeField>
  );
}
