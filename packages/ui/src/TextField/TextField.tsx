import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  TextArea as AriaTextArea,
  type TextAreaProps as AriaTextAreaProps,
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps,
  composeRenderProps,
  Group,
  Input,
  type TextFieldRenderProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";
import {
  FieldDescription,
  FieldError,
  type FieldErrorMessage,
  FieldLabel,
} from "../shared/field/FieldParts.tsx";

// Props shared by TextField and TextArea. The React Aria TextField props are unchanged. The PSMC
// props are visual: label and description and errorMessage are rendered in the field's parts, and
// isOptional adds "(optional)" to the label (design.md D10).
export interface TextFieldBaseProps
  extends Omit<AriaTextFieldProps, "children"> {
  /** The label. Rendered in the uppercase label style. */
  label?: ReactNode;
  /** Help text, linked to the input as its description. */
  description?: ReactNode;
  /** The error text, shown while the field is invalid. A string, or a function of the validation result. */
  errorMessage?: FieldErrorMessage;
  /** Appends "(optional)" to the label. Required fields show no asterisk. */
  isOptional?: boolean;
}

export interface TextFieldProps extends TextFieldBaseProps {
  /** The placeholder text, shown while the input is empty. */
  placeholder?: string;
  /** An icon or element before the text, inside the control. */
  prefix?: ReactNode;
  /** An icon or element after the text, inside the control (for example an embedded button). */
  suffix?: ReactNode;
}

export interface TextAreaProps extends TextFieldBaseProps {
  /** The placeholder text, shown while the input is empty. */
  placeholder?: string;
  /** The number of visible text lines. The control is at least 112px high. */
  rows?: AriaTextAreaProps["rows"];
}

// The frame all TextField and TextArea variants share: label, control, description, error.
function renderField(
  props: TextFieldBaseProps,
  control: (state: TextFieldRenderProps) => ReactNode,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const {
    label,
    description,
    errorMessage,
    isOptional = false,
    className,
    ...rest
  } = props;
  return (
    <AriaTextField
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-text-field", custom),
      )}
    >
      {(state) => (
        <>
          {label ? (
            <FieldLabel isOptional={isOptional}>{label}</FieldLabel>
          ) : null}
          {control(state)}
          {description ? (
            <FieldDescription>{description}</FieldDescription>
          ) : null}
          <FieldError message={errorMessage} />
        </>
      )}
    </AriaTextField>
  );
}

// A single-line input. The control box is a React Aria Group, so hover and focus apply to the whole
// box, prefix and suffix included (design.md D11, reference README "Préfixe / suffixe").
export const TextField = forwardRef(function TextField(
  props: TextFieldProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { placeholder, prefix, suffix, ...rest } = props;
  return renderField(
    rest,
    (state) => (
      <Group
        className="psmc-ui-field-control psmc-ui-text-field__control"
        isDisabled={state.isDisabled}
        isInvalid={state.isInvalid}
        isReadOnly={state.isReadOnly}
      >
        {prefix ? (
          <span className="psmc-ui-text-field__adornment">{prefix}</span>
        ) : null}
        <Input
          className="psmc-ui-text-field__input"
          placeholder={placeholder}
        />
        {suffix ? (
          <span className="psmc-ui-text-field__adornment">{suffix}</span>
        ) : null}
      </Group>
    ),
    ref,
  );
});

// A multi-line input with the same anatomy and states. It is the control box itself, at least 112px
// high, and it resizes vertically only.
export const TextArea = forwardRef(function TextArea(
  props: TextAreaProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { placeholder, rows, ...rest } = props;
  return renderField(
    rest,
    () => (
      <AriaTextArea
        className="psmc-ui-field-control psmc-ui-text-area"
        placeholder={placeholder}
        rows={rows}
      />
    ),
    ref,
  );
});
