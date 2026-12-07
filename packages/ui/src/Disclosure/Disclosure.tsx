import { Plus } from "@fyloup/psmc-icons";
import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  Disclosure as AriaDisclosure,
  DisclosureGroup as AriaDisclosureGroup,
  type DisclosureGroupProps as AriaDisclosureGroupProps,
  type DisclosureProps as AriaDisclosureProps,
  Button,
  composeRenderProps,
  DisclosurePanel,
  Heading,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";

// The Disclosure and DisclosureGroup props are the React Aria props, unchanged (defaultExpanded, isExpanded,
// onExpandedChange, isDisabled, allowsMultipleExpanded, expandedKeys and the rest). title and level are visual:
// the title is the trigger's text, and level is the heading level of the trigger (default 3).
export interface DisclosureProps extends AriaDisclosureProps {
  /** The trigger text, in the description style. */
  title: ReactNode;
  /** The heading level of the trigger, from 1 to 6. Defaults to 3. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** The panel content, in the body-sm style. */
  children: ReactNode;
}

// One section that expands on its trigger. The plus icon turns into a cross when expanded (reference
// .psmc-disclosure-icon), and the turn is removed under reduced motion.
export const Disclosure = forwardRef(function Disclosure(
  props: DisclosureProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { title, level = 3, children, className, ...rest } = props;
  return (
    <AriaDisclosure
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-disclosure", custom),
      )}
    >
      <Heading level={level} className="psmc-ui-disclosure__heading">
        <Button slot="trigger" className="psmc-ui-disclosure__trigger">
          <span className="psmc-ui-disclosure__title">{title}</span>
          <Plus aria-hidden="true" className="psmc-ui-disclosure__icon" />
        </Button>
      </Heading>
      <DisclosurePanel className="psmc-ui-disclosure__panel">
        {children}
      </DisclosurePanel>
    </AriaDisclosure>
  );
});

export interface DisclosureGroupProps extends AriaDisclosureGroupProps {}

// A group of disclosures with a rule above each one and below the group. With allowsMultipleExpanded unset,
// opening one section closes the others (an accordion).
export const DisclosureGroup = forwardRef(function DisclosureGroup(
  props: DisclosureGroupProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { className, ...rest } = props;
  return (
    <AriaDisclosureGroup
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-disclosure-group", custom),
      )}
    />
  );
});
