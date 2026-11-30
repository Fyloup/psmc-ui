import {
  type ForwardedRef,
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { joinClasses } from "../shared/classes.ts";

export interface TechTagProps extends HTMLAttributes<HTMLSpanElement> {
  /** Optional 16px icon before the label. Pass a Lucide icon from @<owner>/psmc-icons. */
  icon?: ReactNode;
  children?: ReactNode;
}

// A dashed annotation pill for a technology name. Static: it is never focusable (design.md D6b).
export const TechTag = forwardRef(function TechTag(
  props: TechTagProps,
  ref: ForwardedRef<HTMLSpanElement>,
) {
  const { icon, className, children, ...rest } = props;
  return (
    <span
      {...rest}
      ref={ref}
      className={joinClasses("psmc-ui-tag", "psmc-ui-text-tag", className)}
    >
      {icon ? (
        <span className="psmc-ui-tag__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children}
    </span>
  );
});
