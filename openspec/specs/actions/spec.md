# actions Specification

## Purpose

Provides the PSMC action components (Button, LinkButton, IconButton, Link, ToggleButton, ToggleButtonGroup and Toolbar): React Aria components with the PSMC variants, sizes and state styling from their reference READMEs applied, and React Aria's API and behaviour left unchanged.

## Requirements

### Requirement: Button variants
`Button` SHALL be React Aria `Button` with PSMC styling. `variant` (default `primary`) selects: `primary`, a `brand` fill with `on-brand` text; `secondary`, transparent with a 1.5px `brand-strong` border and text; `tertiary`, `brand-strong` text only with reduced horizontal padding.

#### Scenario: Default variant
- **WHEN** `<Button>Download CV</Button>` is rendered
- **THEN** it renders a primary button with a `brand` background and `on-brand` label

#### Scenario: Secondary variant
- **WHEN** `<Button variant="secondary">All projects</Button>` is rendered
- **THEN** it has a transparent background, a 1.5px `brand-strong` border and `brand-strong` text

### Requirement: Button keeps the React Aria API
Button SHALL expose React Aria `ButtonProps` unchanged (`onPress`, `isDisabled`, `isPending`, `type`, `slot`, …). PSMC SHALL only add the visual props `variant`, `size`, `startIcon`, `endIcon` and `pendingLabel`. It SHALL NOT add aliases such as `onClick`, `disabled` or `loading`.

#### Scenario: Press handler
- **WHEN** a focused `<Button onPress={fn}>` receives Enter
- **THEN** `fn` is called once, exactly as React Aria `Button` would call it

#### Scenario: No aliases
- **WHEN** consumer code passes `loading` or `disabled` to `Button`
- **THEN** `tsc` reports an unknown prop

### Requirement: Button hover states
On hover (`data-hovered`), `primary` SHALL switch to `brand-hover`, `secondary` SHALL fill with `brand-soft`, and `tertiary` SHALL show a 1.5px underline.

#### Scenario: Primary hover
- **WHEN** a pointer hovers a primary button
- **THEN** its background becomes `brand-hover`

#### Scenario: Tertiary hover
- **WHEN** a pointer hovers a tertiary button
- **THEN** its label is underlined with a 1.5px line

### Requirement: Button disabled styling
When React Aria marks the button disabled (`data-disabled`), `primary` SHALL use a `line` background with `ink-muted` text, `secondary` a `line` border with `ink-subtle` text, and `tertiary` `ink-subtle` text without underline. The cursor SHALL be `not-allowed`.

#### Scenario: Disabled button
- **WHEN** `<Button isDisabled onPress={fn}>` is clicked
- **THEN** `fn` is not called (React Aria behaviour) and the button shows the disabled styling of its variant

### Requirement: Button sizes
`size` SHALL accept `sm` (`control-sm` 36px, `space-4` padding, `button-sm` text, 16px icons), `md` (default, `control-md` 44px, `space-6`, `button` text, 18px icons) and `lg` (`control-lg` 52px, `space-8`, `button-lg` text, 20px icons). `tertiary` SHALL use `space-2`, `space-3` and `space-4` horizontal padding at `sm`, `md` and `lg`.

#### Scenario: Large size
- **WHEN** `<Button size="lg">` is rendered
- **THEN** it is 52px high with 20px icons

### Requirement: Button icons
`startIcon` and `endIcon` SHALL accept elements rendered before and after the label, sized by the button to its size's icon size and hidden from assistive technology.

#### Scenario: End icon
- **WHEN** `<Button variant="tertiary" endIcon={<ArrowRight />}>See all</Button>` is rendered
- **THEN** an 18px arrow follows the label and is not announced

### Requirement: Button pending styling
With React Aria `isPending`, Button SHALL render, in place of `startIcon`, a spinning `currentColor` indicator built on React Aria `ProgressBar` (indeterminate, labelled by `pendingLabel`, default "Loading"). The label SHALL sit in a span with an id that Button passes as `aria-labelledby`, so React Aria composes the name from the label and the progress bar. React Aria keeps focus, blocks presses, sets `aria-disabled` and announces the change. The label, width and colours SHALL stay.

#### Scenario: Pending keeps focus and label
- **WHEN** a focused button switches to `isPending`
- **THEN** it keeps keyboard focus, presses are ignored, its visible label is unchanged and a spinner replaces the start icon

#### Scenario: Reduced motion
- **WHEN** a pending button is shown under `prefers-reduced-motion: reduce`
- **THEN** the spinner rotates at the slowed speed from the README

#### Scenario: Pending text button name
- **WHEN** `<Button isPending>Save changes</Button>` is rendered
- **THEN** its accessible name is "Save changes Loading", composed by React Aria from the label span and the progress bar

### Requirement: LinkButton
`LinkButton` SHALL be React Aria `Link` with the Button styling (`variant`, `size`, `startIcon`, `endIcon`), for navigation actions that look like buttons. It SHALL expose React Aria `LinkProps` unchanged, including `href` and `isDisabled`.

#### Scenario: Navigation styled as button
- **WHEN** `<LinkButton href="/cv.pdf" startIcon={<Download />}>Download CV</LinkButton>` is rendered
- **THEN** a link to `/cv.pdf` renders as a primary pill with the download icon

#### Scenario: Disabled link button
- **WHEN** `<LinkButton href="/cv.pdf" isDisabled>` is rendered
- **THEN** React Aria renders it without a working navigation and marks it `aria-disabled`, and it shows the disabled styling

