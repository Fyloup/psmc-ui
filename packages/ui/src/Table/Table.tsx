import { ArrowDown, ArrowUp } from "@fyloup/psmc-icons";
import {
  type ForwardedRef,
  forwardRef,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  Cell as AriaCell,
  type CellProps as AriaCellProps,
  Column as AriaColumn,
  type ColumnProps as AriaColumnProps,
  ColumnResizer as AriaColumnResizer,
  type ColumnResizerProps as AriaColumnResizerProps,
  ResizableTableContainer as AriaResizableTableContainer,
  type ResizableTableContainerProps as AriaResizableTableContainerProps,
  Row as AriaRow,
  type RowProps as AriaRowProps,
  Table as AriaTable,
  TableBody as AriaTableBody,
  type TableBodyProps as AriaTableBodyProps,
  TableHeader as AriaTableHeader,
  type TableHeaderProps as AriaTableHeaderProps,
  TableLoadMoreItem as AriaTableLoadMoreItem,
  type TableLoadMoreItemProps as AriaTableLoadMoreItemProps,
  type TableProps as AriaTableProps,
  composeRenderProps,
  useTableOptions,
} from "react-aria-components";
import { Checkbox } from "../Checkbox/Checkbox.tsx";
import { ProgressBar } from "../ProgressBar/ProgressBar.tsx";
import { joinClasses } from "../shared/classes.ts";

// Table, TableHeader, Column, TableBody, Row, Cell, ResizableTableContainer, ColumnResizer and TableLoadMoreItem
// are React Aria's components with their props unchanged (design.md P2, P3). The visual props are align (Column and
// Cell), tone (Cell) and the psmc-ui Checkbox in the selection column. psmc-ui does not sort, load or select data.

export type TableProps = AriaTableProps;

// The panel is a surface-raised box with the reference padding. The table is inside it.
export const Table = forwardRef(function Table(
  props: TableProps,
  ref: ForwardedRef<HTMLTableElement>,
) {
  const { className, ...rest } = props;
  return (
    <div className="psmc-ui-table-panel">
      <AriaTable
        {...rest}
        ref={ref}
        className={composeRenderProps(className, (custom) =>
          joinClasses("psmc-ui-table", custom),
        )}
      />
    </div>
  );
});

// With multiple selection and checkboxes, the table gets a selection column. React Aria does not add it, so
// TableHeader and Row add it here (design.md P3). Apps write only their data columns.
function useSelectionColumn(): boolean {
  const { selectionMode, selectionBehavior } = useTableOptions();
  return selectionMode === "multiple" && selectionBehavior === "toggle";
}

export interface TableHeaderProps<T extends object>
  extends AriaTableHeaderProps<T> {}

export function TableHeader<T extends object>(props: TableHeaderProps<T>) {
  const { children, className, columns, ...rest } = props;
  const showSelection = useSelectionColumn();
  const selectionColumn = showSelection ? (
    <Column className="psmc-ui-column--selection">
      <Checkbox slot="selection" />
    </Column>
  ) : null;
  return (
    <AriaTableHeader
      {...rest}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-table-header", custom),
      )}
      columns={columns}
    >
      {typeof children === "function" ? (
        (item: T) => (
          <>
            {selectionColumn}
            {children(item)}
          </>
        )
      ) : (
        <>
          {selectionColumn}
          {children}
        </>
      )}
    </AriaTableHeader>
  );
}

export interface ColumnProps extends Omit<AriaColumnProps, "children"> {
  /** Aligns the header and its values. End alignment also uses tabular numerals in the cells. */
  align?: "start" | "end";
  /** The column title, in the overline style. */
  children?: ReactNode;
}

// Shows the sort arrow from React Aria's sortDirection (aria-sort is set by React Aria, so the arrow is hidden).
export const Column = forwardRef(function Column(
  props: ColumnProps,
  ref: ForwardedRef<HTMLTableHeaderCellElement>,
) {
  const { align = "start", children, className, ...rest } = props;
  return (
    <AriaColumn
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom, renderProps) =>
        joinClasses(
          "psmc-ui-column",
          "psmc-ui-text-overline",
          align === "end" && "psmc-ui-column--end",
          renderProps.sortDirection && "psmc-ui-column--sorted",
          custom,
        ),
      )}
    >
      {({ sortDirection }) => (
        <>
          {children}
          {sortDirection ? (
            sortDirection === "ascending" ? (
              <ArrowUp aria-hidden="true" className="psmc-ui-column__sort" />
            ) : (
              <ArrowDown aria-hidden="true" className="psmc-ui-column__sort" />
            )
          ) : null}
        </>
      )}
    </AriaColumn>
  );
});

