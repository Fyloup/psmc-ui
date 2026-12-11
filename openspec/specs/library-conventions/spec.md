# library-conventions Specification

## Purpose

Defines the rules every psmc-ui component follows: React Aria provides all behaviour, PSMC only adds styling and a thin API, and every component shares the same theming, focus, motion, packaging and styling constraints.

## Requirements

### Requirement: Behaviour comes from React Aria Components
Each interactive psmc-ui component SHALL be built on the React Aria Components named in its reference README. A component SHALL NOT implement its own focus management, keyboard handling, overlay dismissal, focus trapping, positioning or ARIA state wiring.

#### Scenario: Static content components
- **WHEN** a component is purely static content with no React Aria equivalent (`Card`, `TechTag`, `SectionLabel`, `Fieldset`)
- **THEN** it is a plain styled element that follows every other convention in this spec, and any interactive part inside it is a React Aria-based psmc-ui component

#### Scenario: Keyboard behaviour inherited
- **WHEN** a psmc-ui component is operated with the keyboard
- **THEN** it behaves exactly as the underlying React Aria component does, with no extra key handlers added by psmc-ui

### Requirement: React Aria props pass through
Each component SHALL accept the full props of the React Aria component it wraps, except props whose values the PSMC design fixes, and forward them unchanged. Its TypeScript props type SHALL extend the React Aria props type.

#### Scenario: Unstyled prop forwarded
- **WHEN** a consumer passes `onHoverStart` or `aria-describedby` to a psmc-ui component
- **THEN** the underlying React Aria component receives it and behaves accordingly

### Requirement: No renamed or added behaviour props
psmc-ui SHALL NOT rename, alias or reinterpret React Aria props (no `onClick` for `onPress`, `disabled` for `isDisabled`, `loading` for `isPending`). Props added by psmc-ui SHALL be visual only (variant, size, icons, labels shown in the UI) and SHALL NOT change what the component does.

#### Scenario: Same props as React Aria
- **WHEN** a developer who knows React Aria Components uses a psmc-ui component
- **THEN** every behaviour prop has the React Aria name and meaning, and only visual props are new

### Requirement: Refs are forwarded
Each component SHALL forward a ref to the DOM element the underlying React Aria component exposes, under React 19.

#### Scenario: Ref reaches the DOM
- **WHEN** a consumer attaches a ref to `<Button>` and the component mounts
- **THEN** `ref.current` is the rendered `HTMLButtonElement`

### Requirement: className is merged
Each component SHALL apply its own `psmc-ui-` classes and append the consumer's `className`. A function `className` (React Aria render prop) SHALL receive the render props and its result SHALL be appended in the same way. A consumer class SHALL never remove PSMC classes.

#### Scenario: String className
- **WHEN** `<Button className="hero-cta">` is rendered
- **THEN** the element has both the PSMC button classes and `hero-cta`

#### Scenario: Function className
- **WHEN** `className={({ isPressed }) => isPressed ? "pressed" : ""}` is passed and the button is pressed
- **THEN** the element has the PSMC classes and `pressed`

### Requirement: Class and variable naming
Every CSS class shipped by psmc-ui SHALL start with `psmc-ui-`, with one documented exception: the Lucide class `lucide` that `icons.css` styles on icon SVGs. Component CSS SHALL reference design values only through `--psmc-ui-` custom properties.

#### Scenario: No foreign class names
- **WHEN** the built `styles.css` is scanned for class selectors
- **THEN** every class selector starts with `psmc-ui-`, except `lucide` in `icons.css`

### Requirement: States are styled through React Aria attributes
Component CSS SHALL style interactive states through the data attributes React Aria sets (`data-hovered`, `data-focus-visible`, `data-focus-within`, `data-selected`, `data-disabled`, `data-invalid`, `data-open`, `data-indeterminate`, `data-pressed`, `data-placeholder`, and so on), not through state classes toggled by psmc-ui.

#### Scenario: Hover styled by attribute
- **WHEN** a pointer hovers a component and React Aria sets `data-hovered`
- **THEN** the component shows the hover styling from its README without psmc-ui adding a class

### Requirement: Uniform focus ring
Every focusable component SHALL show, on keyboard focus only, a solid 2px `brand-strong` ring offset by 2px. List and table rows SHALL use the same ring inset by -2px. Pointer focus SHALL NOT show the ring.

