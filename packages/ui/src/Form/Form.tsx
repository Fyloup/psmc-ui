import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  Form as AriaForm,
  type FormProps as AriaFormProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";

export type FormVariant = "plain" | "card";

export interface FormProps extends AriaFormProps {
  /** The title, in the heading style. Rendered as an h3. */
  title?: ReactNode;
  /** A short introduction under the title, in ink-muted body text. */
  intro?: ReactNode;
  /** card puts the form on a raised surface with space-10 padding and radius-lg. plain has no surface. */
  variant?: FormVariant;
  /** The actions, on a row at the bottom left (for example a primary and a tertiary Button). */
  actions?: ReactNode;
}

// PSMC layout over React Aria Form. Validation, blocking the submit, focusing the first invalid field
// and validationErrors are React Aria's. This component adds no validation, error collection or focus
// logic, and it does not build the reference's error summary (design.md D9).
export const Form = forwardRef(function Form(
  props: FormProps,
  ref: ForwardedRef<HTMLFormElement>,
) {
  const {
    title,
    intro,
    variant = "plain",
    actions,
    children,
    className,
    ...rest
  } = props;
  return (
    <AriaForm
      {...rest}
      ref={ref}
      className={joinClasses(
        "psmc-ui-form",
        `psmc-ui-form--${variant}`,
        className,
      )}
    >
      {title || intro ? (
        <header className="psmc-ui-form__header">
          {title ? <h3 className="psmc-ui-form__title">{title}</h3> : null}
          {intro ? <p className="psmc-ui-form__intro">{intro}</p> : null}
        </header>
      ) : null}
      {children}
      {actions ? <div className="psmc-ui-form__actions">{actions}</div> : null}
    </AriaForm>
  );
});
