import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  ListBox as AriaListBox,
  ListBoxItem as AriaListBoxItem,
  type ListBoxItemProps as AriaListBoxItemProps,
  type ListBoxProps as AriaListBoxProps,
  ListBoxSection as AriaListBoxSection,
  type ListBoxSectionProps as AriaListBoxSectionProps,
  composeRenderProps,
  Text,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";
import {
  OptionCheck,
  SectionHeader,
} from "../shared/collection/CollectionParts.tsx";

// The ListBox, ListBoxItem and ListBoxSection props are the React Aria props, unchanged. Items and sections
// are rendered by the component's children. description (on ListBoxItem) and title (on ListBoxSection) are
// visual: description is the second line of the option, and React Aria names it the option's description.
export interface ListBoxProps extends AriaListBoxProps<object> {}

// A selectable list shown in place, not in a popover (reference .psmc-listbox on a .psmc-panel). Options
// share the list option style with Select, ComboBox and Menu (shared/collection/option.css).
export const ListBox = forwardRef(function ListBox(
  props: ListBoxProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { className, ...rest } = props;
  return (
    <AriaListBox
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-listbox", custom),
      )}
    />
  );
});

export interface ListBoxItemProps
  extends Omit<AriaListBoxItemProps<object>, "children"> {
  /** The option label. */
  children: ReactNode;
  /** A second line under the label, in the caption style. React Aria names it the option's description. */
  description?: ReactNode;
}

// One option: a check on the right when selected, a second line when it has a description.
export const ListBoxItem = forwardRef(function ListBoxItem(
  props: ListBoxItemProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { children, description, className, textValue, ...rest } = props;
  return (
    <AriaListBoxItem
      {...rest}
      // Typeahead and filtering read textValue. The label is wrapped, so it is passed here when children is text.
      textValue={
        textValue ?? (typeof children === "string" ? children : undefined)
      }
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-option", custom),
      )}
    >
      {description ? (
        <span className="psmc-ui-option__body">
          <span className="psmc-ui-option__label">{children}</span>
          <Text slot="description" className="psmc-ui-option__description">
            {description}
          </Text>
        </span>
      ) : (
        <span className="psmc-ui-option__label">{children}</span>
      )}
      <OptionCheck />
    </AriaListBoxItem>
  );
});

export interface ListBoxSectionProps
  extends Omit<
    AriaListBoxSectionProps<object>,
    "children" | "className" | "title"
  > {
  /** The section heading, in the overline style. React Aria names the group after it. */
  title: ReactNode;
  /** The options of the section, as ListBoxItem elements. */
  children: ReactNode;
  /** Appended to the section's classes. */
  className?: string;
}

// A group of options under an uppercase heading, with a rule above every section after the first.
export const ListBoxSection = forwardRef(function ListBoxSection(
  props: ListBoxSectionProps,
  ref: ForwardedRef<HTMLElement>,
) {
  const { title, children, className, ...rest } = props;
  return (
    <AriaListBoxSection
      {...rest}
      ref={ref}
      className={joinClasses("psmc-ui-list-section", className)}
    >
      <SectionHeader>{title}</SectionHeader>
      {children}
    </AriaListBoxSection>
  );
});
