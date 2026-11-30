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

Every component is exported from the root `@fyloup/psmc-ui` and from its own subpath (for example `@fyloup/psmc-ui/text-field`). Import from the root unless a bundle size matters. The table lists the Phase 1 exports. The props are the psmc-ui props plus the React Aria props named in the last column; for the full React Aria prop list, see the React Aria documentation (or the React Aria MCP server, see `agent/README.md`).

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
```

Utilities (no visual styling, React Aria references re-exported from the root only): `FocusRing`, `FocusScope`, `VisuallyHidden`, `I18nProvider`, `Virtualizer`, `Group`. There is no `PortalProvider`: overlays already portal to `document.body`.

Not shipped in Phase 1: Menu, ComboBox, SearchField, NumberField, ToggleButton, Toolbar, Disclosure, Breadcrumbs, Toast, ProgressBar, Meter, TagGroup, ListBox, Slider, DropZone, FileTrigger, Table, GridList, Tree, DateField, TimeField, DatePicker, Calendar, Autocomplete, Sheet, NavigationTree, TokenField, ColorPicker and its parts. The design reference describes them, but they do not exist in this package yet. Follow the missing-component rule for these.

## Choosing a component

These rules come from the usage notes in the design reference (`design/psmc/components/<Name>/README.md`).

- **One primary Button per view.** `variant="primary"` is for the single main action of the view. `secondary` is for an important but secondary action. `tertiary` is for a discreet action. Labels are short and start with a verb, and they say exactly what happens ("Delete project", not "OK").
- **Button vs LinkButton vs Link.** `Button` runs an action (`onPress`). `LinkButton` navigates (`href`) and looks like a button. `Link` is for a link inside running text only. A lone "Read more" is a `LinkButton` with `variant="tertiary"` and an arrow `endIcon`.
- **Switch vs Checkbox.** `Switch` is for a setting that takes effect at once (there is no save button). `Checkbox` is for a choice that is confirmed by a submit. For a partial "select all", use `Checkbox` with `isIndeterminate`.
- **RadioGroup vs Select.** `RadioGroup` is for a single choice where all options stay visible: always for fewer than 5 options, and never for more than 6. `Select` is for 5 to 15 options (5 or 6 can be either; prefer `RadioGroup` when comparing the options matters). More than 15 options, or a list that needs search, is a `ComboBox` (not shipped, see missing-component rule).
- **Tooltip vs Popover vs Modal.** `Tooltip` names an action (1 to 6 words, no period, no interactive content, no essential information). `Popover` is a non-blocking surface anchored to a trigger for short interactive content, with no arrow. `Modal` blocks the page for a confirmation or a form. For a destructive confirmation, use `Dialog` with `role="alertdialog"` inside `Modal`: it has no close button and does not close on an outside click.
- **IconButton always needs `label`.** The label is the accessible name and the tooltip. Do not use `title`.
- **Card has one action at most.** The action is a `LinkButton` (with `href`) or a `Button` (with `onPress`), and psmc-ui draws it as a primary button with an arrow.
- **Separator is a divider only.** Use it between groups in a card, a menu, a toolbar or a panel footer. Use spacing, not a separator, between page sections.
- **Tabs for peer views.** Use 2 to 6 tabs with one or two word labels. For navigation between pages, use links instead.

## Forms

- Put fields in a `Form`. Fields stack with a consistent gap, and actions sit at the bottom left.
- Labels sit above each field. Mark optional fields with `isOptional`, which adds "(optional)". Required fields show no asterisk: use `isRequired`.
- Validation is React Aria's. Use `isRequired`, `isInvalid`, `validate` and `validationBehavior` on the fields and `Form`. On a failed submit, React Aria blocks the submit and focuses the first invalid field. Server errors go in `validationErrors`, keyed by field name.
- Errors appear on each field, through `errorMessage`, in the PSMC error style.
- Group related fields with `Fieldset` and a `legend`.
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

- Every design value comes from a token: `var(--psmc-ui-<name>)`. Colours include `surface`, `surface-raised`, `ink`, `ink-muted`, `ink-subtle`, `line`, `line-strong`, `brand`, `brand-strong`, `brand-hover`, `brand-soft`, `on-brand`, `inverse`, `success`, `warning`, `danger` (with `-soft` variants) and `scrim`. Spacing is `space-1` to `space-20`, radii are `radius-xs` to `radius-pill`, and sizes, strokes and opacity have their own families (for example `control-md`, `border-thin`, `focus-ring-width`, `grid-opacity`).
- Do not write hex colours, `rgb()`, `hsl()`, named colours or pixel values in CSS for design values. `0` is fine.
- Text uses the type classes `psmc-ui-text-<style>`, for example `psmc-ui-text-heading`, `psmc-ui-text-body`, `psmc-ui-text-label` and `psmc-ui-text-overline`. The styles are `display`, `title`, `heading`, `section`, `lead`, `description`, `body`, `body-sm`, `button-sm`, `button`, `button-lg`, `label`, `overline`, `tag`, `caption` and `mono`.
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

When no psmc-ui component fits (for example a Menu, a ComboBox or a Slider, which the design reference describes but this package does not ship):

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
- Raw `button`, `dialog` and `select` elements, raw `input` elements of type `checkbox`, `radio`, `range` and `date` (`type="hidden"` is allowed), and `role="dialog"`.
- In CSS: hex colours, colour functions such as `rgb()` and `hsl()`, named colours, `box-shadow` and `drop-shadow`.

Fix the code. Do not disable a rule. Some messages name components that the package does not ship yet (for example `DateField` or `Slider`), so use the missing-component rule for them.

## Known gaps in this version

- `Form` has no error summary (see Forms).
- Phase 2 and 3 components are not shipped (see the inventory section).
- Use this skill, not the component READMEs, for prop names.
