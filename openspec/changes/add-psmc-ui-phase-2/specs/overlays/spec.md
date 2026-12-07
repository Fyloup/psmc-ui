# Spec Delta

## ADDED Requirements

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
