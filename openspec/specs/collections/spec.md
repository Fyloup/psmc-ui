# collections Specification

## Purpose

Provides the PSMC interactive collections (Table, GridList and Tree): React Aria collection components with the PSMC row, header and selection styling applied, and React Aria's keyboard navigation, selection, sorting and expansion left unchanged.

## Requirements

### Requirement: Table
`Table`, `TableHeader`, `Column`, `TableBody`, `Row` and `Cell` SHALL wrap their React Aria counterparts with the props unchanged. The table SHALL sit on a `surface-raised` panel with `radius-lg`, column headers in `overline` `ink-subtle`, cells in `body-sm` `ink`, and rows separated by 1px `line` rules with no zebra striping and no rule under the last row.

#### Scenario: Keyboard navigation
- **WHEN** a Table has keyboard focus on a cell and the user presses the down arrow
- **THEN** focus moves to the cell below, as React Aria provides

#### Scenario: Status in a cell
- **WHEN** the Table reference story is rendered
- **THEN** its status column shows a `StatusBadge` in each cell, as the reference preview does

### Requirement: Table cell alignment
`Column` and `Cell` SHALL accept a visual `align` prop (`start` by default, or `end`). End-aligned cells SHALL use tabular numerals. A `Cell` SHALL accept a visual `tone` prop (`default` or `muted`), where `muted` renders the text in `ink-muted`.

#### Scenario: Numeric column
- **WHEN** a column and its cells are rendered with `align="end"`
- **THEN** the header and the values are right-aligned and the values use tabular numerals

### Requirement: Table sorting
A Column with React Aria's `allowsSorting` SHALL show the sort direction React Aria exposes: the sorted header text turns `ink` and shows a 14px `brand-strong` arrow, up for ascending and down for descending. psmc-ui SHALL NOT sort the rows: the consumer sorts on `onSortChange`.

#### Scenario: Sort by a column
- **WHEN** the user presses a sortable "Budget" header
- **THEN** `onSortChange` is called, the header has the `aria-sort` value React Aria sets, and it shows the `brand-strong` arrow for that direction

### Requirement: Table selection and row states
With `selectionMode="multiple"`, a selection column SHALL hold the psmc-ui `Checkbox` in React Aria's `selection` slot, and the header checkbox SHALL be indeterminate when only some rows are selected. A selected row SHALL be `brand-soft`, a hovered row `surface`, and a keyboard-focused row SHALL show the focus ring inside its edges. With `selectionMode="single"`, rows SHALL select with the `brand-soft` background and no checkbox column.

#### Scenario: Partial selection
- **WHEN** two of five rows are selected in a Table with `selectionMode="multiple"`
- **THEN** those rows are `brand-soft` and the header checkbox is indeterminate

### Requirement: Table resizing
`ResizableTableContainer` and `ColumnResizer` SHALL wrap their React Aria counterparts with the props unchanged. The resizer SHALL be a 1px `line` handle that turns `brand-strong` on hover, while resizing and with keyboard focus.

#### Scenario: Keyboard resize
- **WHEN** a ColumnResizer has keyboard focus and the user presses the right arrow
- **THEN** the column widens as React Aria provides and the handle is `brand-strong`

### Requirement: Table empty and loading states
The Table body SHALL style React Aria's `renderEmptyState` output as a centred `body-sm` `ink-subtle` message. `TableLoadMoreItem` SHALL be re-exported with a row that holds an indeterminate psmc-ui `ProgressBar`. psmc-ui SHALL NOT load data.

#### Scenario: Empty table
- **WHEN** a Table body has no rows and the consumer passes `renderEmptyState`
- **THEN** its content is centred in `ink-subtle`

### Requirement: GridList
`GridList` and `GridListItem` SHALL wrap their React Aria counterparts with the props unchanged, as rows of at least `gridrow-min-height` on a `surface-raised` panel with `radius-lg`, spaced by `hairline-gap`. A row SHALL be selected `brand-soft`, hovered `surface`, and show the focus ring inside its edges on keyboard focus.

