import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  Breadcrumb as AriaBreadcrumb,
  type BreadcrumbProps as AriaBreadcrumbProps,
  Breadcrumbs as AriaBreadcrumbs,
  type BreadcrumbsProps as AriaBreadcrumbsProps,
  composeRenderProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";

// The Breadcrumbs and Breadcrumb props are the React Aria props, unchanged. The children are psmc-ui Link
// elements (the link inside a Breadcrumb is restyled by the breadcrumbs stylesheet, design.md P8). React Aria sets
// aria-current="page" on the last item. Collapsing deep trails into a Menu is the consumer's job (the skill).
export interface BreadcrumbsProps extends AriaBreadcrumbsProps<object> {}

// The trail: a row of items with space-2 gaps (reference .psmc-breadcrumbs).
export const Breadcrumbs = forwardRef(function Breadcrumbs(
  props: BreadcrumbsProps,
  ref: ForwardedRef<HTMLOListElement>,
) {
  const { className, ...rest } = props;
  return (
    <AriaBreadcrumbs
      {...rest}
      ref={ref}
      className={joinClasses("psmc-ui-breadcrumbs", className)}
    />
  );
});

export interface BreadcrumbProps extends AriaBreadcrumbProps {
  /** The item: a psmc-ui Link, or the text of the current page. */
  children: ReactNode;
}

// One item. Every item but the current one is followed by a "/" separator, which is hidden from assistive
// technology (aria-hidden), and the current item has none.
export const Breadcrumb = forwardRef(function Breadcrumb(
  props: BreadcrumbProps,
  ref: ForwardedRef<HTMLLIElement>,
) {
  const { children, className, ...rest } = props;
  return (
    <AriaBreadcrumb
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-breadcrumb", custom),
      )}
    >
      {composeRenderProps(children, (content, { isCurrent }) => (
        <>
          {content}
          {isCurrent ? null : (
            <span className="psmc-ui-breadcrumb__separator" aria-hidden="true">
              /
            </span>
          )}
        </>
      ))}
    </AriaBreadcrumb>
  );
});
