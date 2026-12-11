import {
  Check,
  Clock,
  Info,
  TriangleExclamationPoint,
} from "@fyloup/psmc-icons";
import {
  type ForwardedRef,
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { joinClasses } from "../shared/classes.ts";

export type StatusBadgeStatus = "success" | "warning" | "danger" | "info";

export interface StatusBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** The status, which picks the colours and the default icon. Defaults to info. */
  status?: StatusBadgeStatus;
  /** Optional icon that replaces the default icon for the status. Pass a Lucide icon from @fyloup/psmc-icons. */
  icon?: ReactNode;
  /** The label. It is the only text the badge exposes to assistive technology. */
  children?: ReactNode;
}

// Each status has its default icon, so colour never carries the status alone (status spec).
const DEFAULT_ICONS = {
  success: Check,
  warning: Clock,
  danger: TriangleExclamationPoint,
  info: Info,
} as const;

// A non-interactive status pill (design.md P12). React Aria has no badge, so this is a styled span, like
// TechTag: it is never focusable and carries no role. The icon is hidden because the label names the status.
export const StatusBadge = forwardRef(function StatusBadge(
  props: StatusBadgeProps,
  ref: ForwardedRef<HTMLSpanElement>,
) {
  const { status = "info", icon, className, children, ...rest } = props;
  const DefaultIcon = DEFAULT_ICONS[status];
  return (
    <span
      {...rest}
      ref={ref}
      className={joinClasses(
        "psmc-ui-status",
        `psmc-ui-status--${status}`,
        "psmc-ui-text-badge",
        className,
      )}
    >
      <span className="psmc-ui-status__icon" aria-hidden="true">
        {icon ?? <DefaultIcon />}
      </span>
      {children}
    </span>
  );
});