export interface TableBodyProps<T extends object>
  extends AriaTableBodyProps<T> {}

// The empty state is centred in ink-subtle (design.md P3). The consumer's renderEmptyState still decides the content.
export function TableBody<T extends object>(props: TableBodyProps<T>) {
  const { renderEmptyState, className, ...rest } = props;
  return (
    <AriaTableBody
      {...rest}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-table-body", custom),
      )}
      renderEmptyState={
        renderEmptyState
          ? (values) => (
              <div className="psmc-ui-table-empty psmc-ui-text-body-sm">
                {renderEmptyState(values)}
              </div>
            )
          : undefined
      }
    />
  );
}

export interface RowProps<T extends object> extends AriaRowProps<T> {}

export function Row<T extends object>(props: RowProps<T>) {
  const { children, className, columns, ...rest } = props;
  const showSelection = useSelectionColumn();
  const selectionCell = showSelection ? (
    <Cell className="psmc-ui-cell--selection">
      <Checkbox slot="selection" />
    </Cell>
  ) : null;
  return (
    <AriaRow
      {...rest}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-row", custom),
      )}
      columns={columns}
    >
      {typeof children === "function" ? (
        (item: T) => (
          <>
            {selectionCell}
            {children(item)}
          </>
        )
      ) : (
        <>
          {selectionCell}
          {children}
        </>
      )}
    </AriaRow>
  );
}

export interface CellProps extends AriaCellProps {
  /** Aligns the value. End alignment uses tabular numerals. */
  align?: "start" | "end";
  /** muted draws the value in ink-muted, for secondary values. */
  tone?: "default" | "muted";
}

export const Cell = forwardRef(function Cell(
  props: CellProps,
  ref: ForwardedRef<HTMLTableCellElement>,
) {
  const { align = "start", tone = "default", className, ...rest } = props;
  return (
    <AriaCell
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses(
          "psmc-ui-cell",
          "psmc-ui-text-body-sm",
          align === "end" && "psmc-ui-cell--end",
          tone === "muted" && "psmc-ui-cell--muted",
          custom,
        ),
      )}
    />
  );
});

export type ResizableTableContainerProps = AriaResizableTableContainerProps;

export const ResizableTableContainer = forwardRef(
  function ResizableTableContainer(
    props: ResizableTableContainerProps,
    ref: ForwardedRef<HTMLDivElement>,
  ) {
    const { className, ...rest } = props;
    return (
      <AriaResizableTableContainer
        {...rest}
        ref={ref}
        className={joinClasses(
          "psmc-ui-resizable-table",
          typeof className === "string" ? className : undefined,
        )}
      />
    );
  },
);

export type ColumnResizerProps = AriaColumnResizerProps;

// A 1px line in the column edge (design.md P3). It turns brand-strong on hover, while resizing and on keyboard focus.
export const ColumnResizer = forwardRef(function ColumnResizer(
  props: ColumnResizerProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { className, ...rest } = props;
  return (
    <AriaColumnResizer
      {...rest}
      ref={ref}
      className={composeRenderProps(className, (custom) =>
        joinClasses("psmc-ui-column-resizer", custom),
      )}
    />
  );
});

export interface TableLoadMoreItemProps
  extends Omit<AriaTableLoadMoreItemProps, "children"> {
  /** The content of the loading row. Defaults to an indeterminate ProgressBar. */
  children?: ReactNode;
}

// The row shown while more rows load (design.md P3). psmc-ui does not load data: the consumer sets isLoading.
export function TableLoadMoreItem(props: TableLoadMoreItemProps): ReactElement {
  const { children, className, ...rest } = props;
  return (
    <AriaTableLoadMoreItem
      {...rest}
      className={joinClasses(
        "psmc-ui-table-load-more",
        typeof className === "string" ? className : undefined,
      )}
    >
      <div className="psmc-ui-table-load-more__bar">
        {children ?? (
          <ProgressBar isIndeterminate aria-label="Loading more rows" />
        )}
      </div>
    </AriaTableLoadMoreItem>
  );
}
