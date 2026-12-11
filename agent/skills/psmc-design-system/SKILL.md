---
name: psmc-design-system
description: "Use for any UI work in a React project: building or styling components, forms, dialogs, popovers, tabs, layout, icons or theming. Build it with the PSMC design system (@fyloup/psmc-ui, icons from @fyloup/psmc-icons) instead of hand-building UI or importing React Aria or another UI kit."
---

# PSMC design system (psmc-ui)

Use psmc-ui for every piece of UI in a React app. psmc-ui is React Aria Components with the PSMC look applied and nothing else: React Aria provides the props, the keyboard behaviour, the focus management and the accessibility, and psmc-ui does not change them. Icons are Lucide components from `@fyloup/psmc-icons`.

Rules that matter most:

- Import UI from `@fyloup/psmc-ui` only. Never import `react-aria`, `react-aria-components`, `react-stately` or another UI kit (MUI, Chakra UI, Radix UI, Headless UI, shadcn/ui) in app code.
- Never hand-build behaviour (focus, keyboard, overlays, focus trapping, ARIA state). Use the component.
- Props keep their React Aria names. psmc-ui adds only visual props.
- Colours, lengths, radii and opacity come from tokens. No shadows.
- If no psmc-ui component fits, follow the missing-component rule below.

## Setup

1. Add the GitHub Packages registry for the `@fyloup` scope to the project `.npmrc` (it holds no secret):

   ```ini
   @fyloup:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
   ```

   `GITHUB_TOKEN` must be set in the environment to a classic personal access token with the `read:packages` scope. Bun reads `.npmrc` and expands the variable.

2. Install the packages. psmc-ui depends on `@fyloup/psmc-tokens` and `@fyloup/psmc-icons`, but app code imports icons directly, so install both:

   ```sh
   bun add @fyloup/psmc-ui @fyloup/psmc-icons
   ```

   psmc-ui needs React 19 (`react` and `react-dom` `^19`). psmc-ui does not support React 18.

3. Import the stylesheet once, near the app entry. It includes the fonts, tokens, typography, grid, icons and every component style:

   ```ts
   import "@fyloup/psmc-ui/styles.css";
   ```

4. Set the theme on `<html>`: `data-theme="light"` (the default look) or `data-theme="dark"`. psmc-ui ignores `prefers-color-scheme`. If the app should follow the system, the app code reads that preference and sets the attribute.

5. Lint: add the shared Biome config to the project (see "Biome config" below).

## Component inventory

Every component is exported from the root `@fyloup/psmc-ui` and from its own subpath (for example `@fyloup/psmc-ui/text-field`). Import from the root unless a bundle size matters. The table lists the shipped exports. The props are the psmc-ui props plus the React Aria props named in the last column; for the full React Aria prop list, see the React Aria documentation (or the React Aria MCP server, see `agent/README.md`).

