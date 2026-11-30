import { TriangleExclamationPoint } from "@<owner>/psmc-icons";
import type { ReactNode } from "react";
import {
  FieldError as AriaFieldError,
  Label as AriaLabel,
  Text as AriaText,
  type ValidationResult,
} from "react-aria-components";

// Shared parts of every form field (library-conventions "Field-family shared styling", design.md D10).
// React Aria provides Label, Text (slot description) and FieldError, and these wrappers only add the
// PSMC styling, the "(optional)" marker and the error icon. They are internal and not exported from the
// root entry. Required fields show no asterisk: React Aria marks them with isRequired.

export interface FieldLabelProps {
  children: ReactNode;
  /** Appends a lowercase "(optional)" to the label. Required fields show nothing extra. */
  isOptional?: boolean;
}

export function FieldLabel(props: FieldLabelProps) {
  const { children, isOptional = false } = props;
  return (
    <AriaLabel className="psmc-ui-field__label">
      {children}
      {isOptional ? (
        <>
          {" "}
          <span className="psmc-ui-field__optional">(optional)</span>
        </>
      ) : null}
    </AriaLabel>
  );
}

export function FieldDescription(props: { children: ReactNode }) {
  return (
    <AriaText slot="description" className="psmc-ui-field__description">
      {props.children}
    </AriaText>
  );
}

// The error text: a string, or a function of React Aria's validation result (as in React Aria's own
// errorMessage). Without one, the validation errors React Aria holds for the field are shown, which
// includes server errors passed through validationErrors. React Aria renders this only when invalid.
export type FieldErrorMessage =
  | string
  | ((validation: ValidationResult) => string);

export interface FieldErrorProps {
  message?: FieldErrorMessage;
}

export function FieldError(props: FieldErrorProps) {
  const { message } = props;
  return (
    <AriaFieldError className="psmc-ui-field__error">
      {(validation) => (
        <>
          <TriangleExclamationPoint
            aria-hidden="true"
            className="psmc-ui-field__error-icon"
          />
          {typeof message === "function"
            ? message(validation)
            : (message ?? validation.validationErrors.join(" "))}
        </>
      )}
    </AriaFieldError>
  );
}
