# overlays Specification

## Purpose

Provides the PSMC floating surfaces (Modal with Dialog, Popover and Tooltip), with focus trapping, dismissal and positioning from React Aria and the flat, shadowless PSMC look. Sheet and Toast join this capability in later phases.

## Requirements

### Requirement: Modal surface
`Modal` SHALL wrap React Aria `ModalOverlay`, `Modal` and `Dialog`, used with `DialogTrigger`. It SHALL render a centred `surface-raised` card with `radius-lg` and `space-8` padding on a `scrim` overlay, with no shadow. `size` SHALL accept `sm` (`modal-sm`, 480px, default) and `md` (`modal-md`, 640px).

#### Scenario: Open from trigger
- **WHEN** a Button inside a `DialogTrigger` with a Modal is pressed
- **THEN** a 480px card appears centred on a `scrim` overlay

#### Scenario: Form size
- **WHEN** `<Modal size="md">` opens
- **THEN** the card is 640px wide, capped at the viewport width

### Requirement: Modal focus and dismissal
An open Modal SHALL trap focus, close on Escape, and return focus to its trigger on close. A dismissable Modal SHALL close on an outside click.

#### Scenario: Escape returns focus
- **WHEN** a Modal is open and the user presses Escape
- **THEN** it closes and focus returns to the trigger

#### Scenario: Focus trapped
- **WHEN** the user tabs past the last focusable element in an open Modal
- **THEN** focus wraps to the first focusable element in the Modal

### Requirement: Dialog content
`Dialog` content SHALL provide a title in the `heading` style (`ink`, wired as the dialog's accessible name), a close button (`IconButton` `tertiary` `sm` with the `close` icon) top right, a body in `body` `ink-muted`, and actions aligned right.

#### Scenario: Accessible name from title
- **WHEN** a Dialog with title "Delete project" opens
- **THEN** the dialog's accessible name is "Delete project"

#### Scenario: Close button
- **WHEN** the close button is pressed
- **THEN** the Modal closes and focus returns to the trigger

### Requirement: Alert dialog
With `role="alertdialog"`, the Modal SHALL NOT close on an outside click and SHALL NOT render a close button. Its destructive action SHALL stay a `brand` button with an explicit label.

#### Scenario: Outside click ignored
- **WHEN** an alert dialog is open and the user clicks the scrim
- **THEN** the dialog stays open

### Requirement: Modal entry animation
The Modal SHALL enter with a fade and an 8px upward translation. With `prefers-reduced-motion: reduce`, the translation SHALL be removed.

#### Scenario: Reduced motion entry
- **WHEN** a Modal opens while reduced motion is requested
- **THEN** the card does not move during entry

### Requirement: Popover
`Popover` SHALL wrap React Aria `Popover` and `Dialog`, used with `DialogTrigger`. It SHALL render a `surface-raised` surface with a 1px `line` border, `radius-md`, `space-6` padding, a 6px gap from the trigger and no arrow. Its title SHALL use `body` `ink` and its text `body-sm` `ink-muted`.

#### Scenario: Positioned and flipped
- **WHEN** a Popover opens from a trigger near the bottom edge of the viewport
- **THEN** it opens above the trigger, 6px away

#### Scenario: Dismiss on outside click
- **WHEN** a Popover is open and the user clicks outside it
- **THEN** it closes and focus returns to the trigger

### Requirement: Tooltip
`Tooltip` SHALL wrap React Aria `TooltipTrigger`, `Tooltip` and `OverlayArrow`. It SHALL render `caption` text in `surface` colour on an `ink` background with `radius-sm`, a small arrow and a maximum width of 240px. It opens on hover after the React Aria delay and immediately on keyboard focus.

#### Scenario: Keyboard focus shows tooltip
- **WHEN** a trigger wrapped in a TooltipTrigger receives keyboard focus
- **THEN** the tooltip appears and is linked to the trigger as its description

#### Scenario: Inverted in dark theme
- **WHEN** a tooltip is shown with `data-theme="dark"`
- **THEN** its background is the dark `ink` value and its text the dark `surface` value

### Requirement: IconButton uses the styled tooltip
The tooltip shown by `IconButton` for its `label` SHALL be the PSMC `Tooltip`, not the native `title` attribute.

#### Scenario: No native title
- **WHEN** an IconButton is rendered
- **THEN** it has no `title` attribute, and hovering it shows a PSMC Tooltip with its label