```psmc-inventory
| Component | Import path | Key props |
| --- | --- | --- |
| `Button` | `@fyloup/psmc-ui/button` | `variant` (primary, secondary, tertiary), `size` (sm, md, lg), `startIcon`, `endIcon`, `pendingLabel`. React Aria: `onPress`, `isDisabled`, `isPending` |
| `IconButton` | `@fyloup/psmc-ui/icon-button` | `label` (required: accessible name and tooltip), `variant`, `size`, children is the icon. React Aria: `onPress`, `isDisabled`, `isPending` |
| `LinkButton` | `@fyloup/psmc-ui/link-button` | `href`, `target`, `variant`, `size`, `startIcon`, `endIcon`. React Aria: `isDisabled`, `onPress` |
| `Link` | `@fyloup/psmc-ui/link` | `href`, `target` (`_blank` adds the external arrow icon). React Aria: `isDisabled`, `onPress` |
| `Card` | `@fyloup/psmc-ui/card` | `title` (required), `as` (h2, h3, h4), `meta`, `description`, `points`, `tags`, `media`, `action` (`{ label, href }` or `{ label, onPress }`) |
| `SectionLabel` | `@fyloup/psmc-ui/section-label` | `as` (h2, h3), children |
| `TechTag` | `@fyloup/psmc-ui/tech-tag` | `icon`, children. Not interactive |
| `StatusBadge` | `@fyloup/psmc-ui/status-badge` | `status` (success, warning, danger, info; default info), `icon` (replaces the default icon), children (the label). Not interactive: a `span`, not focusable |
| `Table` | `@fyloup/psmc-ui/table` | `aria-label` (names the table), `selectionMode` (none, multiple), `selectedKeys`, `onSelectionChange`, `sortDescriptor`, `onSortChange`, `renderEmptyState` (on `TableBody`). React Aria: the table props, unchanged. Children are `TableHeader` and `TableBody` |
| `TableHeader` | `@fyloup/psmc-ui/table` | Children are `Column` elements. With `selectionMode="multiple"` the selection column and its header checkbox are added for you. React Aria: `columns` |
| `Column` | `@fyloup/psmc-ui/table` | `align` (start, end; end also uses tabular numerals), children (the title, in the overline style). React Aria: `id`, `isRowHeader`, `allowsSorting`, `defaultWidth`, `minWidth`. The sort arrow is drawn from React Aria's sort state |
| `TableBody` | `@fyloup/psmc-ui/table` | `items`, `renderEmptyState` (styled centred in ink-subtle). Children are `Row` elements, or a function of the item. React Aria: `isLoading` (on `TableLoadMoreItem`), `onLoadMore` |
| `Row` | `@fyloup/psmc-ui/table` | `id`, children (`Cell` elements). With `selectionMode="multiple"` the selection checkbox cell is added for you. React Aria: `onAction` |
| `Cell` | `@fyloup/psmc-ui/table` | `align` (start, end), `tone` (default, muted: ink-muted), children (the value, in body-sm) |
| `ResizableTableContainer` | `@fyloup/psmc-ui/table` | Wraps a `Table` that has resizable columns. React Aria: `onResize`, `onResizeStart`, `onResizeEnd` |
| `ColumnResizer` | `@fyloup/psmc-ui/table` | Child of a `Column`, with `aria-label` (names the handle). React Aria: keyboard resizing with the arrow keys |
| `TableLoadMoreItem` | `@fyloup/psmc-ui/table` | Last child of `TableBody`. Shows an indeterminate ProgressBar while `isLoading` is set (the consumer loads the rows). React Aria: `isLoading`, `onLoadMore` |
| `GridList` | `@fyloup/psmc-ui/grid-list` | `aria-label` (names the list), `layout` (stack, grid), `selectionMode`, `selectedKeys`, `onSelectionChange`, `dragAndDropHooks` (from `useDragAndDrop`), `renderEmptyState`. React Aria: the list props, unchanged |
| `GridListItem` | `@fyloup/psmc-ui/grid-list` | `id`, `textValue`, `media` (an icon in a 40px brand-soft square, or the 4:3 top of the card in the grid layout), `title`, `description`, `actions` (tertiary sm IconButtons). React Aria: `onAction`, `isDisabled` |
| `DropIndicator` | `@fyloup/psmc-ui/grid-list` | Returned by `renderDropIndicator` of `useDragAndDrop`. A brand-strong line where a dragged row lands |
| `Tree` | `@fyloup/psmc-ui/tree` | `aria-label` (names the tree), `selectionMode` (none, single), `selectedKeys`, `onSelectionChange`, `expandedKeys`, `defaultExpandedKeys`, `onExpandedChange`. React Aria: the tree props, unchanged. Children are `TreeItem` elements, nested for the children of a row |
| `TreeItem` | `@fyloup/psmc-ui/tree` | `id`, `textValue`, `title` (body-sm), `icon` (icon-md, ink-subtle), `actions` (tertiary sm IconButtons, shown on hover and on focus), children (nested `TreeItem` elements). The chevron appears when the item has children. React Aria: `isDisabled`, `onAction` |
| `DateField` | `@fyloup/psmc-ui/date-field` | `label`, `description`, `errorMessage`, `isOptional`. React Aria: `value`, `defaultValue`, `onChange` (`@internationalized/date` values), `minValue`, `maxValue`, `isDateUnavailable`, `isRequired`, `isDisabled`, `isInvalid`, `granularity`, `name`. The segments follow the locale |
| `TimeField` | `@fyloup/psmc-ui/date-field` | `label`, `description`, `errorMessage`, `isOptional`. React Aria: `value`, `defaultValue`, `onChange` (`@internationalized/date` time values), `minValue`, `maxValue`, `isRequired`, `isDisabled`, `isInvalid` |
| `Calendar` | `@fyloup/psmc-ui/calendar` | React Aria: `value`, `defaultValue`, `onChange`, `defaultFocusedValue`, `minValue`, `maxValue`, `isDateUnavailable`, `visibleDuration` (`{ months: 2 }` shows two months side by side). The month heading and the previous and next buttons are built in |
| `RangeCalendar` | `@fyloup/psmc-ui/calendar` | React Aria: `value`, `defaultValue`, `onChange` (`{ start, end }`), `visibleDuration`, `isDateUnavailable`, `minValue`, `maxValue`. The days between the ends are one band |
| `DatePicker` | `@fyloup/psmc-ui/date-picker` | `label`, `description`, `errorMessage`, `isOptional`. A DateField with a calendar button that opens a Calendar in a popover. React Aria: `value`, `defaultValue`, `onChange`, `minValue`, `maxValue`, `isDateUnavailable`, `isOpen`, `defaultOpen`, `isRequired`, `isDisabled`, `isInvalid`. The segments take typed input without the popover |
| `DateRangePicker` | `@fyloup/psmc-ui/date-picker` | `label`, `description`, `errorMessage`, `isOptional`. Two date segment groups with an en dash between them, and a RangeCalendar in the popover. React Aria: `value`, `defaultValue` (`{ start, end }`), `onChange`, `minValue`, `maxValue`, `isDateUnavailable`, `isRequired`, `isDisabled`, `isInvalid` |
| `Separator` | `@fyloup/psmc-ui/separator` | `orientation` (horizontal, vertical) |
| `Tooltip` | `@fyloup/psmc-ui/tooltip` | children (short text, 1 to 6 words), `placement`. Used inside `TooltipTrigger` |
| `TooltipTrigger` | `@fyloup/psmc-ui/tooltip` | `delay`, `closeDelay`, `isDisabled`, wraps the trigger and `Tooltip` |
| `Modal` | `@fyloup/psmc-ui/modal` | `size` (sm, md), `isDismissable`, `isOpen`, `onOpenChange`. Used inside `DialogTrigger` |
| `Dialog` | `@fyloup/psmc-ui/modal` | `title`, `actions`, `role` (dialog, alertdialog). Child of `Modal` or `Popover` |
| `DialogTrigger` | `@fyloup/psmc-ui/popover` | `isOpen`, `onOpenChange`, wraps the trigger and the `Popover` or `Modal` |
| `Popover` | `@fyloup/psmc-ui/popover` | `placement`, children are a `Dialog`. Opened by its `DialogTrigger` |
| `TextField` | `@fyloup/psmc-ui/text-field` | `label`, `description`, `errorMessage`, `isOptional`, `placeholder`, `prefix`, `suffix`. React Aria: `isRequired`, `isInvalid`, `isDisabled`, `isReadOnly`, `value`, `onChange`, `validate` |
| `TextArea` | `@fyloup/psmc-ui/text-field` | Same props as `TextField`, plus `rows` |
| `Checkbox` | `@fyloup/psmc-ui/checkbox` | children (the label), `isIndeterminate`. React Aria: `isSelected`, `onChange`, `isDisabled`, `isInvalid` |
| `CheckboxGroup` | `@fyloup/psmc-ui/checkbox` | `label`, `description`, `errorMessage`, `isOptional`, `orientation` (vertical, horizontal). React Aria: `value`, `onChange`, `isRequired`, `isInvalid` |
| `RadioGroup` | `@fyloup/psmc-ui/radio-group` | `label`, `description`, `errorMessage`, `isOptional`, `orientation` (vertical, horizontal). React Aria: `value`, `onChange`, `isRequired`, `isInvalid` |
| `Radio` | `@fyloup/psmc-ui/radio-group` | `value` (required), children (the label) |
| `Switch` | `@fyloup/psmc-ui/switch` | children (the label, names the setting). React Aria: `isSelected`, `onChange`, `isDisabled` |
| `Form` | `@fyloup/psmc-ui/form` | `title`, `intro`, `variant` (plain, card), `actions`. React Aria: `validationBehavior`, `validationErrors`, `onSubmit` |
| `Fieldset` | `@fyloup/psmc-ui/fieldset` | `legend` (required, uppercase group label), children |
| `Select` | `@fyloup/psmc-ui/select` | `label`, `description`, `errorMessage`, `isOptional`, `placeholder`. React Aria: `selectedKey`, `onSelectionChange`, `isRequired`, `isDisabled`, `isInvalid` |
| `SelectItem` | `@fyloup/psmc-ui/select` | `id`, `textValue`, `isDisabled`, children (the option label) |
| `SelectSection` | `@fyloup/psmc-ui/select` | `title`, children (`SelectItem` elements) |
| `Tabs` | `@fyloup/psmc-ui/tabs` | React Aria: `selectedKey`, `defaultSelectedKey`, `onSelectionChange` |
| `TabList` | `@fyloup/psmc-ui/tabs` | children (`Tab` elements) |
| `Tab` | `@fyloup/psmc-ui/tabs` | `id`, `isDisabled`, children (the label) |
| `TabPanel` | `@fyloup/psmc-ui/tabs` | `id`, children |
| `ToggleButton` | `@fyloup/psmc-ui/toggle-button` | `icon` (16px, before the label), children (the label, unchanged by the state). Without children it is icon-only, named by `aria-label`. React Aria: `isSelected`, `defaultSelected`, `onChange`, `isDisabled` |
| `ToggleButtonGroup` | `@fyloup/psmc-ui/toggle-button` | Segmented control. React Aria: `selectionMode` (single, multiple), `selectedKeys`, `defaultSelectedKeys`, `onSelectionChange`, `aria-label`. Children are `ToggleButton` elements with an `id` |
| `Toolbar` | `@fyloup/psmc-ui/toolbar` | `aria-label` (required: names the toolbar), `orientation`. React Aria: one tab stop, arrow keys move between items. Children are tertiary `sm` `IconButton`s, icon-only `ToggleButton`s and vertical `Separator`s |
| `SearchField` | `@fyloup/psmc-ui/search-field` | `label` (optional when `aria-label` names the field), `description`, `errorMessage`, `isOptional`, `placeholder`. React Aria: `value`, `onChange`, `onSubmit` (Enter), `onClear`, `isDisabled`, `isInvalid`. Escape and the clear button empty the field |
| `NumberField` | `@fyloup/psmc-ui/number-field` | `label`, `description`, `errorMessage`, `isOptional`, `placeholder`. React Aria: `value`, `defaultValue`, `onChange`, `formatOptions` (units and currencies go here, not in the label), `minValue`, `maxValue`, `step`, `isDisabled`, `isInvalid`. Arrow keys and the field buttons step the value |
| `Slider` | `@fyloup/psmc-ui/slider` | `label`. React Aria: `value`, `defaultValue` (one number, or an array of two for a range), `onChange`, `minValue`, `maxValue`, `step`, `formatOptions` (shown in the output at the end of the row), `isDisabled`, `aria-label` when there is no label. Arrow keys step the value |
| `DropZone` | `@fyloup/psmc-ui/drop-zone` | `title`, `description`, children (normally a `FileTrigger` around a secondary sm `Button`, so uploads work without a drop). React Aria: `onDrop`, `onDropEnter`, `onDropExit`, `getDropOperation`, `isDisabled`, `aria-label` (names the drop button). No invalid state: report rejected files next to the zone, for example with a Toast |
| `FileTrigger` | `@fyloup/psmc-ui/drop-zone` | React Aria `FileTrigger`, unchanged. Wrap a psmc-ui `Button`; `onSelect` receives the chosen files. Use it alone when there is no room for a zone |
| `ListBox` | `@fyloup/psmc-ui/list-box` | `aria-label` (names the list), `selectionMode` (single, multiple), `selectedKeys`, `defaultSelectedKeys`, `onSelectionChange`. A selectable list shown in place, not in a popover. Children are `ListBoxItem` and `ListBoxSection` elements |
| `ListBoxItem` | `@fyloup/psmc-ui/list-box` | `id`, `textValue`, `isDisabled`, children (the label), `description` (second line, caption style). React Aria: `onAction` |
| `ListBoxSection` | `@fyloup/psmc-ui/list-box` | `title`, children (`ListBoxItem` elements) |
| `ComboBox` | `@fyloup/psmc-ui/combo-box` | `label`, `description`, `errorMessage`, `isOptional`, `placeholder`, `emptyMessage` (needs `allowsEmptyCollection`), children (`ComboBoxItem` and `ComboBoxSection`). React Aria: `selectedKey`, `onSelectionChange`, `inputValue`, `onInputChange`, `allowsCustomValue`, `allowsEmptyCollection`, `isRequired`, `isDisabled`, `isInvalid`. The consumer wraps the typed part of a label in `<mark>` |
| `ComboBoxItem` | `@fyloup/psmc-ui/combo-box` | `id`, `textValue`, `isDisabled`, children (the label, with `<mark>` around the match) |
| `ComboBoxSection` | `@fyloup/psmc-ui/combo-box` | `title`, children (`ComboBoxItem` elements) |
| `TagGroup` | `@fyloup/psmc-ui/tag-group` | `label`, `description`, `isOptional`, children (`Tag` elements). `renderEmptyState` (React Aria's TagList prop, passed through) renders the empty state, set in the caption style. React Aria: `selectionMode`, `selectedKeys`, `onSelectionChange`, `onRemove` (enables the remove buttons and Backspace), `isDisabled` |
| `Tag` | `@fyloup/psmc-ui/tag-group` | `id`, `textValue`, `isDisabled`, children (the tag text). React Aria: removal through its remove button (named by React Aria) |
| `MenuTrigger` | `@fyloup/psmc-ui/menu` | React Aria's, unchanged. Wraps a trigger (a `Button` or `IconButton`) and a `Menu`. React Aria: `isOpen`, `onOpenChange` |
| `Menu` | `@fyloup/psmc-ui/menu` | `aria-label` (names the menu), children (`MenuItem` and `MenuSection`). React Aria: `onAction`, `selectionMode` (single, multiple), `selectedKeys`, `defaultSelectedKeys`, `onSelectionChange`. Renders the PSMC popover surface |
| `MenuItem` | `@fyloup/psmc-ui/menu` | `id`, `textValue`, `isDisabled`, children (the label), `icon` (before the label), `shortcut` (at the end, mono, through React Aria `Keyboard`). A submenu chevron shows when the item has a `SubmenuTrigger` |
| `MenuSection` | `@fyloup/psmc-ui/menu` | `title`, children (`MenuItem` elements) |
| `SubmenuTrigger` | `@fyloup/psmc-ui/menu` | React Aria's, unchanged. Wraps a `MenuItem` and a `Menu` for the submenu |
| `Breadcrumbs` | `@fyloup/psmc-ui/breadcrumbs` | `aria-label`, children (`Breadcrumb` elements). Wrap it in a `nav` landmark yourself. React Aria: `onAction` |
| `Breadcrumb` | `@fyloup/psmc-ui/breadcrumbs` | `id`, children: a psmc-ui `Link` with `href`. The last item is the current page (`aria-current="page"`) and has no separator. Above four levels, collapse the middle levels into a `Menu` yourself |
| `Disclosure` | `@fyloup/psmc-ui/disclosure` | `title` (required, the trigger text), `level` (heading level of the trigger, default 3), children (the panel). React Aria: `defaultExpanded`, `isExpanded`, `onExpandedChange`, `isDisabled` |
| `DisclosureGroup` | `@fyloup/psmc-ui/disclosure` | children (`Disclosure` elements). React Aria: `allowsMultipleExpanded` (default: one section open, an accordion), `defaultExpandedKeys`, `expandedKeys`, `onExpandedChange` |
| `ProgressBar` | `@fyloup/psmc-ui/progress-bar` | `label`. React Aria: `value`, `minValue`, `maxValue`, `isIndeterminate` (a moving 30% segment, no value text), `valueLabel` (replaces the percentage, for example "3 of 8"), `formatOptions`. Use it for a task in progress, not for a pending button |
| `Meter` | `@fyloup/psmc-ui/meter` | `label`, `tone` (brand by default, success, warning, danger; the product sets the thresholds), `valueLabel`, `formatOptions`. React Aria: `value`, `minValue`, `maxValue`. Use it for a quantity in a known range, not for a task in progress (use ProgressBar) |
| `UNSTABLE_ToastRegion` | `@fyloup/psmc-ui/toast` | React Aria's unstable API, kept under its `UNSTABLE_` name. The region sits fixed at the bottom right. Children are optional (every queued toast renders as `UNSTABLE_Toast`). React Aria: `queue` (required) |
| `UNSTABLE_Toast` | `@fyloup/psmc-ui/toast` | Optional: render one toast yourself, with `toast` from the region. Content is `PsmcToastContent` (`title`, `description`, `status` info, success or danger, one `action` with `label` and `onPress`) |
| `UNSTABLE_ToastQueue` | `@fyloup/psmc-ui/toast` | React Aria's queue, unchanged. Use `new UNSTABLE_ToastQueue<PsmcToastContent>({ maxVisibleToasts: 3 })`. `queue.add(content, { timeout })` adds a toast: give `timeout` 5000 for info and success, and none for errors or toasts with an action |
```

