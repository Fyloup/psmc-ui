import { Search, X } from "@fyloup/psmc-icons";
import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  SearchField as AriaSearchField,
  type SearchFieldProps as AriaSearchFieldProps,
  Button,
  composeRenderProps,
  Group,
  Input,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";
import {
  FieldDescription,
  FieldError,
  type FieldErrorMessage,
  FieldLabel,
} from "../shared/field/FieldParts.tsx";

// The SearchField props are the React Aria props, unchanged, except that the children are rendered by
// the component. label, description, errorMessage, isOptional and placeholder are visual, rendered by the
// shared field parts. Without a label, give the field an aria-label (the label may be visually hidden
// when the context is clear, but the field still needs a name).
export interface SearchFieldProps
  extends Omit<AriaSearchFieldProps, "children"> {
  /** The label, in the uppercase label style. Optional when aria-label names the field. */
  label?: ReactNode;
  /** Help text, linked to the input as its description. */
  description?: ReactNode;
  /** The error text, shown while the field is invalid. A string, or a function of the validation result. */
  errorMessage?: FieldErrorMessage;
  /** Appends "(optional)" to the label. Required fields show no asterisk. */
  isOptional?: boolean;
  /** The placeholder text, shown while the input is empty. */
  placeholder?: string;
}

// A search input with a Search icon before the text. While there is text, a field button clears it
// (React Aria's clear button: Escape clears too), and Enter submits through onSubmit.
export const SearchField = forwardRef(function SearchField(
  props: SearchFieldProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const {
    label,
    description,
    errorMessage,
    isOptional = false,
    placeholder,
    className,
    ...rest
  } = props;
  return (
    <AriaSearchField
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-search-field", custom),
      )}
    >
      {(state) => (
        <>
          {label ? (
            <FieldLabel isOptional={isOptional}>{label}</FieldLabel>
          ) : null}
          <Group
            className="psmc-ui-field-control psmc-ui-search-field__control"
            isDisabled={state.isDisabled}
            isInvalid={state.isInvalid}
          >
            <Search aria-hidden="true" className="psmc-ui-search-field__icon" />
            <Input
              className="psmc-ui-search-field__input"
              placeholder={placeholder}
            />
            {state.isEmpty ? null : (
              <Button className="psmc-ui-field-button">
                <X aria-hidden="true" />
              </Button>
            )}
          </Group>
          {description ? (
            <FieldDescription>{description}</FieldDescription>
          ) : null}
          <FieldError message={errorMessage} />
        </>
      )}
    </AriaSearchField>
  );
});
