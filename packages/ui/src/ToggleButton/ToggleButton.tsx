import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  ToggleButton as AriaToggleButton,
  ToggleButtonGroup as AriaToggleButtonGroup,
  type ToggleButtonGroupProps as AriaToggleButtonGroupProps,
  type ToggleButtonProps as AriaToggleButtonProps,
  composeRenderProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";

// The ToggleButton props are the React Aria props, unchanged. icon is visual: a 16px icon before the
// label. Without children the button is icon-only, and the consumer names it with aria-label.
export interface ToggleButtonProps extends AriaToggleButtonProps {
  /** An icon before the label, for example a Lucide component. It is hidden from assistive technology. */
  icon?: ReactNode;
}

// A two-state button (design.md P9). Its label does not change with the state: React Aria exposes the
// state through aria-pressed, and the selected styling comes from data-selected.
export const ToggleButton = forwardRef(function ToggleButton(
  props: ToggleButtonProps,
  ref: ForwardedRef<HTMLButtonElement>,
) {
  const { icon, className, children, ...rest } = props;
  const iconOnly =
    icon !== undefined &&
    (children === undefined || children === null || children === false);
  return (
    <AriaToggleButton
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses(
          "psmc-ui-toggle-button",
          iconOnly ? "psmc-ui-toggle-button--icon-only" : undefined,
          custom,
        ),
      )}
    >
      {composeRenderProps(children, (content) => (
        <>
          {icon !== undefined ? (
            <span className="psmc-ui-toggle-button__icon" aria-hidden="true">
              {icon}
            </span>
          ) : null}
          {content}
        </>
      ))}
    </AriaToggleButton>
  );
});

export type ToggleButtonGroupProps = AriaToggleButtonGroupProps;

// A segmented control: a surface-raised pill holding borderless ToggleButton segments (reference
// .psmc-segmented). The props are React Aria's, unchanged. Arrow keys move between the segments.
export const ToggleButtonGroup = forwardRef(function ToggleButtonGroup(
  props: ToggleButtonGroupProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { className, ...rest } = props;
  return (
    <AriaToggleButtonGroup
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-toggle-button-group", custom),
      )}
    />
  );
});