Utilities (no visual styling, React Aria references re-exported from the root only): `FocusRing`, `FocusScope`, `VisuallyHidden`, `I18nProvider`, `Virtualizer`, `Group`, and the collection helpers `useDragAndDrop`, `useListData`, `useTreeData` and `useAsyncList` (see the collections section for their use). There is no `PortalProvider`: overlays already portal to `document.body`.

Not shipped yet: Autocomplete, Sheet, NavigationTree, TokenField, ColorPicker and its parts. The design reference describes them, but they do not exist in this package yet. Follow the missing-component rule for these.

## Choosing a component

These rules come from the usage notes in the design reference (`design/psmc/components/<Name>/README.md`).

- **One primary Button per view.** `variant="primary"` is for the single main action of the view. `secondary` is for an important but secondary action. `tertiary` is for a discreet action. Labels are short and start with a verb, and they say exactly what happens ("Delete project", not "OK").
- **Button vs LinkButton vs Link.** `Button` runs an action (`onPress`). `LinkButton` navigates (`href`) and looks like a button. `Link` is for a link inside running text only. A lone "Read more" is a `LinkButton` with `variant="tertiary"` and an arrow `endIcon`.
- **Switch vs Checkbox.** `Switch` is for a setting that takes effect at once (there is no save button). `Checkbox` is for a choice that is confirmed by a submit. For a partial "select all", use `Checkbox` with `isIndeterminate`.
- **RadioGroup vs Select.** `RadioGroup` is for a single choice where all options stay visible: always for fewer than 5 options, and never for more than 6. `Select` is for 5 to 15 options (5 or 6 can be either; prefer `RadioGroup` when comparing the options matters). More than 15 options, or a list that needs search, is a `ComboBox` (see the ComboBox rules below).
- **ComboBox vs Select.** `ComboBox` is a text field with a filtered list: the user types to narrow the options, then picks one. Use it for more than 15 options, or when typing is faster than scrolling a list. It accepts a value that is not in the list only with `allowsCustomValue`, and a fixed list needs no ComboBox. Show the typed text in the list with a `<mark>` around the matching part of each label. psmc-ui does not compute the match: the app does it. Example:

  ```tsx
  <ComboBox label="City" placeholder="Type a city">
    {cities.map((city) => (
      <ComboBoxItem key={city.id} id={city.id} textValue={city.name}>
        {city.name.slice(0, start)}<mark>{city.name.slice(start, end)}</mark>{city.name.slice(end)}
      </ComboBoxItem>
    ))}
  </ComboBox>
  ```

  Set `textValue` on each item whose children are not plain text, because React Aria filters on it. Use `emptyMessage` with `allowsEmptyCollection` for the "No results" line.
