import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  Link as AriaLink,
  type LinkProps as AriaLinkProps,
  composeRenderProps,
} from "react-aria-components";
import type { ButtonSize, ButtonVariant } from "../Button/Button.tsx";
import { joinClasses } from "../shared/classes.ts";

// A link that looks like a button. React Aria Link keeps its props (href, isDisabled, target).
export interface LinkButtonProps extends AriaLinkProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}

export const LinkButton = forwardRef(function LinkButton(
  props: LinkButtonProps,
  ref: ForwardedRef<HTMLAnchorElement>,
) {
  const {
    variant = "primary",
    size = "md",
    startIcon,
    endIcon,
    className,
    children,
    ...rest
  } = props;
  return (
    <AriaLink
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses(
          "psmc-ui-button",
          `psmc-ui-button--${variant}`,
          `psmc-ui-button--${size}`,
          "psmc-ui-link-button",
          custom,
        ),
      )}
    >
      {composeRenderProps(children, (content) => (
        <>
          {startIcon ? (
            <span className="psmc-ui-button__icon">{startIcon}</span>
          ) : null}
          {content}
          {endIcon ? (
            <span className="psmc-ui-button__icon">{endIcon}</span>
          ) : null}
        </>
      ))}
    </AriaLink>
  );
});
