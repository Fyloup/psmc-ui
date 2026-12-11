import { ChevronRight } from "@fyloup/psmc-icons";
import type { CSSProperties, ReactNode } from "react";
import {
  Tree as AriaTree,
  TreeItem as AriaTreeItem,
  type TreeItemProps as AriaTreeItemProps,
  type TreeProps as AriaTreeProps,
  Button,
  composeRenderProps,
  TreeItemContent,
} from "react-aria-components";
import { joinClasses } from "../shared/classes.ts";

// Tree and TreeItem are React Aria's components with their props unchanged (design.md P2). The visual props are
// title, icon and actions on TreeItem. Indentation comes from React Aria's level, written to --psmc-ui-tree-level.

export interface TreeProps<T extends object> extends AriaTreeProps<T> {}

// The tree fills its container: the width is set by the page layout, not by the component.
export function Tree<T extends object>(props: TreeProps<T>) {
  const { className, ...rest } = props;
  return (
    <AriaTree
      {...rest}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-tree", custom),
      )}
    />
  );
}

export interface TreeItemProps<T extends object = object>
  extends Omit<AriaTreeItemProps<T>, "style" | "children"> {
  /** The nested TreeItem elements of this row. */
  children?: ReactNode;
  /** The title, in the body-sm style. Its text is also the item's textValue unless textValue is set. */
  title?: ReactNode;
  /** The icon before the title (icon-md, ink-subtle). Pass a Lucide icon from @fyloup/psmc-icons. */
  icon?: ReactNode;
  /** Row actions, normally tertiary sm IconButtons, shown on hover and on keyboard focus. */
  actions?: ReactNode;
}

// A row with a chevron when it has children. The chevron is React Aria's expand button (slot "chevron"), named by
// React Aria as Expand or Collapse.
export function TreeItem<T extends object = object>(props: TreeItemProps<T>) {
  const { title, icon, actions, className, children, ...rest } = props;
  return (
    <AriaTreeItem
      {...rest}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-tree-item", custom),
      )}
      style={({ level }) =>
        ({ "--psmc-ui-tree-level": level - 1 }) as CSSProperties
      }
    >
      <TreeItemContent>
        {({ hasChildItems }) => (
          <>
            <span className="psmc-ui-tree-item__toggle">
              {hasChildItems ? (
                <Button slot="chevron" className="psmc-ui-tree-item__chevron">
                  <ChevronRight aria-hidden="true" />
                </Button>
              ) : null}
            </span>
            {icon ? (
              <span className="psmc-ui-tree-item__icon" aria-hidden="true">
                {icon}
              </span>
            ) : null}
            <span className="psmc-ui-tree-item__title psmc-ui-text-body-sm">
              {title}
            </span>
            {actions ? (
              <span className="psmc-ui-tree-item__actions">{actions}</span>
            ) : null}
          </>
        )}
      </TreeItemContent>
      {children}
    </AriaTreeItem>
  );
}