- **ListBox vs Select vs GridList.** `Select` is a closed field: one value chosen from a list that opens on demand. `ListBox` shows its options in place, not in a popover, for a choice the user compares, with `selectionMode` single or multiple and an optional `description` on each option. `GridList` (see Collections) is for rows that carry several actions.
- **StatusBadge vs TagGroup vs TechTag.** `StatusBadge` shows the state of a thing the user cannot act on (Live, At risk, Blocked, In review): it is a `span` with an icon and a label, never clickable, and it is the status cell of a `Table`, the meta of a `Card` or a row of a `GridList`. `TagGroup` tags are interactive: filters the user selects, or values the user removes. `TechTag` is a static technology name. Use `StatusBadge` for a state, never for a filter, and never colour alone: the icon is always shown.
- **TagGroup vs TechTag.** `TagGroup` tags are interactive: filters that the user selects (`selectionMode`), or values the user removes (`onRemove`, which adds the remove buttons and lets Backspace remove the focused tag). `TechTag` is a static annotation, not interactive. Do not use `TagGroup` for a label that the user cannot act on.
- **Tooltip vs Popover vs Modal.** `Tooltip` names an action (1 to 6 words, no period, no interactive content, no essential information). `Popover` is a non-blocking surface anchored to a trigger for short interactive content, with no arrow. `Modal` blocks the page for a confirmation or a form. For a destructive confirmation, use `Dialog` with `role="alertdialog"` inside `Modal`: it has no close button and does not close on an outside click.
- **IconButton always needs `label`.** The label is the accessible name and the tooltip. Do not use `title`.
- **Card has one action at most.** The action is a `LinkButton` (with `href`) or a `Button` (with `onPress`), and psmc-ui draws it as a primary button with an arrow.
- **Separator is a divider only.** Use it between groups in a card, a menu, a toolbar or a panel footer. Use spacing, not a separator, between page sections.
- **Menu vs Select.** `Select` picks one value for a field (a form answer). `Menu` runs actions from a button (Edit, Duplicate, Download), and its `selectionMode` is for a choice made in a view, such as a sort order. Do not use a Menu as a form field, and do not use a Select for actions.
- **Destructive actions.** Do not colour a menu item red: a menu has one colour. Name the action plainly ("Delete project"), and confirm it in a `Modal` with a `Dialog` (`role="alertdialog"`) that names the consequence and has the destructive button.
- **Breadcrumbs beyond four levels.** psmc-ui does not collapse a trail. Beyond four levels, the app replaces the middle levels with a `Menu` trigger (an ellipsis `IconButton`) that lists them.
- **Disclosure is not for essential content.** Use `Disclosure` for answers to frequent questions, technical details and secondary filters. Content the user must read to complete a task stays on the page, because a collapsed section can be missed.
- **Tabs for peer views.** Use 2 to 6 tabs with one or two word labels. For navigation between pages, use links instead.
- **ProgressBar vs Meter vs a pending Button.** `ProgressBar` shows a task in progress over time (an upload, an import): give it `value`, or `isIndeterminate` when the progress is unknown. `Meter` shows a quantity in a known range that does not move over time (storage, a quota, a score). A `Button` that runs an action shows it with `isPending` and `pendingLabel`, not with a ProgressBar.
- **Meter tones are chosen by the product.** psmc-ui gives `brand` (the default), `success`, `warning` and `danger`. The app decides which values are good, which are close to a limit, and which are over it, and sets `tone` from that. Always write the value in text (`valueLabel`): colour never carries the information alone.
- **Toast rules.** The names are React Aria's unstable API, so they keep the `UNSTABLE_` prefix: `UNSTABLE_ToastRegion`, `UNSTABLE_Toast`, `UNSTABLE_ToastQueue`. Create the queue once with `new UNSTABLE_ToastQueue<PsmcToastContent>({ maxVisibleToasts: 3 })`. Add info and success toasts with `{ timeout: 5000 }`. Add error toasts, and any toast with an action, without a timeout, so the user can read and act. A toast has one action at most. psmc-ui does not choose the timing: the app passes it.

