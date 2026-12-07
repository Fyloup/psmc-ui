import { ChevronRight } from "@fyloup/psmc-icons";
import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  Menu as AriaMenu,
  MenuItem as AriaMenuItem,
  type MenuItemProps as AriaMenuItemProps,
  type MenuProps as AriaMenuProps,
  MenuSection as AriaMenuSection,
  type MenuSectionProps as AriaMenuSectionProps,
  composeRenderProps,
  Keyboard,
} from "react-aria-components";
import { Popover } from "../Popover/Popover.tsx";
import { joinClasses } from "../shared/classes.ts";
import {
  OptionCheck,
  SectionHeader,
} from "../shared/collection/CollectionParts.tsx";

// MenuTrigger and SubmenuTrigger are React Aria's, re-exported unchanged (like DialogTrigger in Phase 1).
// Menu renders the PSMC surface (a Popover) around React Aria's Menu, so the consumer never imports React Aria.
export { MenuTrigger, SubmenuTrigger } from "react-aria-components";

export interface MenuProps extends AriaMenuProps<object> {}

// The list of actions, in the popover surface, padded and at least popover-min-width wide.
export const Menu = forwardRef(function Menu(
  props: MenuProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { className, ...rest } = props;
  return (
    <Popover className="psmc-ui-menu__popover">
      <AriaMenu
        {...rest}
        ref={ref}
        className={composeRenderProps(className, (custom) =>
          joinClasses("psmc-ui-menu", custom),
        )}
      />
    </Popover>
  );
});

export interface MenuItemProps
  extends Omit<AriaMenuItemProps<object>, "children"> {
  /** The action label. */
  children: ReactNode;
  /** An icon before the label, for example a Lucide component. It is hidden from assistive technology. */
  icon?: ReactNode;
  /** The keyboard shortcut, shown at the end in the mono style. Rendered with React Aria's Keyboard. */
  shortcut?: ReactNode;
}

// One action. The icon, the shortcut, the selection check and the submenu chevron are visual. The chevron shows
// only when React Aria sets data-has-submenu (a SubmenuTrigger wraps the item).
export const MenuItem = forwardRef(function MenuItem(
  props: MenuItemProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { children, icon, shortcut, className, textValue, ...rest } = props;
  return (
    <AriaMenuItem
      {...rest}
      ref={ref}
      // Typeahead reads textValue. The label is wrapped, so it is passed here when children is text.
      textValue={
        textValue ?? (typeof children === "string" ? children : undefined)
      }
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-option psmc-ui-menu-item", custom),
      )}
    >
      {icon ? (
        <span className="psmc-ui-menu-item__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="psmc-ui-option__label">{children}</span>
      {shortcut ? (
        <Keyboard className="psmc-ui-option__shortcut">{shortcut}</Keyboard>
      ) : null}
      <ChevronRight aria-hidden="true" className="psmc-ui-menu-item__submenu" />
      <OptionCheck />
    </AriaMenuItem>
  );
});

export interface MenuSectionProps
  extends Omit<
    AriaMenuSectionProps<object>,
    "children" | "className" | "title"
  > {
  /** The section heading, in the overline style. React Aria names the group after it. */
  title: ReactNode;
  /** The items of the section, as MenuItem elements. */
  children: ReactNode;
  /** Appended to the section's classes. */
  className?: string;
}

// A group of items under an uppercase heading, with a rule above every section after the first.
export const MenuSection = forwardRef(function MenuSection(
  props: MenuSectionProps,
  ref: ForwardedRef<HTMLElement>,
) {
  const { title, children, className, ...rest } = props;
  return (
    <AriaMenuSection
      {...rest}
      ref={ref}
      className={joinClasses("psmc-ui-list-section", className)}
    >
      <SectionHeader>{title}</SectionHeader>
      {children}
    </AriaMenuSection>
  );
});
