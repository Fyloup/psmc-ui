# Design

## Context

See proposal.md for why and what. Phases 1 and 2 set the conventions this change follows unchanged: one folder per component (`Name.tsx`, `Name.css`, `Name.stories.tsx`, `Name.test.tsx`, `contrast.ts`, `index.ts`), React Aria props passed through, visual props only, `psmc-ui-` classes, tokens only, data-attribute states, the shared field parts in `packages/ui/src/shared/field/`, the shared option module in `shared/collection/`, reference captures and `PARITY.md`, and Docker baselines.

Facts checked against the installed packages:

- `react-aria-components` 1.22.1 exports every Phase 3a component under stable names: `Table`, `TableHeader`, `Column`, `TableBody`, `Row`, `Cell`, `ResizableTableContainer`, `ColumnResizer`, `TableLoadMoreItem`, `useTableOptions`, `GridList`, `GridListItem`, `Tree`, `TreeItem`, `TreeItemContent`, `DateField`, `TimeField`, `DateInput`, `DateSegment`, `DatePicker`, `DateRangePicker`, `Calendar`, `RangeCalendar`, `CalendarGrid`, `CalendarCell`, `DropIndicator`, `useDragAndDrop`, `useListData`, `useTreeData` and `useAsyncList`.
- `CalendarCell` exposes `isToday`, `isOutsideMonth`, `isUnavailable`, `isSelectionStart` and `isSelectionEnd`, so every README day state maps to a data attribute.
- `GridList` exposes `layout` (`stack` or `grid`), and `TreeItemContent` exposes `isExpanded`, `hasChildItems` and `level`.
- The psmc-ui `Checkbox` spreads its remaining props onto React Aria's `Checkbox`, so it works in the `selection` slot without change.
- The consumer lint forbids importing `react-aria-components`, `react-aria` and `react-stately` in apps. Any React Aria helper an app needs must come from psmc-ui.
- `@internationalized/date` is a dependency of React Aria, and the lint does not restrict it.

## Goals / Non-Goals

**Goals**
- Ship the six component families with the reference look, every README state, and React Aria's behaviour untouched.
- Keep date values and collection data in React Aria's own shapes, so React Aria's documentation applies directly.

**Non-Goals**
- Data handling: sorting, loading, filtering and reordering stay with the consumer.
- Phase 3b components.

## Decisions

### P0. Missing tokens were added upstream first (owner decision, as in Phase 2)
The reference used values that had no token. The owner added them to the PSMC Claude Design system and the mirror is synced (version `1796649136-dbc6`), with these names:

| Token | Value | Used by |
|---|---|---|
| `calendar-weekday-height` (size) | 32px | Calendar weekday row |
| `date-segment-padding-y` (size) | 1px | focused date segment |
| `date-segment-padding-x` (size) | 2px | focused date segment |
| `badge-height` (size) | 24px | StatusBadge |
| `drop-indicator` (stroke) | 2px | drag insertion line |
| `calendar-day` (text style) | 14px / 16px, weight 400 | calendar day number |
| `badge` (text style) | 12px / 16px, weight 500 | StatusBadge label |

The same update moved the default widths (`field-width`, `calendar-width`, `modal-sm` and the others) from `size` into a new `layout` family. The CSS variables keep their names, so no component CSS changes. The tokens package now exports `tokens.layout` and `tokens.size` no longer lists the widths; the changeset says so. The skill's token section names the new family and the two new text styles.

Every other value maps to an existing token: Tree rows `row-height`, indentation `tree-indent`, GridList rows `gridrow-min-height` and media `media-sm`, the Calendar width `calendar-width`, days `option-height`, the today ring `border-strong`, icons `icon-xs` to `icon-md`, gaps `hairline-gap` and the `space-*` scale, the selection column `check-size`, headers `overline` and cells `body-sm`. The Tree's 320px reference width is not a token: the Tree fills its container, and the reference story places it in a layout container, so the component has no fixed width. Alternative considered: a `tree-width` token. Rejected because a tree's width is set by the page layout, not by the component.

### P1. Two new capabilities, StatusBadge in `status`
Collections (`collections`) and dates (`dates`) get their own specs, rather than joining `choice` or `forms`. A Table or Tree is neither a single choice nor a form field, and the six date components share segment, popover and calendar rules that belong together. Alternative considered: put DateField in `forms` and the rest in a new spec. Rejected because DateField, DatePicker and Calendar share most of their requirements. StatusBadge joins the existing `status` capability, as the design groups it with Meter and ProgressBar.

