import { Check, ChevronDown } from "@<owner>/psmc-icons";
import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  Select as AriaSelect,
  type SelectProps as AriaSelectProps,
  Button,
  composeRenderProps,
  Header,
  ListBox,
  ListBoxItem,
  type ListBoxItemProps,
  ListBoxSection,
  type ListBoxSectionProps,
  SelectValue,
} from "react-aria-components";
import { Popover } from "../Popover/Popover.tsx";
import { joinClasses } from "../shared/classes.ts";
import {
  FieldDescription,
  FieldError,
  type FieldErrorMessage,
  FieldLabel,
} from "../shared/field/FieldParts.tsx";

// The Select root takes the React Aria Select props unchanged, except that its children are the
// options and sections (SelectItem and SelectSection), which the list renders. label, description,
// errorMessage and isOptional are visual, rendered by the shared field parts (design.md D10).
export interface SelectProps
  extends Omit<
    AriaSelectProps<object>,
    "children" | "label" | "description" | "errorMessage"
  > {
  /** The options and sections, as SelectItem and SelectSection elements. */
  children: ReactNode;
  /** The label, in the uppercase label style. */
  label?: ReactNode;
  /** Help text, linked to the trigger as its description. */
  description?: ReactNode;
  /** The error text, shown while the select is invalid. A string, or a function of the validation result. */
  errorMessage?: FieldErrorMessage;
  /** Appends "(optional)" to the label. Required selects show no asterisk. */
  isOptional?: boolean;
}

// A field-styled trigger that opens a list in a popover as wide as the trigger (openspec task 8.1).
// React Aria provides the trigger, the list, the keyboard, the focus return and the validation.
export const Select = forwardRef(function Select(
  props: SelectProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const {
    children,
    label,
    description,
    errorMessage,
    isOptional = false,
    className,
    ...rest
  } = props;
  return (
    <AriaSelect
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-select", custom),
      )}
    >
      {label ? <FieldLabel isOptional={isOptional}>{label}</FieldLabel> : null}
      <Button className="psmc-ui-field-control psmc-ui-select__trigger">
        <SelectValue className="psmc-ui-select__value" />
        <ChevronDown aria-hidden="true" className="psmc-ui-select__chevron" />
      </Button>
      {description ? <FieldDescription>{description}</FieldDescription> : null}
      <FieldError message={errorMessage} />
      <Popover className="psmc-ui-select__popover">
        <ListBox className="psmc-ui-select__list">{children}</ListBox>
      </Popover>
    </AriaSelect>
  );
});

export interface SelectItemProps
  extends Omit<ListBoxItemProps<object>, "children"> {
  /** The option text. */
  children: ReactNode;
}

// One option. The check is always rendered and shown by CSS on the selected state (data-selected).
export const SelectItem = forwardRef(function SelectItem(
  props: SelectItemProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { children, className, ...rest } = props;
  return (
    <ListBoxItem
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-select__option", custom),
      )}
    >
      <span className="psmc-ui-select__option-label">{children}</span>
      <Check aria-hidden="true" className="psmc-ui-select__check" />
    </ListBoxItem>
  );
});

export interface SelectSectionProps
  extends Omit<
    ListBoxSectionProps<object>,
    "children" | "className" | "title"
  > {
  /** The section heading, in the overline style. React Aria names the group after it. */
  title: ReactNode;
  /** The options of the section, as SelectItem elements. */
  children: ReactNode;
  /** Appended to the section's classes. */
  className?: string;
}

// A group of options with an uppercase heading and a rule above every section after the first.
export const SelectSection = forwardRef(function SelectSection(
  props: SelectSectionProps,
  ref: ForwardedRef<HTMLElement>,
) {
  const { title, children, className, ...rest } = props;
  return (
    <ListBoxSection
      {...rest}
      ref={ref}
      className={joinClasses("psmc-ui-select__section", className)}
    >
      <Header className="psmc-ui-select__section-title">{title}</Header>
      {children}
    </ListBoxSection>
  );
});
