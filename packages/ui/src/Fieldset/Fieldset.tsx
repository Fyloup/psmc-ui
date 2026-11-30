import {
  type FieldsetHTMLAttributes,
  type ForwardedRef,
  forwardRef,
  type ReactNode,
} from "react";
import { joinClasses } from "../shared/classes.ts";

export interface FieldsetProps
  extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "children"> {
  /** The group label, in the uppercase label style. It names the group for assistive technology. */
  legend: ReactNode;
  children?: ReactNode;
}

// Static grouping of related fields. A native fieldset with a legend, so the group is announced by
// name. No React Aria equivalent exists, so this is a styled element (design.md D6b).
export const Fieldset = forwardRef(function Fieldset(
  props: FieldsetProps,
  ref: ForwardedRef<HTMLFieldSetElement>,
) {
  const { legend, children, className, ...rest } = props;
  return (
    <fieldset
      {...rest}
      ref={ref}
      className={joinClasses("psmc-ui-fieldset", className)}
    >
      <legend className="psmc-ui-fieldset__legend">{legend}</legend>
      {children}
    </fieldset>
  );
});
