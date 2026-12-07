import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  ProgressBar as AriaProgressBar,
  type ProgressBarProps as AriaProgressBarProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";
import { FieldLabel } from "../shared/field/FieldParts.tsx";

// The ProgressBar props are the React Aria props, unchanged (value, minValue, maxValue, isIndeterminate,
// valueLabel, formatOptions and the rest). label is visual: it sits at the start of the row, and the value text
// (React Aria's percentage, or valueLabel) at the end. Without a label, give the bar an aria-label.
export interface ProgressBarProps
  extends Omit<AriaProgressBarProps, "children" | "label"> {
  /** The label, in the uppercase label style. */
  label?: ReactNode;
}

// A thin track with a brand fill. The fill width is React Aria's percentage. Indeterminate, a 30% segment moves
// along the track; the movement is slowed under reduced motion (design.md P7), not removed.
export const ProgressBar = forwardRef(function ProgressBar(
  props: ProgressBarProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { label, className, ...rest } = props;
  return (
    <AriaProgressBar
      {...rest}
      ref={ref}
      className={joinClasses(
        "psmc-ui-progress-bar",
        typeof className === "string" ? className : undefined,
      )}
    >
      {({ percentage, valueText, isIndeterminate }) => (
        <>
          <div className="psmc-ui-progress-bar__head">
            {label ? <FieldLabel>{label}</FieldLabel> : null}
            {isIndeterminate ? null : (
              <span className="psmc-ui-progress-bar__value">{valueText}</span>
            )}
          </div>
          <div className="psmc-ui-progress-bar__track">
            <div
              className={joinClasses(
                "psmc-ui-progress-bar__fill",
                isIndeterminate
                  ? "psmc-ui-progress-bar__fill--indeterminate"
                  : undefined,
              )}
              style={
                isIndeterminate ||
                percentage === null ||
                percentage === undefined
                  ? undefined
                  : { width: `${percentage}%` }
              }
            />
          </div>
        </>
      )}
    </AriaProgressBar>
  );
});
