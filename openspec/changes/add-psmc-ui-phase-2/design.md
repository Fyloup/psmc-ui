# Design

## Context

Phase 1 is archived and its decisions (D0 to D18 in `openspec/changes/archive/2026-12-01-add-psmc-ui-phase-1/design.md`) still hold: React Aria for behaviour, `forwardRef` components that spread the React Aria props, ported `bundle.css` rules with tokens only, data-attribute states, one folder per component with the four files plus `contrast.ts` and `index.ts`, one entry and stylesheet per folder, Docker-only baselines, and a parity entry per component. This design only records what Phase 2 adds or changes. See proposal.md for the motivation and the delta specs for the requirements.

Facts checked for this change:

- `react-aria-components` 1.22.1 (installed, unchanged) exports every Phase 2 part: `Menu`, `MenuTrigger`, `MenuItem`, `MenuSection`, `SubmenuTrigger`, `Keyboard`, `ComboBox`, `SearchField`, `NumberField`, `ToggleButton`, `ToggleButtonGroup`, `Toolbar`, `Disclosure`, `DisclosureGroup`, `DisclosurePanel`, `Breadcrumbs`, `Breadcrumb`, `ProgressBar`, `Meter`, `TagGroup`, `TagList`, `Tag`, `ListBox`, `ListBoxItem`, `ListBoxSection`, `Slider`, `SliderTrack`, `SliderFill`, `SliderThumb`, `SliderOutput`, `DropZone` and `FileTrigger`. Toast exists only as `UNSTABLE_Toast`, `UNSTABLE_ToastRegion`, `UNSTABLE_ToastList`, `UNSTABLE_ToastContent` and `UNSTABLE_ToastQueue` (react-stately's `ToastQueue`, with `maxVisibleToasts` and a per-toast `timeout`).
- Data attributes used for styling: `data-expanded` (Disclosure), `data-drop-target` (DropZone), `data-dragging` and `data-hovered` (SliderThumb), `data-selected` (ToggleButton, Tag, options), `data-has-submenu` and `data-open` (MenuItem), `data-empty` (SearchField, TagList), `data-current` (Breadcrumb), `data-allows-removing` (Tag).
- `ComboBox` has `allowsEmptyCollection`, and `ListBox` and `TagList` have `renderEmptyState`. `DropZone` has no invalid state, and its focusable element (a visually hidden button) takes only `aria-label` and `aria-labelledby`: `aria-describedby` is filtered out.
- `bundle.css` has rules for every Phase 2 component (`psmc-option`, `psmc-kbd`, `psmc-list-header`, `psmc-field-btn`, `psmc-toggle`, `psmc-segmented`, `psmc-toolbar`, `psmc-chip`, `psmc-slider-*`, `psmc-meter`, `psmc-progress`, `psmc-toast-*`, `psmc-breadcrumbs`, `psmc-disclosure-*`, `psmc-dropzone`). Most raw values map to existing tokens (for example 36px is `control-sm`, 32px `chip-height`, 380px `toast-width`, 1.5px `border-strong`, 2px `hairline-gap`, 24px divider `separator-vertical`). The exceptions are listed in P0.
- The Phase 1 `Select` keeps its option, check and section styles in `Select.css`.

## Goals / Non-Goals

**Goals:**
- Ship the 15 Phase 2 components with the Phase 1 conventions unchanged.
- One option style shared by every list, so Select, ComboBox, ListBox and Menu cannot drift.
- Leave every README rule that would need behaviour (match computing, toast timing, breadcrumb collapsing) to the consumer, documented in the skill.

**Non-Goals:**
- Upgrading `react-aria-components`. 1.22.1 covers Phase 2.
- A stable Toast API in psmc-ui ahead of React Aria.
- Phase 3 components and the example app.

## Decisions

### P0. Missing tokens are added upstream first (owner decision)
Following D1, no value is invented in the repository. The owner adds these tokens to the PSMC Claude Design system, then runs the `sync-psmc-design` skill. The names and values below are proposals taken from the reference CSS and preview, and the owner may rename them (the tasks then use the synced names):

| Token (family `size` or `stroke`) | Value | Used by |
| --- | --- | --- |
| `segment-height` | 34px | ToggleButton inside a ToggleButtonGroup |
| `segment-inset` | 3px | ToggleButtonGroup padding (34 + 2 × 3 + 2 × 1 = 42px) |
| `slider-thumb-border` (stroke) | 2px | Slider thumb border |
| `slider-thumb-border-hover` (stroke) | 3px | Hovered Slider thumb border |
| `slider-hit` | 24px | Height of the Slider track box that centres the rail and thumb |
| `slider-width` | 320px | Default Slider width |
| `meter-width` | 320px | Default Meter width |
| `number-field-width` | 200px | Default NumberField width (README: 120 to 200px, preview: 200px) |

The tokens package needs no change, because it discovers families (D1). Task group 1 blocks on this sync. Positions derived from these tokens use `calc()`, for example the rail's top offset `calc((var(--psmc-ui-slider-hit) - var(--psmc-ui-slider-track)) / 2)`.
- *Alternative*: derive the values from existing tokens (for example `control-sm` minus two `hairline-gap`). Rejected by the owner, because the matches are coincidences, not design intent.

### P1. A shared collection module for list options
`packages/ui/src/shared/collection/` holds `option.css` (the option, check, description, keyboard shortcut and section header rules), `OptionCheck` (the 18px `Check` icon shown through `data-selected`) and `SectionHeader` (React Aria `Header` with the overline style). Select, ComboBox, ListBox and Menu import it, so the shared style lives once. The folder is lowercase, so the coverage check skips it, as with `shared/field` (D17). `build-css.ts` already inlines `@import`ed stylesheets once per output.
- The Select CSS move is a refactor, verified by the existing Select baselines passing without regeneration.
- *Alternative*: copy the option rules into each component. Rejected because four copies would drift.

### P2. Components render their own surfaces; triggers are re-exported
As Phase 1's Select renders its Popover and ListBox, Phase 2 components render the React Aria parts that consumers cannot import (the consumer lint forbids React Aria imports):
- `Menu` renders the PSMC Popover surface with list padding around React Aria `Menu`, so `<MenuTrigger><IconButton/><Menu/></MenuTrigger>` works, and so does `<SubmenuTrigger><MenuItem/><Menu/></SubmenuTrigger>`.
- `ComboBox` renders its label, `Group` with `Input` and chevron `Button`, the field description and error, and the Popover with `ListBox`. Consumers pass `ComboBoxItem` and `ComboBoxSection`.
- `TagGroup` renders its `Label` and `TagList`. `Disclosure` renders its `Heading`, trigger `Button` and `DisclosurePanel`. `Slider` renders its label, `SliderOutput`, `SliderTrack`, `SliderFill` and one `SliderThumb` per value.
- Re-exported unchanged, like `DialogTrigger` and `TooltipTrigger` in Phase 1: `MenuTrigger`, `SubmenuTrigger`, `FileTrigger` and `UNSTABLE_ToastQueue`.
- *Alternative*: export every React Aria part styled, and let consumers compose. Rejected because it multiplies exports and lets consumers miss required parts.

### P3. Folders, exports and visual props
One folder per README: `ToggleButton/` (ToggleButton, ToggleButtonGroup), `Toolbar/`, `SearchField/`, `NumberField/`, `Slider/`, `DropZone/` (DropZone, FileTrigger), `ComboBox/` (ComboBox, ComboBoxItem, ComboBoxSection), `ListBox/` (ListBox, ListBoxItem, ListBoxSection), `TagGroup/` (TagGroup, Tag), `Menu/` (MenuTrigger, Menu, MenuItem, MenuSection, SubmenuTrigger), `Breadcrumbs/` (Breadcrumbs, Breadcrumb), `Disclosure/` (Disclosure, DisclosureGroup), `ProgressBar/`, `Meter/` and `Toast/`. The entries are the kebab-case folder names (`./toggle-button`, `./combo-box`, `./list-box`, `./tag-group`, `./drop-zone`, `./progress-bar` and so on), generated from the folder list as in Phase 1.

Visual props added, all of which change appearance only:
- Fields (SearchField, NumberField, ComboBox, Slider, ProgressBar, Meter, TagGroup): `label`, and where the field family has them, `description`, `errorMessage` and `isOptional`, through the shared field parts.
- ToggleButton `icon`. MenuItem `icon` and `shortcut`. ListBoxItem `description`. MenuSection, ComboBoxSection and ListBoxSection `title`. ComboBox `emptyMessage`. Meter `tone`. Disclosure `title` and `level` (heading level, default 3). DropZone `title` and `description`.

### P4. Field buttons join the shared field parts
The 36px round field button (`psmc-field-btn`: `ink-subtle` icon, `brand-soft` hover, `line-strong` when disabled) is used by the SearchField clear button, the NumberField steppers and the ComboBox chevron. It moves into `shared/field/field.css` as `psmc-ui-field-button`, applied to React Aria `Button`s, with the `separator-vertical` `line` divider for NumberField.

### P5. DropZone has no invalid state
The README shows an invalid DropZone, but React Aria 1.22.1's DropZone has no invalid state and drops `aria-describedby`, so an error message could not be linked without adding behaviour. The owner chose to drop `isInvalid` and `errorMessage`: DropZone ships its default, hover, focus, drop-target and disabled looks only. Consumers report rejected files next to the zone, for example with a Toast, and the skill says so. The PARITY.md entry records the README invalid state as not reproduced.

### P6. Toast
- `UNSTABLE_ToastRegion` is React Aria's region with the PSMC class: fixed at the bottom right, inset by `space-6`, a column of `toast-width` with `space-3` gaps. Its children default to rendering each queued toast as `UNSTABLE_Toast`. A consumer may still pass React Aria's render function.
- `UNSTABLE_Toast` renders React Aria `UNSTABLE_Toast` and `UNSTABLE_ToastContent` with `Text slot="title"` and `Text slot="description"` (React Aria names the toast from them), the status icon (`Info` in `brand-strong`, `CircleCheck` in `success`, `TriangleExclamationPoint` in `danger`), the optional action as a tertiary sm `Button` whose `onPress` comes from the content, and a tertiary sm `IconButton` (`X`, `slot="close"`).
- The content type `PsmcToastContent` is `{ title: ReactNode; description?: ReactNode; status?: "info" | "success" | "danger"; action?: { label: string; onPress: () => void } }`.
- Timing and the stack cap stay React Aria options the consumer passes (owner decision). The skill gives the README values.
- Reduced motion: the toast entry fade has no movement, so nothing changes under reduced motion.

### P7. ProgressBar and Meter fills
The fill width comes from React Aria's `percentage` render prop as an inline `width: <n>%`. Percentages are allowed literals. The indeterminate segment is 30% wide and animated with keyframes (`1.4s`, as the reference). Under reduced motion the duration is lengthened, not removed, so the bar still shows activity. The Button and IconButton spinner is unchanged and stays an internal ProgressBar.

### P8. Breadcrumbs separators
`Breadcrumb` renders its children, then an `aria-hidden` "/" span when React Aria's `isCurrent` render prop is false. The psmc-ui `Link` inside is restyled by a descendant rule (`.psmc-ui-breadcrumbs .psmc-ui-link`), so no Breadcrumb-specific link component is needed.

### P9. Toolbar toggles
A ToggleButton with an `icon` and no children gets the `psmc-ui-toggle-button--icon-only` modifier (round, `control-sm` square). Inside a Toolbar, the selected icon-only toggle shows a `brand-soft` disc with no border, matching the tertiary IconButton hover disc. The Phase 1 vertical Separator rule inside `[role="toolbar"]` already gives the 24px height.

### P10. Consumer lint additions
Three GritQL plugins (`no-raw-search.grit`, `no-raw-number.grit`, `no-raw-file.grit`) follow the `no-raw-range.grit` pattern. `noRestrictedElements` gains `progress`, `meter` and `details`. The range message already names `Slider`, which now exists. Each new rule gets valid and invalid fixtures run through the Biome CLI.

### P11. Stories and visual tests
- Toast stories add toasts with no `timeout` and render the region inside the story frame through a story-only decorator class, so captures are stable.
- The DropZone drop-target story dispatches real `dragenter` and `dragover` events with a `DataTransfer` in its play function, and React Aria sets `data-drop-target`.
- Menu, ComboBox and Select-like open states are opened by clicks in play functions, as in Phase 1 (D11).
- Slider hover uses the `pointer-hover` tag with `data-pointer-target` on a thumb.
- The reference capture script gains the 15 Phase 2 previews, giving 30 new reference images.

### P12. Release
One changeset: `@fyloup/psmc-ui` minor (0.2.0), `@fyloup/psmc-tokens` minor (new tokens), `@fyloup/psmc-biome-config` minor (new rules). The exact internal pins (Phase 1 group 10) keep ui and tokens in step.

## Risks / Trade-offs

- [React Aria renames or reshapes Toast when it becomes stable] → The `UNSTABLE_` names warn consumers. The rename is a separate change, released as a minor while psmc-ui is 0.x, with a changeset note.
- [The owner's token names differ from P0] → The tasks refer to P0's names. Task 1.1 records the synced names and the later tasks use them.
- [Moving the Select option CSS changes Select's rendering] → The Select baselines must pass unchanged. Any difference is a bug in the move, not a new baseline.
- [Drag-and-drop and pointer-drag states are flaky in screenshots] → The drop target is produced by dispatched drag events, which React Aria handles synchronously. Slider dragging is not captured, only hover and focus.
- [Toasts are fixed to the viewport corner, so stories could overlap other content] → A story-only class places the region in the story frame. The component CSS is unchanged.
- [jsdom has limited drag-and-drop and layout support] → DropZone and Slider unit tests cover keyboard paths and attributes. Drop target and thumb positions are checked in Playwright.
- [DropZone shows no invalid state although the README does] → The owner chose this over unlinked or name-linked messages (P5); the skill tells consumers how to report rejected files.

## Migration Plan

No consumer migration: Phase 2 only adds exports. The Select option CSS move must not change Select's output. Release as `@fyloup/psmc-ui` 0.2.0 through the normal Changesets flow. Rollback is a patch release that reverts the faulty component, because GitHub Packages versions are immutable.

## Open Questions

- The exact token names in P0 depend on the owner's upstream edit. The plan uses the proposed names until the sync.
