import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  Tooltip as AriaTooltip,
  type TooltipProps as AriaTooltipProps,
  composeRenderProps,
  OverlayArrow,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";

// The tooltip text is a plain label (one to six words). React Aria TooltipTrigger and its props are
// re-exported unchanged from index.ts. Keyboard focus opens the tooltip at once, hover waits for the
// React Aria delay, and the trigger gets the tooltip as its description (aria-describedby).
export type TooltipProps = Omit<AriaTooltipProps, "children"> & {
  children: ReactNode;
};

export const Tooltip = forwardRef(function Tooltip(
  props: TooltipProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { className, children, ...rest } = props;
  return (
    <AriaTooltip
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-tooltip", custom),
      )}
    >
      <OverlayArrow className="psmc-ui-tooltip__arrow" />
      {children}
    </AriaTooltip>
  );
});
