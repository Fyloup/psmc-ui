# overlays Specification

## Purpose

Provides the PSMC floating surfaces (Modal with Dialog, Popover, Tooltip and Menu), with focus trapping, dismissal and positioning from React Aria and the flat, shadowless PSMC look. Sheet joins this capability in a later phase.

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

### Requirement: Menu
`MenuTrigger`, `Menu`, `MenuItem`, `MenuSection` and `SubmenuTrigger` SHALL wrap their React Aria counterparts with the props unchanged. `MenuTrigger` and `SubmenuTrigger` are re-exported unchanged. `Menu` SHALL render its own PSMC Popover surface (list padding, `popover-min-width`), so consumers place it directly after the trigger. The trigger is a psmc-ui `Button` or `IconButton`.

#### Scenario: Open from an IconButton
- **WHEN** `<MenuTrigger><IconButton label="More actions"><Ellipsis /></IconButton><Menu>…</Menu></MenuTrigger>` is pressed
- **THEN** the menu opens `popover-offset` away from the button and focus moves to the first item

#### Scenario: Escape closes
- **WHEN** the menu is open and the user presses Escape
- **THEN** the menu closes and focus returns to the trigger

### Requirement: Menu items
Menu items SHALL use the shared option styling. `MenuItem` SHALL accept the visual props `icon` (18px, `ink-subtle`, before the text) and `shortcut` (rendered with React Aria `Keyboard` on the right in `mono` 12px `ink-subtle`). An item with a submenu SHALL end with a `ChevronRight` icon. A selected item in a menu with `selectionMode` SHALL show the `brand-strong` check on the right.

#### Scenario: Item with icon and shortcut
- **WHEN** `<MenuItem icon={<Download />} shortcut="⌘D">Download</MenuItem>` is rendered
- **THEN** the item shows the icon, the text and "⌘D" on the right in the mono style

#### Scenario: Submenu
- **WHEN** a `SubmenuTrigger` item has keyboard focus and the user presses the right arrow
- **THEN** the submenu opens beside the item and the item shows its chevron

### Requirement: Menu sections and destructive actions
`MenuSection` SHALL accept a visual `title`, rendered with React Aria `Header` in the `overline` style in `ink-subtle`, and sections SHALL be separated by a 1px `line` rule. A destructive item SHALL use the same colours as other items: psmc-ui provides no red item variant.

#### Scenario: Sectioned menu
- **WHEN** a Menu has the sections "Edit" and "Share"
- **THEN** each shows its uppercase title and a `line` rule separates them
