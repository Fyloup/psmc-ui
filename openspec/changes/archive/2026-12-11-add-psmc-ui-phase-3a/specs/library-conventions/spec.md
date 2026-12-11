# Spec Delta

## MODIFIED Requirements

### Requirement: Utility re-exports
The UI package SHALL re-export unchanged the React Aria utilities without visuals: `FocusRing`, `FocusScope`, `VisuallyHidden`, `I18nProvider`, `Virtualizer`, `Group`, and the collection helpers `useDragAndDrop`, `useListData`, `useTreeData` and `useAsyncList`. `PortalProvider` is not re-exported, because overlays already portal to `document.body`.

#### Scenario: Utility available from psmc-ui
- **WHEN** an app imports `VisuallyHidden` from psmc-ui
- **THEN** it is the React Aria `VisuallyHidden` component

#### Scenario: Collection helper available from psmc-ui
- **WHEN** an app imports `useListData` from psmc-ui
- **THEN** it is React Aria's `useListData`, so the app never imports React Aria directly

### Requirement: Reduced motion respected
Every animation and transition in psmc-ui SHALL be removed or slowed to a non-moving equivalent when `prefers-reduced-motion: reduce` is active, as each component README specifies.

#### Scenario: Reduced motion
- **WHEN** the user agent reports `prefers-reduced-motion: reduce`
- **THEN** modal entry translation, switch thumb movement and chevron rotation do not animate, and the loading spinner runs at the slowed speed

#### Scenario: Phase 2 motion
- **WHEN** the user agent reports `prefers-reduced-motion: reduce`
- **THEN** the Disclosure icon turns without a transition, and the indeterminate ProgressBar segment moves at the slowed speed

#### Scenario: Phase 3a motion
- **WHEN** the user agent reports `prefers-reduced-motion: reduce`
- **THEN** the Tree chevron turns without a transition

### Requirement: Floating-surface shared styling
Popovers, select lists, ComboBox lists, menus, toasts, date picker calendars and other floating surfaces SHALL use `surface-raised`, a 1px `line` border instead of a shadow and `radius-md`. Modals SHALL use `radius-lg` on a `scrim` overlay with a `heading` title.

#### Scenario: Popover surface
- **WHEN** a Popover or Select list is open
- **THEN** it has a 1px `line` border, `radius-md` corners and no shadow

#### Scenario: Menu and toast surfaces
- **WHEN** a Menu is open and a toast is shown
- **THEN** both have a 1px `line` border, `radius-md` corners and no shadow

#### Scenario: Date picker surface
- **WHEN** a DatePicker or DateRangePicker popover is open
- **THEN** it has a 1px `line` border, `radius-md` corners and no shadow
