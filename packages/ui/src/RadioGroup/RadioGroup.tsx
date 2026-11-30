import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  Radio as AriaRadio,
  RadioGroup as AriaRadioGroup,
  type RadioGroupProps as AriaRadioGroupProps,
  type RadioProps as AriaRadioProps,
  composeRenderProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";
import {
  FieldDescription,
  FieldError,
  type FieldErrorMessage,
  FieldLabel,
} from "../shared/field/FieldParts.tsx";

export interface RadioGroupProps extends Omit<AriaRadioGroupProps, "children"> {
  /** The group label, in the uppercase label style. */
  label?: ReactNode;
  /** Help text, linked to the group as its description. */
  description?: ReactNode;
  /** The error text, shown while the group is invalid. */
  errorMessage?: FieldErrorMessage;
  /** Appends "(optional)" to the label. */
  isOptional?: boolean;
  children?: ReactNode;
}

// The React Aria orientation prop sets data-orientation, which the stylesheet uses for the row layout.
export const RadioGroup = forwardRef(function RadioGroup(
  props: RadioGroupProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const {
    label,
    description,
    errorMessage,
    isOptional = false,
    children,
    className,
    ...rest
  } = props;
  return (
    <AriaRadioGroup
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-radio-group", custom),
      )}
    >
      {label ? <FieldLabel isOptional={isOptional}>{label}</FieldLabel> : null}
      <div className="psmc-ui-radio-group__options">{children}</div>
      {description ? <FieldDescription>{description}</FieldDescription> : null}
      <FieldError message={errorMessage} />
    </AriaRadioGroup>
  );
});

export interface RadioProps extends Omit<AriaRadioProps, "children"> {
  /** The option label, to the right of the circle. The whole row is clickable. */
  children?: ReactNode;
}

// The circle draws the selected dot with ::after, so the circle itself is the only box (no icon).
export const Radio = forwardRef(function Radio(
  props: RadioProps,
  ref: ForwardedRef<HTMLLabelElement>,
) {
  const { children, className, ...rest } = props;
  return (
    <AriaRadio
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-radio", custom),
      )}
    >
      <span className="psmc-ui-radio__circle" aria-hidden="true" />
      {children ? (
        <span className="psmc-ui-radio__label">{children}</span>
      ) : null}
    </AriaRadio>
  );
});