### Requirement: IconButton
`IconButton` SHALL be React Aria `Button` styled as a round icon-only button with the Button variants, sizes, disabled and pending styling, defaulting to `variant="secondary"`. `tertiary` SHALL show a `brand-soft` disc on hover. Sizes are 36, 44 and 52px with 16, 18 and 20px icons.

#### Scenario: Default IconButton
- **WHEN** `<IconButton label="Email"><AtSign /></IconButton>` is rendered
- **THEN** it renders a 44px outlined circle with an 18px `brand-strong` icon

### Requirement: IconButton accessible name and tooltip
`label` SHALL be required by the type. It SHALL be passed as `aria-label`, the child icon SHALL be hidden from assistive technology, and the label SHALL be shown in a PSMC `Tooltip` through React Aria `TooltipTrigger`. When pending, React Aria composes the accessible name from the label and the progress bar ("Save Loading").

#### Scenario: Missing label
- **WHEN** consumer code renders `<IconButton><AtSign /></IconButton>`
- **THEN** `tsc` reports a missing `label`

#### Scenario: Pending name
- **WHEN** `<IconButton label="Save" isPending>` is rendered
- **THEN** its accessible name is "Save Loading"

### Requirement: Link
`Link` SHALL be React Aria `Link` rendering inline text in `brand-strong` with a 1px underline offset by 3px, thickening to 2px on hover. Disabled links SHALL render `ink-subtle` without underline. There SHALL be no visited colour.

#### Scenario: Hover thickens underline
- **WHEN** a pointer hovers a `Link`
- **THEN** its underline becomes 2px

#### Scenario: Disabled link
- **WHEN** `<Link isDisabled href="/x">` is rendered
- **THEN** it renders `ink-subtle` without underline and cannot be activated

### Requirement: External link icon
When `target="_blank"` is set on `Link`, it SHALL append a 16px `arrow-up-right` icon after the text, hidden from assistive technology. psmc-ui SHALL NOT alter the `rel` handling of React Aria or the browser.

#### Scenario: External link icon
- **WHEN** `<Link href="https://example.com" target="_blank">docs</Link>` is rendered
- **THEN** a 16px `arrow-up-right` icon follows the text

### Requirement: ToggleButton
`ToggleButton` SHALL wrap React Aria `ToggleButton` with its props unchanged, as a 36px (`control-sm`) pill with a `border-strong` `line-strong` border, transparent background and `button-sm` `ink` label. Selected SHALL fill it with `brand-soft`, with a `brand-strong` border and text. The label SHALL NOT change with the state, which React Aria exposes through `aria-pressed`.

#### Scenario: Toggle on
- **WHEN** an unselected `<ToggleButton>Favourite</ToggleButton>` is pressed
- **THEN** it has `aria-pressed="true"`, a `brand-soft` background, and a `brand-strong` border and label that still reads "Favourite"

### Requirement: ToggleButton icon
ToggleButton SHALL accept a visual `icon` prop that renders a 16px icon before the label. With an icon and no label, it SHALL render as a round `control-sm` icon-only button named by the consumer's `aria-label`.

#### Scenario: Icon-only toggle
- **WHEN** `<ToggleButton icon={<LayoutGrid />} aria-label="Grid view" />` is rendered
- **THEN** it is a round 36px button whose accessible name is "Grid view"

### Requirement: ToggleButton states
ToggleButton SHALL show: hover with an `ink-subtle` border, the focus ring on keyboard focus, and disabled with a `line` border and `ink-subtle` text.

#### Scenario: Disabled toggle
- **WHEN** `<ToggleButton isDisabled>Grid</ToggleButton>` is rendered
- **THEN** it has a `line` border and `ink-subtle` text, and pressing it does not change `aria-pressed`

### Requirement: ToggleButtonGroup
`ToggleButtonGroup` SHALL wrap React Aria `ToggleButtonGroup` with its props unchanged, as a segmented control: a `surface-raised` pill with a 1px `line-strong` border and `segment-inset` padding, holding borderless ToggleButton segments of `segment-height` spaced by `hairline-gap`. Unselected segments are `ink-muted` and turn `ink` on hover. The selected segment is `brand-soft` with `brand-strong` text.

#### Scenario: Single selection
- **WHEN** a `ToggleButtonGroup` with `selectionMode="single"` has "List" selected and the user presses "Grid"
- **THEN** "Grid" becomes the only selected segment and shows `brand-soft` with `brand-strong` text

#### Scenario: Arrow keys move between segments
- **WHEN** a segment has keyboard focus and the user presses the right arrow
- **THEN** focus moves to the next segment as React Aria provides, and that segment shows the focus ring

### Requirement: Toolbar
`Toolbar` SHALL wrap React Aria `Toolbar` with its props unchanged, as an inline `surface-raised` pill with a 1px `line` border, `space-1` padding and `space-1` gaps. It holds tertiary sm `IconButton`s, `ToggleButton`s and vertical `Separator`s. A selected icon-only ToggleButton inside a Toolbar SHALL show a round `brand-soft` disc instead of the pill border.

#### Scenario: One tab stop
- **WHEN** a Toolbar with four IconButtons is reached with the Tab key, and the user then presses the right arrow
- **THEN** only the first button takes focus on Tab, and the arrow moves focus to the second button

#### Scenario: Separator inside a toolbar
- **WHEN** a vertical `Separator` sits between two groups of buttons in a Toolbar
- **THEN** it is `separator-vertical` (24px) high and `line` coloured
