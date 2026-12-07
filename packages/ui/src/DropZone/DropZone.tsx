import { Upload } from "@fyloup/psmc-icons";
import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  DropZone as AriaDropZone,
  type DropZoneProps as AriaDropZoneProps,
  composeRenderProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";

// The DropZone props are the React Aria props, unchanged (onDrop, onDropEnter, onDropExit, getDropOperation,
// isDisabled and the rest). title and description are visual. DropZone has no invalid state (design.md P5):
// React Aria provides none and drops aria-describedby, so the consumer reports rejected files next to the zone.
export interface DropZoneProps extends Omit<AriaDropZoneProps, "children"> {
  /** The heading inside the zone, in the body style, for example "Drop your CV here". */
  title?: ReactNode;
  /** The instruction under the title, in the caption style: the accepted types and the maximum size. */
  description?: ReactNode;
  /** The actions of the zone, normally a FileTrigger around a secondary sm Button, so uploads work without a drop. */
  children?: ReactNode;
}

// A dashed drop area with an upload icon, a title, an instruction and the actions (reference .psmc-dropzone).
// The drop target (data-drop-target) turns the border solid brand-strong over brand-soft.
export const DropZone = forwardRef(function DropZone(
  props: DropZoneProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { title, description, children, className, ...rest } = props;
  return (
    <AriaDropZone
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-dropzone", custom),
      )}
    >
      <Upload aria-hidden="true" className="psmc-ui-dropzone__icon" />
      {title ? <p className="psmc-ui-dropzone__title">{title}</p> : null}
      {description ? (
        <p className="psmc-ui-dropzone__description">{description}</p>
      ) : null}
      {children ? (
        <div className="psmc-ui-dropzone__actions">{children}</div>
      ) : null}
    </AriaDropZone>
  );
});
