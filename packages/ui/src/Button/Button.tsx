import { type ForwardedRef, forwardRef, type ReactNode, useId } from "react";
import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
  composeRenderProps,
  ProgressBar,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";

export type ButtonVariant = "primary" | "secondary" | "tertiary";
export type ButtonSize = "sm" | "md" | "lg";

// React Aria ButtonProps are kept as they are: onPress, isDisabled, isPending. PSMC adds only visual
// props (variant, size, icons and the pending label). Do not use onClick, disabled or loading.
export interface ButtonProps extends Omit<AriaButtonProps, "onClick"> {
  /** primary: one per view. secondary: important but not main. tertiary: quiet actions. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Icon before the label. Replaced by the spinner while isPending. */
  startIcon?: ReactNode;
  /** Icon after the label. */
  endIcon?: ReactNode;
  /** Accessible name of the spinner shown while isPending. React Aria composes it into the button name. */
  pendingLabel?: string;
}

export const Button = forwardRef(function Button(
  props: ButtonProps,
  ref: ForwardedRef<HTMLButtonElement>,
) {
  const {
    variant = "primary",
    size = "md",
    startIcon,
    endIcon,
    pendingLabel = "Loading",
    className,
    children,
    ...rest
  } = props;
  // React Aria adds the spinner's label to the button name only when the button has aria-labelledby or
  // aria-label (react-aria-components Button). The label span below gives the text its own id, so the
  // name is the label and "Loading" with no consumer action (design.md D7). A consumer's own
  // aria-label or aria-labelledby is passed through unchanged.
  const labelId = useId();
  const hasOwnName =
    rest["aria-label"] != null || rest["aria-labelledby"] != null;
  return (
    <AriaButton
      {...rest}
      ref={ref}
      aria-labelledby={hasOwnName ? rest["aria-labelledby"] : labelId}
      className={composeRenderProps(className, (custom) =>
        joinClasses(
          "psmc-ui-button",
          `psmc-ui-button--${variant}`,
          `psmc-ui-button--${size}`,
          custom,
        ),
      )}
    >
      {composeRenderProps(children, (content, { isPending }) => (
        <>
          {isPending ? (
            <ProgressBar
              isIndeterminate
              aria-label={pendingLabel}
              className="psmc-ui-button__spinner"
            />
          ) : startIcon ? (
            <span className="psmc-ui-button__icon">{startIcon}</span>
          ) : null}
          <span className="psmc-ui-button__label" id={labelId}>
            {content}
          </span>
          {endIcon ? (
            <span className="psmc-ui-button__icon">{endIcon}</span>
          ) : null}
        </>
      ))}
    </AriaButton>
  );
});
