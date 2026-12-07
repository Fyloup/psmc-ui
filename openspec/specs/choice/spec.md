# choice Specification

## Purpose

Provides the PSMC choice components that let users pick values from a set: Select, ComboBox, ListBox and TagGroup. Autocomplete and TokenField join this capability in a later phase.

## Requirements

### Requirement: Select trigger
`Select` SHALL wrap React Aria `Select`, `SelectValue`, `Button`, `Popover` and `ListBox`. Its trigger SHALL look like a TextField control (44px, shared label, description and error anatomy), show the value in `body` `ink` or the placeholder in `ink-subtle`, and end with an 18px `ink-subtle` `chevron-down` that rotates 180° while open.

#### Scenario: Placeholder
- **WHEN** `<Select label="Country" placeholder="Select a country">` is rendered with no value
- **THEN** the trigger shows "Select a country" in `ink-subtle` and a chevron pointing down

#### Scenario: Open state
- **WHEN** the trigger is pressed
- **THEN** the list opens, the trigger border becomes `brand-strong` and the chevron points up

### Requirement: Select list
The list SHALL open in a floating surface as wide as the trigger, with `space-2` padding, at most 320px high with scrolling beyond. Options are 40px, `body-sm`, `radius-sm`. Hovered and keyboard-focused options get a `brand-soft` background. The selected option shows an 18px `brand-strong` check on the right. Disabled options are `ink-subtle`.

#### Scenario: Keyboard selection
- **WHEN** the list is open, the user presses the down arrow twice then Enter
- **THEN** the second option after the current one is selected, the list closes and focus returns to the trigger

#### Scenario: Selected option marked
- **WHEN** the list opens with "France" selected
- **THEN** the "France" option shows a `brand-strong` check on the right

#### Scenario: Long list scrolls
- **WHEN** the list has 15 options
- **THEN** the surface is at most 320px high and scrolls

### Requirement: Select sections
Select SHALL support option sections, each with a header in the `overline` type style (12px, uppercase) in `ink-subtle` and a `line` rule between sections.

#### Scenario: Sectioned options
- **WHEN** options are grouped in "Europe" and "Asia" sections
- **THEN** each group shows its uppercase header and a 1px `line` rule separates the groups

### Requirement: Select states
Select SHALL share the field states: hover `ink-subtle` border, focus ring on keyboard focus, invalid `danger` border with an error message, disabled transparent with a `line` border and `ink-subtle` text.

#### Scenario: Required without value
- **WHEN** a required Select is submitted in a Form with no value
- **THEN** the trigger gets a `danger` border and the error message is shown

### Requirement: ComboBox
`ComboBox` SHALL wrap React Aria `ComboBox`, `Input`, `Button`, `Popover` and `ListBox` with the ComboBox props unchanged. Its control SHALL look like a TextField control and end with a 36px round chevron button (`ChevronDown`, `ink-subtle`). Its list SHALL use the Select list surface and the shared option styling. Consumers pass `ComboBoxItem` and `ComboBoxSection` children.

#### Scenario: Typing filters
- **WHEN** a ComboBox with the options "France", "Finland" and "Spain" receives the text "f"
- **THEN** the list opens with "France" and "Finland" only, as React Aria's filter provides

#### Scenario: Keyboard selection
- **WHEN** the list is open and the user presses the down arrow then Enter
- **THEN** the highlighted option is selected, the input shows its text and the list closes

### Requirement: ComboBox match highlight
An option SHALL style a `<mark>` inside its text with no background, inherited colour and a `border-strong` thick `brand-strong` underline offset by `underline-offset`. psmc-ui SHALL NOT compute the match: the consumer wraps the matching text in `<mark>`.

#### Scenario: Consumer marks the match
- **WHEN** an option renders `<mark>Fr</mark>ance`
- **THEN** "Fr" is underlined in `brand-strong`, with no bold and no highlight background

### Requirement: ComboBox empty state
ComboBox SHALL accept a visual `emptyMessage` prop, rendered as the list's empty state in `body-sm` `ink-subtle`. The list SHALL show it only when the consumer sets React Aria's `allowsEmptyCollection`.

#### Scenario: No results
- **WHEN** a ComboBox with `allowsEmptyCollection` and `emptyMessage="No results"` is filtered to no option
- **THEN** the open list shows "No results" in `ink-subtle`

### Requirement: ListBox
`ListBox`, `ListBoxItem` and `ListBoxSection` SHALL wrap their React Aria counterparts with the props unchanged, as an always visible list on a `surface-raised` panel with a 1px `line` border, `radius-lg` and `space-2` padding, using the shared option styling. `ListBoxItem` SHALL accept a visual `description`, rendered as a second line in `caption` `ink-subtle`.

#### Scenario: Multiple selection
- **WHEN** a ListBox with `selectionMode="multiple"` has two selected items
- **THEN** each selected item shows the `brand-strong` check on its right

#### Scenario: Two-line option
- **WHEN** `<ListBoxItem description="Shared with 3 people">Design</ListBoxItem>` is rendered
- **THEN** the option shows "Design" and the description below it, and the description is part of the option's accessible description

### Requirement: TagGroup
`TagGroup` and `Tag` SHALL wrap their React Aria counterparts with the props unchanged. TagGroup SHALL render its visual `label` (uppercase, above) and React Aria `TagList` itself, passing it the children, `items` and `renderEmptyState`. Tags are `chip-height` pills with a 1px `line-strong` border, `surface-raised` background and `tag` `ink` text, spaced by `space-2`. The empty state SHALL use `caption` `ink-subtle`. TagGroup is distinct from the static `TechTag`.

#### Scenario: Empty group
- **WHEN** a TagGroup has no tags and the consumer passes `renderEmptyState`
- **THEN** its content renders in `caption` `ink-subtle`

### Requirement: TagGroup selection and removal
With `selectionMode`, a selected tag SHALL be `brand-soft` with a `brand-strong` border and text. With `onRemove`, each tag SHALL end with a `chip-remove` round remove button showing a 14px `X`, with a `brand-soft` hover. Tags SHALL show hover (`ink-subtle` border), the focus ring, and disabled (`line` border, `ink-subtle` text).

#### Scenario: Backspace removes
- **WHEN** a removable tag has keyboard focus and the user presses Backspace
- **THEN** `onRemove` is called with its key, as React Aria provides

#### Scenario: Remove button named
- **WHEN** a removable tag "Design" is rendered
- **THEN** its remove button has an accessible name provided by React Aria, and Tab reaches it only from its focused tag, as React Aria provides
