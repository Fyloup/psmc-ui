# Proposal

## Why

psmc-ui 0.2.0 covers forms, lists, menus and status, but apps still hand-build data tables, row lists with actions, file trees, status badges and every date input. These are the hardest components to make accessible by hand, and the PSMC design reference already describes them. Phase 3 is split in two (owner decision): this change, 3a, ships the collections, the date family and the StatusBadge the Table uses for statuses. Phase 3b follows with Autocomplete, Sheet, NavigationTree, TokenField and the colour pickers.

## What Changes

- **UI package, Phase 3a components**: React Aria Components with the PSMC UI applied, under the same conventions as Phases 1 and 2 (React Aria props unchanged, only visual props added, `psmc-ui-` classes, tokens only, data-attribute states, no shadow, `data-theme` theming, reduced motion). The CSS is ported from `components/bundle.css`:
  - Collections: Table (with TableHeader, Column, TableBody, Row, Cell, ColumnResizer and ResizableTableContainer), GridList (with GridListItem), Tree (with TreeItem).
  - Dates: DateField, TimeField, DatePicker, DateRangePicker, Calendar, RangeCalendar.
  - Status: StatusBadge, a non-interactive status pill (a styled `span`, since React Aria has no badge), used in Table cells, Card meta and GridList rows.
- **Selection columns use the psmc-ui Checkbox**: Table and GridList selection uses the existing `Checkbox` in React Aria's `selection` slot, so selection looks the same everywhere.
- **Collection utilities re-exported**: the consumer lint forbids importing React Aria directly, so psmc-ui re-exports, unchanged, the React Aria helpers that collections need: `useDragAndDrop`, `useListData`, `useTreeData` and `useAsyncList`. A styled `DropIndicator` shows where a dragged row lands.
- **Dates use React Aria's date values**: values are `@internationalized/date` objects, as in React Aria. psmc-ui does not wrap or convert them. The skill tells apps to add `@internationalized/date` and use `parseDate`, `today` and `getLocalTimeZone`.
- **New tokens, already synced**: the owner added the missing values to the PSMC Claude Design system (`calendar-weekday-height`, `date-segment-padding-y`, `date-segment-padding-x`, `drop-indicator`, `badge-height`, and the `calendar-day` and `badge` text styles), and moved the default widths into a new `layout` family. The mirror is synced (version `1796649136-dbc6`). The CSS variable names are unchanged, but the exported `tokens.size` array no longer lists the widths, which are now in `tokens.layout`.
- **Consumer lint**: raw `<table>` and `<input type="time">`, `datetime-local`, `month` and `week` are flagged with the psmc-ui component to use.
- **Agent kit**: the skill inventory, usage rules and examples cover the Phase 3a components, and the not-shipped list names only the Phase 3b components.
- **Example app**: adds a Table of projects with a StatusBadge per project, and a DatePicker, as the roadmap asks.
- **Quality gates and Storybook**: every Phase 3a component gets stories for each reference state, Vitest and axe tests, Docker baselines in both themes and a parity entry.

## Capabilities

### New Capabilities

- `collections`: Table, GridList and Tree, the interactive collections of rows with selection, sorting, expansion and row actions.
- `dates`: DateField, TimeField, DatePicker, DateRangePicker, Calendar and RangeCalendar, the date and time entry components.

### Modified Capabilities

- `status`: adds StatusBadge.

- `library-conventions`: the utility re-exports add the collection helpers, reduced motion covers the Tree chevron, and the floating-surface rule covers the date picker popovers.
- `consumer-lint`: flags raw tables and the remaining native date and time inputs.
- `agent-kit`: the not-shipped list names only Phase 3b components, the skill states when to use StatusBadge, and the missing-component example becomes the colour picker.
- `quality-gates`: open-overlay axe checks cover the date pickers, and the reference captures cover Phase 3a.
- `storybook`: story coverage names the sorted, expanded and range states.
- `example-app`: the demo content adds a Table and a DatePicker.

## Impact

- **Code**: 7 new component folders in `packages/ui/src/` (`Table/`, `GridList/`, `Tree/`, `DateField/`, `DatePicker/`, `Calendar/`, `StatusBadge/`), each with `.tsx`, `.css`, `.stories.tsx`, `.test.tsx`, `contrast.ts` and `index.ts`; new entries in `packages/ui/package.json` and `src/index.ts`, `styles.css` imports, consumer lint plugins and fixtures, the agent skill, reference captures, `PARITY.md` entries, Docker baselines and the example app.
- **Design source**: already synced. The tokens package discovered the new `layout` family and text styles without a generator change; only hard-coded counts in three tests were updated. The Foundations page gains a Layout table and two text styles, so its baselines are regenerated.
- **Dependencies**: `react-aria-components` stays at 1.22.1, which exports every Phase 3a component. The example app adds `@internationalized/date`, which React Aria already depends on.
- **Release**: a Changesets minor bump of `@fyloup/psmc-ui` (0.3.0), plus `@fyloup/psmc-tokens` for the new tokens and the `layout` family (noting that the widths left `tokens.size`) and `@fyloup/psmc-biome-config` for the new lint rules.

## Out of scope

- **Phase 3b** (separate change): Autocomplete, Sheet, NavigationTree, TokenField, ColorPicker (ColorArea, ColorSlider, ColorWheel, ColorField), ColorSwatchPicker (+ ColorSwatch).
- Behaviour React Aria does not provide: sorting data (the consumer sorts on `onSortChange`), loading data, and date range shortcuts ("Last 7 days"), which the consumer builds from ToggleButtons and `setValue`. These are documented for consumers.
