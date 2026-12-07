import { X } from "@fyloup/psmc-icons";
import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
  Tag as AriaTag,
  TagGroup as AriaTagGroup,
  type TagGroupProps as AriaTagGroupProps,
  type TagProps as AriaTagProps,
  Button,
  composeRenderProps,
  TagList,
  type TagListRenderProps,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";
import { FieldDescription, FieldLabel } from "../shared/field/FieldParts.tsx";

// The TagGroup props are the React Aria props, unchanged (selectionMode, selectedKeys, onSelectionChange,
// onRemove, isDisabled and the rest). label, description and isOptional are visual. renderEmptyState is React Aria's
// TagList prop, passed through here. React Aria's
// TagGroup has no validation, so there is no errorMessage. The children are Tag elements, rendered in a TagList.
export interface TagGroupProps
  extends Omit<AriaTagGroupProps, "children" | "label" | "description"> {
  /** The group label, in the uppercase label style, above the tags. */
  label?: ReactNode;
  /** Help text under the label, in the caption style. */
  description?: ReactNode;
  /** Appends "(optional)" to the label. Required groups show no asterisk. */
  isOptional?: boolean;
  /** Shown in place of the tags when there are none. React Aria's TagList render function, passed through; its output is set in the caption style. */
  renderEmptyState?: (props: TagListRenderProps) => ReactNode;
  /** The Tag elements. */
  children?: ReactNode;
}

// A row of tags (reference .psmc-taglist) with an optional label. The tags are chip-height pills: selected
// tags take brand-soft, and removable tags show a remove button. Backspace removes the focused tag (React Aria).
export const TagGroup = forwardRef(function TagGroup(
  props: TagGroupProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const {
    label,
    description,
    isOptional = false,
    renderEmptyState,
    children,
    className,
    ...rest
  } = props;
  return (
    <AriaTagGroup
      {...rest}
      ref={ref}
      className={joinClasses("psmc-ui-tag-group", className)}
    >
      {label ? <FieldLabel isOptional={isOptional}>{label}</FieldLabel> : null}
      {description ? <FieldDescription>{description}</FieldDescription> : null}
      <TagList
        className="psmc-ui-tag-group__list"
        renderEmptyState={
          renderEmptyState
            ? (renderProps) => (
                <div className="psmc-ui-tag-group__empty">
                  {renderEmptyState(renderProps)}
                </div>
              )
            : undefined
        }
      >
        {children}
      </TagList>
    </AriaTagGroup>
  );
});

export interface TagProps extends Omit<AriaTagProps, "children"> {
  /** The tag text. */
  children: ReactNode;
}

// One tag. Its remove button is React Aria's (slot "remove"), shown only when the group allows removing.
export const Tag = forwardRef(function Tag(
  props: TagProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { children, className, textValue, ...rest } = props;
  return (
    <AriaTag
      {...rest}
      ref={ref}
      // Typeahead and removal read textValue. The label is wrapped, so it is passed here when children is text.
      textValue={
        textValue ?? (typeof children === "string" ? children : undefined)
      }
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-chip", custom),
      )}
    >
      {({ allowsRemoving }) => (
        <>
          <span className="psmc-ui-chip__label">{children}</span>
          {allowsRemoving ? (
            <Button slot="remove" className="psmc-ui-chip__remove">
              <X aria-hidden="true" />
            </Button>
          ) : null}
        </>
      )}
    </AriaTag>
  );
});
