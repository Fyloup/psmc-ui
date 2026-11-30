import { type ForwardedRef, forwardRef } from "react";
import {
  Popover as AriaPopover,
  type PopoverProps as AriaPopoverProps,
  composeRenderProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";

export type PopoverProps = AriaPopoverProps;

// A floating surface anchored to its trigger, with no arrow. React Aria positions it, flips it near the
// viewport edge and closes it on an outside click (focus returns to the trigger).
// The 6px gap comes from --psmc-ui-popover-offset as a margin on the side facing the trigger, so the
// token is the only place the value is written. React Aria's own offset is set to 0 here, and a
// consumer's offset prop still applies on top of the margin.
export const Popover = forwardRef(function Popover(
  props: PopoverProps,
  ref: ForwardedRef<HTMLElement>,
) {
  const { className, ...rest } = props;
  return (
    <AriaPopover
      offset={0}
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-popover", custom),
      )}
    />
  );
});
