---
"@fyloup/psmc-ui": minor
"@fyloup/psmc-tokens": minor
"@fyloup/psmc-biome-config": minor
---

Phase 3a: collections, dates and status.

- New components: Table (with TableHeader, Column, TableBody, Row, Cell, ResizableTableContainer, ColumnResizer and TableLoadMoreItem), GridList (with GridListItem and DropIndicator), Tree (with TreeItem), DateField and TimeField, DatePicker and DateRangePicker, Calendar and RangeCalendar, and StatusBadge. Table and GridList selection uses the psmc-ui Checkbox, and the collection helpers useDragAndDrop, useListData, useTreeData and useAsyncList are re-exported unchanged.
- Dates use `@internationalized/date` values, as React Aria does. Install that package in your app to build them (`bun add @internationalized/date`).
- Tokens: new `calendar-weekday-height`, `date-segment-padding-y`, `date-segment-padding-x`, `drop-indicator`, `badge-height`, the `calendar-day` and `badge` text styles, and a `layout` family. The default widths (`field-width`, `calendar-width`, `modal-sm` and the others) moved from `tokens.size` to `tokens.layout`. The CSS variable names are unchanged.
- Consumer lint: a raw `<table>` is now an error (use Table), and so are the `datetime-local`, `month` and `week` inputs (use DateField or DatePicker) and `type="time"` (use TimeField). Existing raw tables and time inputs in your app will be flagged; replace them with the components above.