## Collections

Table, GridList and Tree are interactive collections of rows. React Aria provides the keyboard, the selection and the sorting. The app provides the data.

- **Table vs GridList vs ListBox.** `Table` is for data with several columns that the user compares, sorts or resizes. `GridList` is for rows with one main line, a short description and actions (files, messages, a list that can be reordered). `ListBox` is for a choice made in a list of plain options. A table of one column is a `GridList` or a `ListBox`.
- **GridList grid layout.** `layout="grid"` turns each item into a compact card (media on top, title and one more action below) in columns of at least 240px. For rich content (a description, tags, several actions), use `Card`s in a CSS grid instead of a GridList.
- **GridList vs Tree.** `GridList` is flat. `Tree` is for items nested in levels (folders, categories), where the user expands and collapses a parent row with the arrow keys. Use `Tree` only when the nesting carries meaning.
- **Tree vs NavigationTree (not shipped yet).** A file tree or a category tree is a `Tree`. The navigation of a site is a `NavigationTree`, which is not shipped yet (follow the missing-component rule).
- **Sorting.** psmc-ui does not sort rows. Set `allowsSorting` on a `Column`, pass `sortDescriptor` and `onSortChange`, and sort the data in the app, or load the sorted data with `useAsyncList`. React Aria sets `aria-sort` and the arrow is drawn from that state.

  ```tsx
  const [sort, setSort] = useState<SortDescriptor>({ column: "budget", direction: "ascending" });
  const sorted = [...projects].sort((a, b) => (a.budget - b.budget) * (sort.direction === "ascending" ? 1 : -1));

  <Table aria-label="Projects" sortDescriptor={sort} onSortChange={setSort}>
    <TableHeader>
      <Column id="name" isRowHeader>Project</Column>
      <Column id="budget" align="end" allowsSorting>Budget</Column>
    </TableHeader>
    <TableBody items={sorted}>{(project) => <Row id={project.id}><Cell>{project.name}</Cell><Cell align="end">{project.budget}</Cell></Row>}</TableBody>
  </Table>
  ```

