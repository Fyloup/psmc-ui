import { ChevronDown } from "@fyloup/psmc-icons";
import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  ComboBox as AriaComboBox,
  type ComboBoxProps as AriaComboBoxProps,
  Button,
  composeRenderProps,
  Group,
  Input,
  ListBox,
  ListBoxItem,
  type ListBoxItemProps,
  ListBoxSection,
  type ListBoxSectionProps,
} from "react-aria-components";
import { Popover } from "../Popover/Popover.tsx";
import { joinClasses } from "../shared/classes.ts";
import {
  OptionCheck,
  SectionHeader,
} from "../shared/collection/CollectionParts.tsx";
import {
  FieldDescription,
  FieldError,
  type FieldErrorMessage,
  FieldLabel,
} from "../shared/field/FieldParts.tsx";

// The ComboBox props are the React Aria props, unchanged (allowsCustomValue, allowsEmptyCollection,
// defaultInputValue, onInputChange, onSelectionChange, isRequired and the rest). The children are the items
// and sections, which the list renders. label, description, errorMessage, isOptional, placeholder and
// emptyMessage are visual. The match highlight is not computed here: the consumer wraps the matching text of
// an item in <mark>, and shared/collection styles it (design.md P1, the ComboBox <mark> pattern).
export interface ComboBoxProps
  extends Omit<
    AriaComboBoxProps<object>,
    "children" | "label" | "description" | "errorMessage"
  > {
  /** The options and sections, as ComboBoxItem and ComboBoxSection elements. */
  children: ReactNode;
  /** The label, in the uppercase label style. */
  label?: ReactNode;
  /** Help text, linked to the input as its description. */
  description?: ReactNode;
  /** The error text, shown while the field is invalid. A string, or a function of the validation result. */
  errorMessage?: FieldErrorMessage;
  /** Appends "(optional)" to the label. Required fields show no asterisk. */
  isOptional?: boolean;
  /** The placeholder text, shown while the input is empty. */
  placeholder?: string;
  /** Shown in the list when no option matches. Needs allowsEmptyCollection to be shown. */
  emptyMessage?: ReactNode;
}

// A text input with a chevron field button, and a list of filtered options in a popover as wide as the field
// (reference .psmc-input with a combo popover). React Aria filters, moves the focus and selects.
export const ComboBox = forwardRef(function ComboBox(
  props: ComboBoxProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const {
    children,
    label,
    description,
    errorMessage,
    isOptional = false,
    placeholder,
    emptyMessage,
    className,
    ...rest
  } = props;
  return (
    <AriaComboBox
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-combo-box", custom),
      )}
    >
      {(state) => (
        <>
          {label ? (
            <FieldLabel isOptional={isOptional}>{label}</FieldLabel>
          ) : null}
          <Group
            className="psmc-ui-field-control psmc-ui-combo-box__control"
            isDisabled={state.isDisabled}
            isInvalid={state.isInvalid}
          >
            <Input
              className="psmc-ui-combo-box__input"
              placeholder={placeholder}
            />
            <Button className="psmc-ui-field-button psmc-ui-combo-box__trigger">
              <ChevronDown
                aria-hidden="true"
                className="psmc-ui-combo-box__chevron"
              />
            </Button>
          </Group>
          {description ? (
            <FieldDescription>{description}</FieldDescription>
          ) : null}
          <FieldError message={errorMessage} />
          <Popover className="psmc-ui-combo-box__popover">
            <ListBox
              className="psmc-ui-combo-box__list"
              renderEmptyState={() =>
                emptyMessage ? (
                  <p className="psmc-ui-combo-box__empty">{emptyMessage}</p>
                ) : null
              }
            >
              {children}
            </ListBox>
          </Popover>
        </>
      )}
    </AriaComboBox>
  );
});

export interface ComboBoxItemProps
  extends Omit<ListBoxItemProps<object>, "children"> {
  /** The option text. Wrap the part that matches the typed text in a mark element. */
  children: ReactNode;
}

// One option of the list. The option style is the shared one (shared/collection/option.css).
export const ComboBoxItem = forwardRef(function ComboBoxItem(
  props: ComboBoxItemProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { children, className, textValue, ...rest } = props;
  return (
    <ListBoxItem
      {...rest}
      // React Aria filters on textValue. The label is wrapped, so it is passed here when children is text.
      textValue={
        textValue ?? (typeof children === "string" ? children : undefined)
      }
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-option", custom),
      )}
    >
      <span className="psmc-ui-option__label">{children}</span>
      <OptionCheck />
    </ListBoxItem>
  );
});

export interface ComboBoxSectionProps
  extends Omit<
    ListBoxSectionProps<object>,
    "children" | "className" | "title"
  > {
  /** The section heading, in the overline style. */
  title: ReactNode;
  /** The options of the section, as ComboBoxItem elements. */
  children: ReactNode;
  /** Appended to the section's classes. */
  className?: string;
}

// A group of options with an uppercase heading and a rule above every section after the first.
export const ComboBoxSection = forwardRef(function ComboBoxSection(
  props: ComboBoxSectionProps,
  ref: ForwardedRef<HTMLElement>,
) {
  const { title, children, className, ...rest } = props;
  return (
    <ListBoxSection
      {...rest}
      ref={ref}
      className={joinClasses("psmc-ui-list-section", className)}
    >
      <SectionHeader>{title}</SectionHeader>
      {children}
    </ListBoxSection>
  );
});
