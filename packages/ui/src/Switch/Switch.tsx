import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  Switch as AriaSwitch,
  type SwitchProps as AriaSwitchProps,
  composeRenderProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";

export interface SwitchProps extends Omit<AriaSwitchProps, "children"> {
  /** The name of the setting, to the right of the track (for example "Email notifications"). */
  children?: ReactNode;
}

// The track is 44x24 and the thumb is drawn by the track's own pseudo element. The thumb moves with a
// transition that the stylesheet removes under reduced motion.
export const Switch = forwardRef(function Switch(
  props: SwitchProps,
  ref: ForwardedRef<HTMLLabelElement>,
) {
  const { children, className, ...rest } = props;
  return (
    <AriaSwitch
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-switch", custom),
      )}
    >
      {() => (
        <>
          <span className="psmc-ui-switch__track" aria-hidden="true">
            <span className="psmc-ui-switch__thumb" />
          </span>
          {children ? (
            <span className="psmc-ui-switch__label">{children}</span>
          ) : null}
        </>
      )}
    </AriaSwitch>
  );
});
