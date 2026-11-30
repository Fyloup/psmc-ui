import { ArrowUpRight } from "@<owner>/psmc-icons";
import { type ForwardedRef, forwardRef } from "react";
import {
  Link as AriaLink,
  type LinkProps as AriaLinkProps,
  composeRenderProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";

// React Aria LinkProps are passed through unchanged. A link with target="_blank" gets the external
// arrow icon. psmc-ui does not touch rel: React Aria and the browser handle it (content spec).
export interface LinkProps extends AriaLinkProps {}

export const Link = forwardRef(function Link(
  props: LinkProps,
  ref: ForwardedRef<HTMLAnchorElement>,
) {
  const { target, className, children, ...rest } = props;
  const isExternal = target === "_blank";
  return (
    <AriaLink
      {...rest}
      target={target}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-link", custom),
      )}
    >
      {composeRenderProps(children, (content) => (
        <>
          {content}
          {isExternal ? (
            <ArrowUpRight
              className="psmc-ui-link__external"
              aria-hidden="true"
            />
          ) : null}
        </>
      ))}
    </AriaLink>
  );
});