- **Loading.** Add `TableLoadMoreItem` as the last child of `TableBody` with `isLoading` while the app loads more rows (`onLoadMore` starts the load). The row shows an indeterminate `ProgressBar`. For the first load of an empty table, show the indeterminate `ProgressBar` in `renderEmptyState` instead of the empty message.
- **Drag and drop.** Use `useDragAndDrop` (re-exported by psmc-ui) with `renderDropIndicator` to show the insertion line, and `onReorder` to reorder the data. psmc-ui does not reorder rows.

  ```tsx
  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) => [...keys].map((key) => ({ "text/plain": String(key) })),
    renderDropIndicator: (target) => <DropIndicator target={target} />,
    onReorder(event) {
      setFiles((current) => moveItems(current, event.keys, event.target.key, event.target.dropPosition));
    },
  });

  <GridList aria-label="Files" items={files} dragAndDropHooks={dragAndDropHooks}>
    {(file) => <GridListItem id={file.id} textValue={file.name} title={file.name} />}
  </GridList>
  ```

  `moveItems` is the app's own helper that moves the dragged keys before or after the target.

## Dates

Dates use React Aria's date values. psmc-ui does not wrap them and does not accept strings or `Date` objects in their place.

- **DateField vs DatePicker.** `DateField` is the entry itself: the user types the day, month and year (or the hours and minutes in `TimeField`). `DatePicker` is the same field with a calendar button that opens a calendar. The calendar is an aid, not the only way: a user can type the whole date without opening the popover.
- **DatePicker vs DateRangePicker.** `DatePicker` picks one date. `DateRangePicker` picks a start and an end date in one control, with a `RangeCalendar` in the popover.
- **Values.** Install the date library once: `bun add @internationalized/date`. Then use its helpers:

  ```tsx
  import { getLocalTimeZone, parseDate, today } from "@internationalized/date";

  const [date, setDate] = useState<DateValue | null>(null);
  <DatePicker label="Start date" value={date} onChange={setDate} minValue={today(getLocalTimeZone())} />
  <DateField label="Deadline" defaultValue={parseDate("2026-11-27")} />
  ```

  `parseDate("2026-11-27")` reads an ISO date. `today(getLocalTimeZone())` is the current day in the user's time zone.
