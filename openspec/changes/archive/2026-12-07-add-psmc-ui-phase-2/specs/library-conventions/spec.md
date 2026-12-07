# Spec Delta

## ADDED Requirements

### Requirement: Unstable React Aria exports keep their prefix
When React Aria exports a component only under an `UNSTABLE_` name, psmc-ui SHALL export its PSMC version under the same `UNSTABLE_` name and SHALL NOT offer a stable alias. When React Aria publishes a stable name, a later change renames the psmc-ui export to match.

#### Scenario: Unstable component
- **WHEN** the UI package's root exports are listed
- **THEN** the Toast components appear only as `UNSTABLE_ToastRegion`, `UNSTABLE_Toast` and `UNSTABLE_ToastQueue`

### Requirement: List options share one style
Options in Select, ComboBox, ListBox and Menu SHALL share one style: `option-height` minimum height, `space-3` horizontal padding, `radius-sm`, `body-sm` `ink` text, `hairline-gap` between options, a `brand-soft` background on hover and focus, the focus ring inset by `focus-ring-inset` on keyboard focus, an 18px `brand-strong` check on the right of selected options, `ink-subtle` disabled options, and section headers in the `overline` style in `ink-subtle`.

#### Scenario: Same option in every list
- **WHEN** a Select option, a ComboBox option, a ListBox item and a Menu item are each hovered
- **THEN** each is 40px high with a `brand-soft` background, and the four render identically apart from their content

#### Scenario: Select unchanged
- **WHEN** the Phase 1 Select baselines are compared after the option style is shared
- **THEN** they pass without regeneration

## MODIFIED Requirements

### Requirement: Reduced motion respected
Every animation and transition in psmc-ui SHALL be removed or slowed to a non-moving equivalent when `prefers-reduced-motion: reduce` is active, as each component README specifies.

#### Scenario: Reduced motion
- **WHEN** the user agent reports `prefers-reduced-motion: reduce`
- **THEN** modal entry translation, switch thumb movement and chevron rotation do not animate, and the loading spinner runs at the slowed speed

#### Scenario: Phase 2 motion
- **WHEN** the user agent reports `prefers-reduced-motion: reduce`
- **THEN** the Disclosure icon turns without a transition, and the indeterminate ProgressBar segment moves at the slowed speed

### Requirement: Floating-surface shared styling
Popovers, select lists, ComboBox lists, menus, toasts and other floating surfaces SHALL use `surface-raised`, a 1px `line` border instead of a shadow and `radius-md`. Modals SHALL use `radius-lg` on a `scrim` overlay with a `heading` title.

#### Scenario: Popover surface
- **WHEN** a Popover or Select list is open
- **THEN** it has a 1px `line` border, `radius-md` corners and no shadow

#### Scenario: Menu and toast surfaces
- **WHEN** a Menu is open and a toast is shown
- **THEN** both have a 1px `line` border, `radius-md` corners and no shadow