### P2. Folders, entries and exports
- `Table/`: `Table`, `TableHeader`, `Column`, `TableBody`, `Row`, `Cell`, `ResizableTableContainer`, `ColumnResizer`, `TableLoadMoreItem`.
- `GridList/`: `GridList`, `GridListItem`, `DropIndicator`.
- `Tree/`: `Tree`, `TreeItem`.
- `DateField/`: `DateField`, `TimeField`.
- `DatePicker/`: `DatePicker`, `DateRangePicker`.
- `Calendar/`: `Calendar`, `RangeCalendar`.
- `StatusBadge/`: `StatusBadge`.

Each folder gets a package entry and stylesheet (`./table` and `./table.css`, `./grid-list`, `./tree`, `./date-field`, `./date-picker`, `./calendar`, `./status-badge`), a root export and a `styles.css` import. `useDragAndDrop`, `useListData`, `useTreeData` and `useAsyncList` join the root utility re-exports.

### P3. Components render their own anatomy, as Select does
- `TableHeader` and `Row` add the selection column themselves, following React Aria's documented pattern: they read `useTableOptions()` and, when the table allows multiple selection with checkboxes, render a `Column` or `Cell` holding the psmc-ui `Checkbox` with `slot="selection"`. Apps write only their data columns.
- `Column` renders its title and, when `allowsSorting` is set, the sort arrow from its `sortDirection` render prop (`ArrowUp` or `ArrowDown` at `icon-xs`, hidden from assistive technology since React Aria sets `aria-sort`).
- `GridListItem` renders the selection checkbox (when the list allows selection), the media slot, the title and description block and the actions.
- `TreeItem` renders `TreeItemContent` with the chevron button (React Aria's `slot="chevron"`) when the item has children, the icon, the title and the actions. Indentation comes from the `level` render prop, written to a `--psmc-ui-tree-level` style property and multiplied by `tree-indent` in CSS.
- `DatePicker` renders the field parts, `Group` with `DateInput` and the field `Button`, then `Popover` and `Dialog` with a psmc-ui `Calendar`. `DateRangePicker` does the same with two `DateInput`s (`slot="start"` and `slot="end"`) and a `RangeCalendar`.
- `Calendar` renders the header (`Heading` between `IconButton`s with `slot="previous"` and `slot="next"`), then one `CalendarGrid` per visible month, each with weekday headers and `CalendarCell`s.

Alternative considered: re-export the React Aria parts and let apps assemble them. Rejected because every app would then rebuild the same anatomy, which is what Phases 1 and 2 avoided.

### P4. Date fields reuse the shared field parts
DateField, TimeField and the picker controls use the shared label, description, error and control classes and the shared field button from Phase 2. Segment styling is new and lives in `DateField.css`, which the pickers import. Validation display relies on React Aria's `data-invalid` and `FieldError`, as TextField does.

### P5. Visual props
- `StatusBadge`: `status` (`success`, `warning`, `danger` or `info`), `icon` (replaces the default icon), and the label as `children`, as its README lists.
- `Column`: `align` (`start` or `end`). `Cell`: `align` and `tone` (`default` or `muted`).
- `GridListItem`: `media`, `title`, `description`, `actions`. In the grid layout the same props make a card (media on top, title and actions in the foot): `GridList` passes its `layout` to its items through a context, so no layout prop is added to the item. The grid layout follows the design added upstream after verification (artifact version 1796670566-c389, tokens `grid-item-min-width` and `grid-item-media-ratio`). React Aria's grid drop indicator is taken out of the grid flow so it takes no cell, and the card after the drop position draws the vertical line.
- `TreeItem`: `title`, `icon`, `actions`.
- Date fields and pickers: `label`, `description`, `errorMessage`, `isOptional`, through the shared field parts.

No other prop is added. Sorting, selection, expansion and dates use React Aria's props as they are.

### P6. Calendar day and range styling
Day states map to React Aria's data attributes (`data-today`, `data-outside-month`, `data-unavailable`, `data-selected`, `data-hovered`, `data-focus-visible`). The range band is the cell background in `brand-soft`. The start and end cells use a half-cell gradient towards the inside of the range, flipped under `dir="rtl"`. The selected day circle stays a child element so the band and the circle can differ.

### P7. Collection helpers and the drop indicator
The four helpers are re-exported unchanged, as Phase 1 did for `FocusRing` and the other utilities. `DropIndicator` wraps React Aria's `DropIndicator` with the `drop-indicator` line in `brand-strong`, shown on `data-drop-target`. The skill shows the `useDragAndDrop({ renderDropIndicator })` pattern.

### P8. Consumer lint additions
`noRestrictedElements` gains `table` (message: use `Table`). `no-raw-date.grit` also matches `datetime-local`, `month` and `week` (message: `DateField` or `DatePicker`). A new `no-raw-time.grit` matches `type="time"` (message: `TimeField`). Each rule gets valid and invalid fixtures run through the Biome CLI.

### P9. Stories and visual tests with a fixed date
The reference previews show November 2026 with 27 November as today. Stories set `defaultFocusedValue` (or a value) in that month. "Today" comes from the clock, so the Playwright visual specs install a fixed clock (`page.clock`) before opening calendar stories, and Vitest tests use `vi.setSystemTime`. Hover and focus come from real interaction, as before. Table and GridList get stories for sorted, selected, partial selection, hover, focus, resizing, empty and loading; Tree for expanded, hover, selected and focus; the date family for empty, filled, focused segment, invalid, open, range and two months.

Glyphs drifted by 11 to 350 pixels between runs, above the 10 pixel tolerance, because every run downloaded the fonts from Google Fonts. The visual fixture (`tests/visual/fixtures.ts`) now serves committed copies from `tests/visual/fonts/` in place of the network; the shipped `fonts.css` is unchanged. The runs also launch Chromium with `--font-render-hinting=none`, `--disable-lcd-text`, `--disable-gpu` and `--force-color-profile=srgb` in one worker, and the pointer-hover harness waits for `data-hovered` and two frames before the screenshot.

Two harness defects found after verification are fixed here. (1) The hover harness looked for the story's marked element or any button with one `or()` locator, which takes the first match in document order, so a button placed before the marked element was hovered instead. Since Phase 2 this produced wrong baselines for the TagGroup, ToggleButton segmented, Toolbar, GridList and Calendar hover stories. The mark now wins whenever it is present. The TagGroup Hover story uses selectable tags, because React Aria tracks no hover on a tag that can only be removed. (2) The Table, Tree and GridList focus stories clicked a row, which selected it and, through synthetic events, let Chrome draw its default outline while React Aria reported no keyboard focus. They now Tab into the collection and move with the arrow keys. Rows and cells set `outline: none`, so only `data-focus-visible` draws a ring, and a focused Table cell gets the same inset ring as a row.

### P10. Example app
The app adds `@internationalized/date`, a DatePicker in the form (submitted with the other fields) and a projects Table with a StatusBadge per project and a sortable Budget column sorted by app code on `onSortChange`. The existing tests extend to the new content.

### P11. Release
A Changesets minor bump: `@fyloup/psmc-ui` 0.3.0, `@fyloup/psmc-tokens` for the new tokens, the two text styles and the `layout` family (noting that the widths left `tokens.size`), `@fyloup/psmc-biome-config` for the new rules.

### P12. StatusBadge is a styled span, not a React Aria component
React Aria has no badge, so `StatusBadge` renders a `span`, like TechTag: not focusable, no role, the icon `aria-hidden` and the label as its only text. Its CSS is ported from the `psmc-status` rules of `bundle.css`. The default icons follow the skill's mapping (`check` to `Check`, `clock` to `Clock`, `alert` to `TriangleExclamationPoint`, `info` to `Info`). The status is never conveyed by colour alone, since the icon is always shown. `contrast.ts` checks each label colour against its soft background in both themes. The Table reference story uses it in the status column, so the Table matches its preview.

Alternative considered: no component, and the consumer styles a span. Rejected because the design documents StatusBadge as a component, and the Table README now uses it.

## Risks / Trade-offs

- [Consumers reading `tokens.size` for widths] → The widths now come from `tokens.layout`; the CSS variables are unchanged and the changeset names the move.
- [A clock-dependent "today" makes screenshots flaky] → Fixed clocks in Playwright and Vitest (P9).
- [Auto-inserting the selection column hides a column from apps that want a custom one] → It follows React Aria's own pattern and only applies with multiple selection in checkbox mode. Apps that need another layout can use `selectionBehavior="replace"`.
- [Flagging every raw `<table>` may catch simple content tables] → The message points to `Table`, which handles static data as well. The skill states it.
- [RTL range band] → The half-cell gradients flip under `dir="rtl"`, and a story renders the RangeCalendar in an RTL locale.

## Migration Plan

Additive. Apps upgrade to 0.3.0 and the new components appear. The new lint rules can flag existing raw tables and time inputs in consuming apps, which the changeset notes.

## Open Questions

None. The owner decisions (split, upstream tokens, StatusBadge in 3a) are recorded.
