import {
  createContext,
  type ForwardedRef,
  forwardRef,
  type ReactNode,
  useContext,
} from "react";
import {
  DropIndicator as AriaDropIndicator,
  type DropIndicatorProps as AriaDropIndicatorProps,
  GridList as AriaGridList,
  GridListItem as AriaGridListItem,
  type GridListItemProps as AriaGridListItemProps,
  type GridListProps as AriaGridListProps,
  composeRenderProps,
} from "react-aria-components";
import { Checkbox } from "../Checkbox/Checkbox.tsx";
import { joinClasses } from "../shared/classes.ts";

// GridList and GridListItem are React Aria's components with their props unchanged (design.md P2, P5). The
// visual props are on GridListItem only: media, title, description and actions. psmc-ui does not reorder data.

export interface GridListProps<T extends object> extends AriaGridListProps<T> {}

// The list's layout, read by GridListItem: a grid item puts its media on top and its title and actions below.
const LayoutContext = createContext<"stack" | "grid">("stack");

// The rows sit on a surface-raised panel in the stack layout. In the grid layout each item is a compact card on
// the page, so the list itself draws no panel (design.md P3, the grid layout is styled in GridList.css).
export function GridList<T extends object>(props: GridListProps<T>) {
  const { className, layout = "stack", renderEmptyState, ...rest } = props;
  return (
    <LayoutContext.Provider value={layout}>
      <div
        className={joinClasses(
          "psmc-ui-grid-list-panel",
          layout === "grid" && "psmc-ui-grid-list-panel--grid",
        )}
      >
        <AriaGridList
          {...rest}
          layout={layout}
          className={composeRenderProps(className, (custom) =>
            joinClasses(
              "psmc-ui-grid-list",
              layout === "grid" && "psmc-ui-grid-list--grid",
              custom,
            ),
          )}
          renderEmptyState={
            renderEmptyState
              ? (values) => (
                  <div className="psmc-ui-grid-list-empty psmc-ui-text-body-sm">
                    {renderEmptyState(values)}
                  </div>
                )
              : undefined
          }
        />
      </div>
    </LayoutContext.Provider>
  );
}

export interface GridListItemProps<T extends object = object>
  extends Omit<AriaGridListItemProps<T>, "children"> {
  /** The media slot: an icon in a media-sm brand-soft square at the start of the row, or the top of a grid card. */
  media?: ReactNode;
  /** The title, in the body-sm style. */
  title?: ReactNode;
  /** The second line, in the caption style. */
  description?: ReactNode;
  /** Row actions, normally tertiary sm IconButtons, shown at the end of the row. */
  actions?: ReactNode;
}

// With selectionMode, the row starts with the psmc-ui Checkbox in React Aria's selection slot (design.md P3). In
// the grid layout the media fills the top of the card, the checkbox sits on its top corner, and the title and
// actions share the foot of the card.
export function GridListItem<T extends object = object>(
  props: GridListItemProps<T>,
) {
  const { media, title, description, actions, className, ...rest } = props;
  const layout = useContext(LayoutContext);
  const body =
    title || description ? (
      <span className="psmc-ui-grid-list-item__body">
        {title ? (
          <span className="psmc-ui-grid-list-item__title psmc-ui-text-body-sm">
            {title}
          </span>
        ) : null}
        {description ? (
          <span className="psmc-ui-grid-list-item__description psmc-ui-text-caption">
            {description}
          </span>
        ) : null}
      </span>
    ) : null;
  const actionGroup = actions ? (
    <span className="psmc-ui-grid-list-item__actions">{actions}</span>
  ) : null;
  return (
    <AriaGridListItem
      {...rest}
      className={composeRenderProps(className, (custom) =>
        joinClasses(
          "psmc-ui-grid-list-item",
          layout === "grid" && "psmc-ui-grid-list-item--grid",
          custom,
        ),
      )}
    >
      {({ selectionMode, selectionBehavior }) => (
        <>
          {selectionMode === "multiple" && selectionBehavior === "toggle" ? (
            <Checkbox slot="selection" />
          ) : null}
          {media ? (
            <span className="psmc-ui-grid-list-item__media" aria-hidden="true">
              {media}
            </span>
          ) : null}
          {layout === "grid" ? (
            <span className="psmc-ui-grid-list-item__foot">
              {body}
              {actionGroup}
            </span>
          ) : (
            <>
              {body}
              {actionGroup}
            </>
          )}
        </>
      )}
    </AriaGridListItem>
  );
}

export type DropIndicatorProps = Omit<AriaDropIndicatorProps, "render">;

// The insertion line of a drag (design.md P7). It is drawn only while it is the drop target.
export const DropIndicator = forwardRef(function DropIndicator(
  props: DropIndicatorProps,
  ref: ForwardedRef<HTMLElement>,
) {
  const { className, ...rest } = props;
  return (
    <AriaDropIndicator
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-drop-indicator", custom),
      )}
    />
  );
});
