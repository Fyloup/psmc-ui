import {
  CircleCheck,
  Info,
  TriangleExclamationPoint,
  X,
} from "@fyloup/psmc-icons";
import type { ForwardedRef, ReactElement, ReactNode } from "react";
import { forwardRef } from "react";
import {
  UNSTABLE_Toast as AriaToast,
  type ToastProps as AriaToastProps,
  UNSTABLE_ToastRegion as AriaToastRegion,
  type ToastRegionProps as AriaToastRegionProps,
  Text,
  UNSTABLE_ToastContent as ToastContent,
} from "react-aria-components";
import { Button } from "../Button/Button.tsx";
import { IconButton } from "../IconButton/IconButton.tsx";
import { joinClasses } from "../shared/classes.ts";

// The content of a psmc-ui toast, passed to ToastQueue.add (design.md P6). status picks the icon: info (the
// default), success or danger. action is at most one button. Timing (timeout) and the stack cap (maxVisibleToasts)
// are React Aria's queue and add options, which the consumer sets (the skill gives the values).
export interface PsmcToastContent {
  /** The title, in the body-sm style. React Aria names the toast after it. */
  title: ReactNode;
  /** The description under the title, in the body-sm muted style. */
  description?: ReactNode;
  /** The status icon and its colour. Defaults to info. */
  status?: "info" | "success" | "danger";
  /** One action button, for example "Undo". Its press calls onPress. */
  action?: { label: string; onPress: () => void };
}

// The queue that holds the toasts. React Aria's class, re-exported under its UNSTABLE_ name (no stable alias).
export { UNSTABLE_ToastQueue } from "react-aria-components";

export interface UNSTABLE_ToastRegionProps
  extends Omit<
    AriaToastRegionProps<PsmcToastContent>,
    "className" | "children"
  > {
  /** Optional: a render function for each toast. Defaults to UNSTABLE_Toast. */
  children?: AriaToastRegionProps<PsmcToastContent>["children"];
  /** Optional: the toast region's classes, appended to psmc-ui-toast-region. */
  className?: string;
}

// The region where toasts appear: fixed at the bottom right, inset by space-6, a column of toast-width with space-3
// gaps. Without children, every queued toast renders as a psmc-ui UNSTABLE_Toast.
export const UNSTABLE_ToastRegion = forwardRef(function UNSTABLE_ToastRegion(
  props: UNSTABLE_ToastRegionProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { className, children, ...rest } = props;
  return (
    <AriaToastRegion
      {...rest}
      ref={ref}
      className={joinClasses("psmc-ui-toast-region", className)}
    >
      {children ?? (({ toast }) => <UNSTABLE_Toast toast={toast} />)}
    </AriaToastRegion>
  );
});

export interface UNSTABLE_ToastProps
  extends Omit<AriaToastProps<PsmcToastContent>, "children" | "className"> {
  /** Optional: the toast's classes, appended to psmc-ui-toast. */
  className?: string;
}

const ICONS: Record<NonNullable<PsmcToastContent["status"]>, ReactElement> = {
  info: (
    <Info
      aria-hidden="true"
      className="psmc-ui-toast__icon psmc-ui-toast__icon--info"
    />
  ),
  success: (
    <CircleCheck
      aria-hidden="true"
      className="psmc-ui-toast__icon psmc-ui-toast__icon--success"
    />
  ),
  danger: (
    <TriangleExclamationPoint
      aria-hidden="true"
      className="psmc-ui-toast__icon psmc-ui-toast__icon--danger"
    />
  ),
};

// One toast: a surface-raised card with the status icon, the title and description, the optional action and a
// close button. The card border does not change with the status: only the icon is coloured.
export const UNSTABLE_Toast = forwardRef(function UNSTABLE_Toast(
  props: UNSTABLE_ToastProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { toast, className, ...rest } = props;
  const { title, description, status = "info", action } = toast.content;
  return (
    <AriaToast
      {...rest}
      toast={toast}
      ref={ref}
      className={joinClasses("psmc-ui-toast", className)}
    >
      {ICONS[status]}
      <ToastContent className="psmc-ui-toast__body">
        <Text slot="title" className="psmc-ui-toast__title">
          {title}
        </Text>
        {description ? (
          <Text slot="description" className="psmc-ui-toast__description">
            {description}
          </Text>
        ) : null}
        {action ? (
          <Button variant="tertiary" size="sm" onPress={action.onPress}>
            {action.label}
          </Button>
        ) : null}
      </ToastContent>
      <IconButton slot="close" variant="tertiary" size="sm" label="Dismiss">
        <X />
      </IconButton>
    </AriaToast>
  );
});
