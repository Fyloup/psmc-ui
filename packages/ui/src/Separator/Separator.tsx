import { type ForwardedRef, forwardRef } from "react";
import {
  Separator as AriaSeparator,
  type SeparatorProps as AriaSeparatorProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";

export interface SeparatorProps extends AriaSeparatorProps {}

// A rule between items. Horizontal renders an hr and stretches across its container. Vertical renders
// a 24px rule by default. React Aria Separator takes a plain string className (no render props).
export const Separator = forwardRef(function Separator(
  props: SeparatorProps,
  ref: ForwardedRef<HTMLElement>,
) {
  const { className, ...rest } = props;
  return (
    <AriaSeparator
      {...rest}
      ref={ref}
      className={joinClasses(
        "psmc-ui-separator",
        typeof className === "string" ? className : undefined,
      )}
    />
  );
});
