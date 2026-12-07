import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  Slider as AriaSlider,
  type SliderProps as AriaSliderProps,
  composeRenderProps,
  SliderFill,
  SliderOutput,
  SliderThumb,
  SliderTrack,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";
import { FieldLabel } from "../shared/field/FieldParts.tsx";

// The Slider props are the React Aria props, unchanged (value, defaultValue, minValue, maxValue, step,
// formatOptions, isDisabled and the rest), for one value or a range. The children are rendered by the
// component. label is visual: it sits at the start of the row, and SliderOutput shows the formatted value
// at the end, through formatOptions. Without a label, give the slider an aria-label.
export interface SliderProps
  extends Omit<AriaSliderProps<number | number[]>, "children" | "label"> {
  /** The label, in the uppercase label style. */
  label?: ReactNode;
}

// A rail with a brand fill and one round thumb per value (reference .psmc-slider). React Aria handles the
// pointer, the keyboard (arrow keys step the value) and the ARIA slider roles.
export const Slider = forwardRef(function Slider(
  props: SliderProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { label, className, ...rest } = props;
  return (
    <AriaSlider
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-slider", custom),
      )}
    >
      {({ state }) => (
        <>
          <div className="psmc-ui-slider__head">
            {label ? <FieldLabel>{label}</FieldLabel> : null}
            <SliderOutput className="psmc-ui-slider__value" />
          </div>
          <SliderTrack className="psmc-ui-slider__track">
            <span aria-hidden="true" className="psmc-ui-slider__rail" />
            <SliderFill className="psmc-ui-slider__fill" />
            {/* One thumb for a single value, two for a range (the design has no three-thumb slider). */}
            {state.values.length > 1 ? (
              <>
                <SliderThumb index={0} className="psmc-ui-slider__thumb" />
                <SliderThumb index={1} className="psmc-ui-slider__thumb" />
              </>
            ) : (
              <SliderThumb index={0} className="psmc-ui-slider__thumb" />
            )}
          </SliderTrack>
        </>
      )}
    </AriaSlider>
  );
});