#### Scenario: Keyboard focus
- **WHEN** a component receives focus through the Tab key
- **THEN** a 2px `brand-strong` outline with a 2px offset is visible

#### Scenario: Mouse focus
- **WHEN** the same component is clicked with a mouse
- **THEN** no focus ring is shown

### Requirement: No shadows
No psmc-ui stylesheet SHALL contain a `box-shadow` declaration or a `drop-shadow` filter. Elevation SHALL be expressed with surfaces and 1px borders.

#### Scenario: Stylesheets free of shadows
- **WHEN** the built CSS of every package is scanned
- **THEN** no `box-shadow` or `drop-shadow` occurs

### Requirement: No design literals outside tokens
Outside the tokens package, CSS and TSX SHALL contain no colour literal and no size or radius literal that stands for a design value. Lengths and opacities come from tokens (derived values use `calc()` on a token). Allowed literals: `0`, percentages, `currentColor`, `transparent`, SVG stroke widths, animation durations, and user-chosen colours inside colour components.

#### Scenario: Literal rejected
- **WHEN** a component stylesheet contains `color: #333333`, `border-radius: 8px`, `border-width: 1px` or `opacity: 0.6`
- **THEN** `bun run lint` fails and names the file and line

#### Scenario: Third-party class styled once
- **WHEN** the repository stylesheets are linted
- **THEN** `svg.lucide` in `icons.css` is the only selector that styles a class without the `psmc-ui-` prefix, and the lint config allows it through one documented exception

### Requirement: Theme follows the html attribute
Components SHALL take every colour from tokens, so that switching `data-theme` on `<html>` re-themes them with no prop or re-render. Components SHALL NOT read `prefers-color-scheme`.

#### Scenario: Live theme switch
- **WHEN** `data-theme="dark"` is set on `<html>` while components are mounted
- **THEN** their colours switch to the dark token values without remounting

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

### Requirement: Package entry points
The UI package SHALL be ESM-only with TypeScript declarations, mark itself side-effect free except for CSS, and expose a root entry plus one entry per component (for example `@<owner>/psmc-ui/button`). Importing one component entry SHALL NOT pull in other components.

#### Scenario: Per-component import
- **WHEN** an app imports only `Button` from its component entry and builds for production
- **THEN** the bundle contains no code of `Select`, `Modal` or other components

#### Scenario: Root import tree-shakes
- **WHEN** an app imports `{ Button }` from the root entry
- **THEN** the production bundle contains no code of unused components

### Requirement: Single stylesheet entry
The UI package SHALL ship a `styles.css` that imports the tokens, typography, fonts, grid background and every component stylesheet, so that one import styles the whole library.

#### Scenario: One import
- **WHEN** an app imports `@<owner>/psmc-ui/styles.css` once
- **THEN** every psmc-ui component it renders is fully styled

### Requirement: React version compatibility
The UI package SHALL declare React and React DOM 19 as its only peer dependencies (`^19`) and SHALL compile under TypeScript strict mode. Its tests SHALL pass under React 19.

#### Scenario: React 19 consumer
- **WHEN** the test suite runs against React 19
- **THEN** every test passes

### Requirement: Utility re-exports
The UI package SHALL re-export unchanged the React Aria utilities without visuals: `FocusRing`, `FocusScope`, `VisuallyHidden`, `I18nProvider`, `Virtualizer`, `Group`, and the collection helpers `useDragAndDrop`, `useListData`, `useTreeData` and `useAsyncList`. `PortalProvider` is not re-exported, because overlays already portal to `document.body`.

#### Scenario: Utility available from psmc-ui
- **WHEN** an app imports `VisuallyHidden` from psmc-ui
- **THEN** it is the React Aria `VisuallyHidden` component

#### Scenario: Collection helper available from psmc-ui
- **WHEN** an app imports `useListData` from psmc-ui
- **THEN** it is React Aria's `useListData`, so the app never imports React Aria directly

### Requirement: Field-family shared styling
All form controls SHALL share the reference field styling: 44px height, `surface-raised` background, 1px `line-strong` border, `radius-sm`, uppercase `label` above, `caption` description and error below. Hover sets the border to `ink-subtle` and invalid sets it to `danger`. Optional fields show "(optional)" and no asterisk.

#### Scenario: Shared hover
- **WHEN** a TextField or a Select trigger is hovered
- **THEN** its border becomes `ink-subtle`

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
