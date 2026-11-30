import { Check, Minus } from "@<owner>/psmc-icons";
import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  Checkbox as AriaCheckbox,
  CheckboxGroup as AriaCheckboxGroup,
  type CheckboxGroupProps as AriaCheckboxGroupProps,
  type CheckboxProps as AriaCheckboxProps,
  composeRenderProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";
import {
  FieldDescription,
  FieldError,
  type FieldErrorMessage,
  FieldLabel,
} from "../shared/field/FieldParts.tsx";

export interface CheckboxProps extends Omit<AriaCheckboxProps, "children"> {
  /** The label, to the right of the box. The whole row is clickable. */
  children?: ReactNode;
}

// The box shows Minus when indeterminate, Check when selected. The focus ring is drawn on the box.
export const Checkbox = forwardRef(function Checkbox(
  props: CheckboxProps,
  ref: ForwardedRef<HTMLLabelElement>,
) {
  const { children, className, ...rest } = props;
  return (
    <AriaCheckbox
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-checkbox", custom),
      )}
    >
      {(state) => (
        <>
          <span className="psmc-ui-checkbox__box">
            {state.isIndeterminate ? (
              <Minus aria-hidden="true" className="psmc-ui-checkbox__mark" />
            ) : state.isSelected ? (
              <Check aria-hidden="true" className="psmc-ui-checkbox__mark" />
            ) : null}
          </span>
          {children ? (
            <span className="psmc-ui-checkbox__label">{children}</span>
          ) : null}
        </>
      )}
    </AriaCheckbox>
  );
});

export interface CheckboxGroupProps
  extends Omit<AriaCheckboxGroupProps, "children"> {
  /** The group label, in the uppercase label style. */
  label?: ReactNode;
  /** Help text, linked to the group as its description. */
  description?: ReactNode;
  /** The error text, shown while the group is invalid. */
  errorMessage?: FieldErrorMessage;
  /** Appends "(optional)" to the label. */
  isOptional?: boolean;
  /** Stacked with space-1 gaps (default), or in one row with space-6 gaps. A layout prop only. */
  orientation?: "vertical" | "horizontal";
  children?: ReactNode;
}

export const CheckboxGroup = forwardRef(function CheckboxGroup(
  props: CheckboxGroupProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const {
    label,
    description,
    errorMessage,
    isOptional = false,
    orientation = "vertical",
    children,
    className,
    ...rest
  } = props;
  return (
    <AriaCheckboxGroup
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses(
          "psmc-ui-checkbox-group",
          `psmc-ui-checkbox-group--${orientation}`,
          custom,
        ),
      )}
    >
      {label ? <FieldLabel isOptional={isOptional}>{label}</FieldLabel> : null}
      <div className="psmc-ui-checkbox-group__options">{children}</div>
      {description ? <FieldDescription>{description}</FieldDescription> : null}
      <FieldError message={errorMessage} />
    </AriaCheckboxGroup>
  );
});
