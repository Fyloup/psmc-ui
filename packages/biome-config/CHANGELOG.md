# @fyloup/psmc-biome-config

## 0.3.0

### Minor Changes

- d6e2992: Phase 3a: collections, dates and status.
  - New components: Table (with TableHeader, Column, TableBody, Row, Cell, ResizableTableContainer, ColumnResizer and TableLoadMoreItem), GridList (with GridListItem and DropIndicator), Tree (with TreeItem), DateField and TimeField, DatePicker and DateRangePicker, Calendar and RangeCalendar, and StatusBadge. Table and GridList selection uses the psmc-ui Checkbox, and the collection helpers useDragAndDrop, useListData, useTreeData and useAsyncList are re-exported unchanged.
  - Dates use `@internationalized/date` values, as React Aria does. Install that package in your app to build them (`bun add @internationalized/date`).
  - Tokens: new `calendar-weekday-height`, `date-segment-padding-y`, `date-segment-padding-x`, `drop-indicator`, `badge-height`, the `calendar-day` and `badge` text styles, and a `layout` family. The default widths (`field-width`, `calendar-width`, `modal-sm` and the others) moved from `tokens.size` to `tokens.layout`. The CSS variable names are unchanged.
  - Consumer lint: a raw `<table>` is now an error (use Table), and so are the `datetime-local`, `month` and `week` inputs (use DateField or DatePicker) and `type="time"` (use TimeField). Existing raw tables and time inputs in your app will be flagged; replace them with the components above.

## 0.2.0

### Minor Changes

- d8dcc8f: Phase 2 components: ToggleButton, ToggleButtonGroup, Toolbar, SearchField, NumberField, Slider, DropZone and FileTrigger, ComboBox, ListBox, TagGroup, Menu, Breadcrumbs, Disclosure, ProgressBar, Meter, and the UNSTABLE_ Toast parts (ToastRegion, Toast, ToastQueue). The Select option style moves to a shared module with no visual change. Tokens: segment-height, segment-inset, slider-hit, slider-width, slider-thumb-border, slider-thumb-border-hover, meter-width and number-field-width. Biome config: no-raw-search, no-raw-number and no-raw-file rules, and progress, meter and details restricted elements.
