import { type ForwardedRef, forwardRef } from "react";
import {
  Toolbar as AriaToolbar,
  type ToolbarProps as AriaToolbarProps,
  composeRenderProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";

// The Toolbar takes the React Aria Toolbar props unchanged. Give it an aria-label (for example
// "Formatting"). React Aria makes the toolbar one tab stop, and arrow keys move between its items.
export interface ToolbarProps extends AriaToolbarProps {}

// A compact row of actions in a surface-raised pill (reference .psmc-toolbar). Its items are tertiary
// sm IconButtons, icon-only ToggleButtons and vertical Separators (Separator.css sets their 24px height).
export const Toolbar = forwardRef(function Toolbar(
  props: ToolbarProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { className, ...rest } = props;
  return (
    <AriaToolbar
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-toolbar", custom),
      )}
    />
  );
});
