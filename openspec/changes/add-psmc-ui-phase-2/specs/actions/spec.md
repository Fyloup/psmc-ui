# Spec Delta

## ADDED Requirements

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