- **Validation.** Use React Aria's props: `minValue` and `maxValue` bound the range, and `isDateUnavailable` (a function of a date) blocks single days such as weekends or holidays. React Aria marks the field invalid and psmc-ui shows the `errorMessage`. Blocked days cannot be picked in the calendar, and a typed date outside the range is invalid.
- **Range shortcuts.** React Aria has no "Last 7 days" option. Build the shortcuts in the app: a row of `ToggleButton`s above the `RangeCalendar` (or beside the `DateRangePicker`), each one setting the range with `setValue`. The app computes the dates from `today(getLocalTimeZone())`.

## Forms

- Put fields in a `Form`. Fields stack with a consistent gap, and actions sit at the bottom left.
- Labels sit above each field. Mark optional fields with `isOptional`, which adds "(optional)". Required fields show no asterisk: use `isRequired`.
- Validation is React Aria's. Use `isRequired`, `isInvalid`, `validate` and `validationBehavior` on the fields and `Form`. On a failed submit, React Aria blocks the submit and focuses the first invalid field. Server errors go in `validationErrors`, keyed by field name.
- Errors appear on each field, through `errorMessage`, in the PSMC error style.
- Group related fields with `Fieldset` and a `legend`.
- **SearchField vs ComboBox.** `SearchField` filters or searches free text: a search box with a clear button, Enter submits (`onSubmit`) and Escape clears. Use it when the user types a query and no list of suggestions is shown. When the user picks one value from a list, or the list suggests values as they type, use `ComboBox` (see Choice). Give a SearchField without a visible label an `aria-label`.
- **NumberField with formatOptions.** Put the unit in `formatOptions`, not in the label: `formatOptions={{ style: "currency", currency: "EUR" }}` shows "1 250 €", and a percentage uses `style: "percent"`. The label names the field only ("Budget", not "Budget (€)"). Set the locale with `I18nProvider`. Use `minValue` and `maxValue` for the bounds, and the buttons disable themselves at a bound.
- **Slider vs NumberField.** `Slider` is for a rough value on a range, where the position on the scale matters more than the exact number (a volume, an opacity, a price range with `defaultValue={[min, max]}`). `NumberField` is for an exact value. When the exact value also matters, use a `NumberField`, or a `Slider` with a `NumberField` beside it.
- **DropZone keeps uploads accessible.** Always put a `FileTrigger` around a secondary sm `Button` (for example "Choose file") inside the `DropZone`, so the file picker opens without a drop. Dropping is a shortcut, never the only way to add a file. `DropZone` has no invalid state and psmc-ui does not validate files. When the consumer rejects a dropped file, report it next to the zone, for example with a Toast (see Status), and keep the zone in its default look.
- Known gap: the design reference's Form README describes a summary of errors at the top of the form. psmc-ui does not build it, because React Aria provides no such behaviour and psmc-ui adds none. Do not hand-build it. Show the per-field errors and tell the user about the gap.

## Icons

- Import each icon by its Lucide component name from `@fyloup/psmc-icons`: `import { Download } from "@fyloup/psmc-icons";`, then `<Download />`.
- There is no `Icon` component and no lookup by name. `import { Icon }` does not type-check. Use the canonical Lucide names (`ArrowRight`, not `ArrowRightIcon`; `TriangleExclamationPoint`, not `AlertTriangle`).
- Icons are decorative, so they are hidden from assistive technology. Give an icon an `aria-label` only when it carries meaning on its own.
- The PSMC stroke (1.75) is applied by `styles.css`. Do not set stroke widths in app code.
- Size an icon through a token in a stylesheet (for example `width: var(--psmc-ui-icon-md)`), not with pixel values.
- Reference mapping, from the design reference icon names to the Lucide component:

| Reference icon   | Lucide component           |
| ---------------- | -------------------------- |
| `arrow-right`    | `ArrowRight`               |
| `arrow-up`       | `ArrowUp`                  |
| `arrow-down`     | `ArrowDown`                |
| `arrow-up-right` | `ArrowUpRight`             |
| `download`       | `Download`                 |
| `upload`         | `Upload`                   |
| `at`             | `AtSign`                   |
| `plus`           | `Plus`                     |
| `minus`          | `Minus`                    |
| `check`          | `Check`                    |
| `close`          | `X`                        |
| `chevron-down`   | `ChevronDown`              |
| `chevron-up`     | `ChevronUp`                |
| `chevron-left`   | `ChevronLeft`              |
| `chevron-right`  | `ChevronRight`             |
| `search`         | `Search`                   |
| `calendar`       | `Calendar`                 |
| `clock`          | `Clock`                    |
| `info`           | `Info`                     |
| `check-circle`   | `CircleCheck`              |
| `alert`          | `TriangleExclamationPoint` |
| `more`           | `Ellipsis`                 |
| `list`           | `List`                     |
| `grid`           | `LayoutGrid`               |
| `align-left`     | `TextAlignStart`           |
| `align-center`   | `TextAlignCenter`          |
| `file`           | `File`                     |
| `folder`         | `Folder`                   |
| `home`           | `House`                    |
| `settings`       | `SlidersHorizontal`        |

## Tokens, theme and no shadows

