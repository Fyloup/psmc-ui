import { Minus, Plus } from "@fyloup/psmc-icons";
import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  NumberField as AriaNumberField,
  type NumberFieldProps as AriaNumberFieldProps,
  Button,
  composeRenderProps,
  Group,
  Input,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";
import {
  FieldDescription,
  FieldError,
  type FieldErrorMessage,
  FieldLabel,
} from "../shared/field/FieldParts.tsx";

// The NumberField props are the React Aria props, unchanged (formatOptions, minValue, maxValue, step and
// the rest). label, description, errorMessage, isOptional and placeholder are visual. Units belong in
// formatOptions (for example a currency), never in the label (design.md D10, reference README).
export interface NumberFieldProps
  extends Omit<
    AriaNumberFieldProps,
    "children" | "label" | "description" | "errorMessage"
  > {
  /** The label, in the uppercase label style. Write the unit in formatOptions, not here. */
  label?: ReactNode;
  /** Help text, linked to the input as its description. */
  description?: ReactNode;
  /** The error text, shown while the field is invalid. A string, or a function of the validation result. */
  errorMessage?: FieldErrorMessage;
  /** Appends "(optional)" to the label. Required fields show no asterisk. */
  isOptional?: boolean;
  /** The placeholder text, shown while the input is empty. */
  placeholder?: string;
}

// A number input with a divider and two field buttons, Minus and Plus (reference .psmc-field-btn).
// React Aria steps the value with the buttons and the arrow keys, and disables a button at its bound.
// The value is formatted by formatOptions and the locale of the I18nProvider, with tabular numerals.
export const NumberField = forwardRef(function NumberField(
  props: NumberFieldProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const {
    label,
    description,
    errorMessage,
    isOptional = false,
    placeholder,
    className,
    ...rest
  } = props;
  return (
    <AriaNumberField
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-number-field", custom),
      )}
    >
      {(state) => (
        <>
          {label ? (
            <FieldLabel isOptional={isOptional}>{label}</FieldLabel>
          ) : null}
          <Group
            className="psmc-ui-field-control psmc-ui-number-field__control"
            isDisabled={state.isDisabled}
            isInvalid={state.isInvalid}
          >
            <Input
              className="psmc-ui-number-field__input"
              placeholder={placeholder}
            />
            <Button slot="decrement" className="psmc-ui-field-button">
              <Minus aria-hidden="true" />
            </Button>
            <span aria-hidden="true" className="psmc-ui-field-divider" />
            <Button slot="increment" className="psmc-ui-field-button">
              <Plus aria-hidden="true" />
            </Button>
          </Group>
          {description ? (
            <FieldDescription>{description}</FieldDescription>
          ) : null}
          <FieldError message={errorMessage} />
        </>
      )}
    </AriaNumberField>
  );
});