#### Scenario: Arrow keys reach row actions
- **WHEN** a GridList row has keyboard focus and the user presses the right arrow
- **THEN** focus moves into the row's first action, as React Aria provides

### Requirement: GridList row content
`GridListItem` SHALL accept the visual props `media`, `title`, `description` and `actions`: an optional `media-sm` `brand-soft` media slot, the title in `body-sm` `ink`, the description in `caption` `ink-subtle`, and actions at the end (normally tertiary sm `IconButton`s). With `selectionMode`, the row SHALL start with the psmc-ui `Checkbox` in the `selection` slot.

#### Scenario: File row
- **WHEN** `<GridListItem title="cv-2026.pdf" description="PDF · 240 KB" actions={…}>` is rendered
- **THEN** the row shows the title, the description below it and the actions on the right

### Requirement: GridList layouts and empty state
With React Aria's `layout="grid"`, the items SHALL be `surface-raised` `radius-lg` cards with `space-4` padding, in columns of at least `grid-item-min-width` with `space-4` gaps and no shared panel. A card SHALL show its media on top at `grid-item-media-ratio` with an `icon-xl` `brand-strong` icon, then, `space-3` below, the title and description with the actions at the end. The list SHALL style `renderEmptyState` output in `body-sm` `ink-subtle`.

#### Scenario: Card grid
- **WHEN** a GridList with `layout="grid"` holds four items
- **THEN** the items wrap into columns and arrow keys move in two dimensions, as React Aria provides

### Requirement: GridList card states
With `selectionMode`, a card's Checkbox SHALL sit on the media's top corner, `space-6` from the card's edges. A hovered card SHALL have a `line-strong` outline; a selected card SHALL be `brand-soft` with a `brand-strong` outline and a `surface-raised` media; a keyboard-focused card SHALL show the focus ring outside it, offset by `focus-ring-offset`.

#### Scenario: Selected card
- **WHEN** a card of a GridList with `layout="grid"` and `selectionMode="multiple"` is selected
- **THEN** it is `brand-soft` with a `brand-strong` outline, its media turns `surface-raised` and its checkbox on the media is checked

### Requirement: Drag and drop indicator
psmc-ui SHALL re-export React Aria's `useDragAndDrop` unchanged and provide a styled `DropIndicator`, a `drop-indicator` thick `brand-strong` line between rows, drawn vertically and centred in the gap between cards in the grid layout. psmc-ui SHALL NOT reorder data: the consumer handles `onReorder`.

#### Scenario: Reorder
- **WHEN** a row is dragged between two rows of a GridList that uses `useDragAndDrop` with `DropIndicator`
- **THEN** the `brand-strong` line shows the drop position, and `onReorder` is called on drop

### Requirement: Tree
`Tree` and `TreeItem` SHALL wrap their React Aria counterparts with the props unchanged, as `row-height` rows indented by `tree-indent` per level. `TreeItem` SHALL accept the visual props `title` and `icon`: an `icon-md` `ink-subtle` icon and the title in `body-sm` `ink`. A parent row SHALL start with an `icon-sm` `ChevronRight` that turns 90° when expanded.

#### Scenario: Expand with the keyboard
- **WHEN** a collapsed parent row has keyboard focus and the user presses the right arrow
- **THEN** it expands as React Aria provides, its children appear indented by one more level and its chevron points down

### Requirement: Tree row states
A Tree row SHALL be hovered `surface`, selected `brand-soft`, and show the focus ring inside its edges on keyboard focus. A row MAY hold tertiary sm `IconButton` actions, passed as the visual `actions` prop.

#### Scenario: Selected row
- **WHEN** a Tree with `selectionMode="single"` has "bundle.css" selected
- **THEN** that row is `brand-soft` and has `aria-selected="true"`
