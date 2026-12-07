import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  Meter as AriaMeter,
  type MeterProps as AriaMeterProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";
import { FieldLabel } from "../shared/field/FieldParts.tsx";

// The Meter props are the React Aria props, unchanged (value, minValue, maxValue, valueLabel, formatOptions and the
// rest). label and tone are visual: tone chooses the fill colour, and the product chooses the thresholds (the
// skill). The value text takes the danger colour with the danger tone, so the colour never stands alone.
export type MeterTone = "brand" | "success" | "warning" | "danger";

export interface MeterProps extends Omit<AriaMeterProps, "children" | "label"> {
  /** The label, in the uppercase label style. */
  label?: ReactNode;
  /** The fill colour. Defaults to brand. The product sets the thresholds that pick the tone. */
  tone?: MeterTone;
}

// A value in a known range (reference .psmc-meter), with a label, the value text and an 8px track.
export const Meter = forwardRef(function Meter(
  props: MeterProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { label, tone = "brand", className, ...rest } = props;
  return (
    <AriaMeter
      {...rest}
      ref={ref}
      className={joinClasses(
        "psmc-ui-meter",
        `psmc-ui-meter--${tone}`,
        typeof className === "string" ? className : undefined,
      )}
    >
      {({ percentage, valueText }) => (
        <>
          <div className="psmc-ui-meter__head">
            {label ? <FieldLabel>{label}</FieldLabel> : null}
            <span className="psmc-ui-meter__value">{valueText}</span>
          </div>
          <div className="psmc-ui-meter__track">
            <div
              className="psmc-ui-meter__fill"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </>
      )}
    </AriaMeter>
  );
});
