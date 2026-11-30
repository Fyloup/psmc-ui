import {
  type ForwardedRef,
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { joinClasses } from "../shared/classes.ts";

export interface SectionLabelProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Heading level. Defaults to h2 (design.md, content spec). */
  as?: "h2" | "h3";
  children?: ReactNode;
}

// Static section heading. No React Aria equivalent exists, so it is a styled element (design.md D6b).
export const SectionLabel = forwardRef(function SectionLabel(
  props: SectionLabelProps,
  ref: ForwardedRef<HTMLHeadingElement>,
) {
  const { as: Tag = "h2", className, ...rest } = props;
  return (
    <Tag
      {...rest}
      ref={ref}
      className={joinClasses(
        "psmc-ui-text-section",
        "psmc-ui-section-label",
        className,
      )}
    />
  );
});