- Every design value comes from a token: `var(--psmc-ui-<name>)`. Colours include `surface`, `surface-raised`, `ink`, `ink-muted`, `ink-subtle`, `line`, `line-strong`, `brand`, `brand-strong`, `brand-hover`, `brand-soft`, `on-brand`, `inverse`, `success`, `warning`, `danger` (with `-soft` variants) and `scrim`. Spacing is `space-1` to `space-20`, radii are `radius-xs` to `radius-pill`, and sizes, strokes and opacity have their own families (for example `control-md`, `badge-height`, `border-thin`, `focus-ring-width`, `grid-opacity`). Default widths (for example `field-width`, `calendar-width`, `modal-sm`) are in the `layout` family, not in `size`.
- Do not write hex colours, `rgb()`, `hsl()`, named colours or pixel values in CSS for design values. `0` is fine.
- Text uses the type classes `psmc-ui-text-<style>`, for example `psmc-ui-text-heading`, `psmc-ui-text-body`, `psmc-ui-text-label` and `psmc-ui-text-overline`. The styles are `display`, `title`, `heading`, `section`, `lead`, `description`, `body`, `body-sm`, `button-sm`, `button`, `button-lg`, `label`, `overline`, `tag`, `badge`, `caption`, `calendar-day` and `mono`.
- No shadows. `box-shadow` and `drop-shadow` are rejected. Elevation comes from a surface colour and a 1px `line` border.
- Class names in app CSS use the `psmc-ui-` prefix. Do not write `is-*` state classes. Style states with the React Aria `data-*` attributes (for example `[data-hovered]`, `[data-focus-visible]`, `[data-disabled]`).
- Focus rings come from psmc-ui. Do not remove outlines.
- Theme: only the `data-theme` attribute on `<html>` picks the theme. Do not branch on `prefers-color-scheme`.
- In dark theme, `brand` is never used for text. Use `brand-strong` for blue text and links.
- Motion respects `prefers-reduced-motion`. Do not add animations that ignore it.
- A page surface can use the `psmc-ui-grid-bg` class for the visible grid background.

## Tone

The design reference sets the content rules. Write UI text in English.

- Short, factual sentences. Lead with what was delivered, with a number when there is one.
- List items start with a noun or a verb.
- No exclamation marks, no emoji, no superlatives ("passionate", "innovative").
- Uppercase labels separated by a spaced hyphen, for example `PRODUCT DESIGNER - ORGANISATION`.

## Props keep their React Aria names

- Use `onPress`, `isDisabled`, `isPending`, `isInvalid`, `isRequired`, `isSelected` and `onChange`, not `onClick`, `disabled`, `loading` or `aria-busy`. TypeScript rejects `onClick`, `disabled` and `loading` on `Button`.
- `href` belongs to `Link` and `LinkButton`, not to `Button`.
- psmc-ui adds only visual props: `variant`, `size`, `startIcon`, `endIcon`, `pendingLabel`, `label` (IconButton), `isOptional`, `prefix`, `suffix`, `title`, `intro`, `variant`, `actions` (Form and Dialog), `as`, `meta`, `points`, `tags`, `media` and `legend`.
- `isPending` keeps focus, blocks presses and announces the change. The spinner is labelled with `pendingLabel`, and React Aria puts that label into the button name ("Save changes Loading").
- The design reference's component READMEs and previews describe a prototype API (`onClick`, `href` on `Button`, `loading`, `Icon name="..."`). Those names are superseded by this skill.

## Missing-component rule

When no psmc-ui component fits (for example a NavigationTree, which the design reference describes but this package does not ship yet):

1. Do not build the behaviour in app code. No hand-written focus management, keyboard handling, overlay logic or ARIA wiring, and no React Aria import in app code (the lint config rejects it).
2. Compose the missing component inside psmc-ui, from React Aria Components and the PSMC styles, following the existing components (tokens only, React Aria props, `psmc-ui-` classes, a test with axe).
3. Propose adding it to psmc-ui and ask the user before using a native element in its place. A native element without behaviour is not a substitute for a component with behaviour.

## Biome config

Consumers lint with the shared config. Add it once:

```sh
bun add -d @fyloup/psmc-biome-config
```

```json
{
  "extends": ["@fyloup/psmc-biome-config"]
}
```

The config reports these as errors, each with a message that names the psmc-ui component or the icon package to use instead:

- Imports of `react-aria-components`, `react-aria`, `react-stately` and their subpaths, of third-party UI kits (MUI, Chakra UI, Radix UI, Headless UI, shadcn/ui `@/components/ui/*`), and of other icon sets (`lucide-react`, Material Symbols, Heroicons, Tabler, Phosphor, react-icons).
- Raw `button`, `dialog`, `select`, `table`, `progress`, `meter` and `details` elements, raw `input` elements of type `checkbox`, `radio`, `range`, `date`, `datetime-local`, `month`, `week`, `time`, `search`, `number` and `file` (`type="hidden"` and `type="text"` are allowed), and `role="dialog"`. A raw `table` is for `Table`, which handles static data too; a raw date input is for `DateField` or `DatePicker`; a raw time input is for `TimeField`.
- In CSS: hex colours, colour functions such as `rgb()` and `hsl()`, named colours, `box-shadow` and `drop-shadow`.

Fix the code. Do not disable a rule. The messages name psmc-ui components that the package ships, so use them. The raw `search`, `number` and `file` inputs, and the raw `progress`, `meter` and `details` elements, name their psmc-ui replacements (`SearchField`, `NumberField`, `FileTrigger` or `DropZone`, `ProgressBar`, `Meter` and `Disclosure`).

## Known gaps in this version

- `Form` has no error summary (see Forms).
- Components listed as not shipped in the inventory section are not in this package yet.
- `DropZone` and `TagGroup` have no invalid state, because React Aria provides none. Report a rejected file next to the DropZone (for example with a Toast), and say which tag is wrong next to the TagGroup.
- Use this skill, not the component READMEs, for prop names.
