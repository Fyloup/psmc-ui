import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
  composeRenderProps,
  ProgressBar,
} from "react-aria-components";
import type { ButtonSize, ButtonVariant } from "../Button/Button.tsx";
import { joinClasses } from "../shared/classes.ts";
import { Tooltip, TooltipTrigger } from "../Tooltip/index.ts";

export interface IconButtonProps
  extends Omit<AriaButtonProps, "onClick" | "children" | "aria-label"> {
  /** Required. The accessible name (aria-label) and the text of the PSMC Tooltip. */
  label: string;
  /** secondary is the default. primary: one per view. tertiary: quiet actions, with a disc on hover. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** The icon, for example a Lucide component. It is hidden from assistive technology. */
  children: ReactNode;
}

// The icon is wrapped in a span with aria-hidden, so the name comes from label only. The tooltip is a
// PSMC Tooltip (no title attribute). React Aria composes the pending name from aria-label and the
// spinner's label: "Save Loading" (design.md D7).
export const IconButton = forwardRef(function IconButton(
  props: IconButtonProps,
  ref: ForwardedRef<HTMLButtonElement>,
) {
  const {
    label,
    variant = "secondary",
    size = "md",
    className,
    children,
    ...rest
  } = props;
  return (
    <TooltipTrigger>
      <AriaButton
        {...rest}
        ref={ref}
        aria-label={label}
        className={composeRenderProps(className, (custom) =>
          joinClasses(
            "psmc-ui-icon-button",
            `psmc-ui-icon-button--${variant}`,
            `psmc-ui-icon-button--${size}`,
            custom,
          ),
        )}
      >
        {composeRenderProps(children, (content, { isPending }) =>
          isPending ? (
            <ProgressBar
              isIndeterminate
              aria-label="Loading"
              className="psmc-ui-icon-button__spinner"
            />
          ) : (
            <span className="psmc-ui-icon-button__icon" aria-hidden="true">
              {content}
            </span>
          ),
        )}
      </AriaButton>
      <Tooltip>{label}</Tooltip>
    </TooltipTrigger>
  );
});
