# choice Specification

## Purpose

Provides the PSMC choice components that let users pick values from a set, starting with Select in Phase 1. ComboBox, TagGroup, Autocomplete and TokenField join this capability in later phases.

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
