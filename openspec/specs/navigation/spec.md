# navigation Specification

## Purpose

Provides the PSMC navigation components: Tabs, Breadcrumbs, and Disclosure with DisclosureGroup. NavigationTree joins this capability in a later phase.

## Requirements

### Requirement: Tabs appearance
`Tabs`, `TabList`, `Tab` and `TabPanel` SHALL wrap their React Aria counterparts. Tab labels SHALL use the uppercase `label` style, spaced by `space-6`, on a 1px `line` rule. The active tab is `ink` with a 2px `brand-strong` underline. Inactive tabs are `ink-subtle` and turn `ink` on hover. Disabled tabs are `line-strong`.

#### Scenario: Active tab
- **WHEN** Tabs render with "Overview" selected
- **THEN** "OVERVIEW" is `ink` with a 2px `brand-strong` underline and the other tabs are `ink-subtle`

#### Scenario: Disabled tab
- **WHEN** a Tab has `isDisabled`
- **THEN** it renders in `line-strong` and cannot be selected

### Requirement: Tabs keyboard navigation
Tabs SHALL be navigable with the arrow keys as React Aria provides, and the focused tab SHALL show the focus ring.

#### Scenario: Arrow navigation
- **WHEN** the first tab has focus and the user presses the right arrow
- **THEN** focus and selection move to the next enabled tab, which shows the focus ring

### Requirement: Tab panel spacing
The TabPanel SHALL start `space-6` below the tab rule and render body text in `body-sm` `ink-muted`.

#### Scenario: Panel content
- **WHEN** a tab is selected
- **THEN** its panel is shown `space-6` below the rule and linked to the tab

### Requirement: Breadcrumbs
`Breadcrumbs` and `Breadcrumb` SHALL wrap their React Aria counterparts with the props unchanged, as a wrapping row of `body-sm` items spaced by `space-2`. Each item holds a psmc-ui `Link`, which inside Breadcrumbs SHALL render `ink-muted` with no underline, and `ink` with an underline offset by `underline-offset-lg` on hover. Every item but the last SHALL be followed by a "/" in `ink-subtle`, hidden from assistive technology.

#### Scenario: Current page
- **WHEN** Breadcrumbs render "Home / Projects / psmc-ui"
- **THEN** the last item has `aria-current="page"` from React Aria, renders in `ink`, and is not followed by a separator

#### Scenario: Separators hidden
- **WHEN** the accessible tree of the Breadcrumbs is inspected
- **THEN** the "/" separators are not part of it

### Requirement: Disclosure
`Disclosure` SHALL wrap React Aria `Disclosure`, `Heading`, `Button` and `DisclosurePanel`, with the Disclosure props unchanged. Its visual `title` SHALL render as the trigger in the `description` type style in `ink`, ending with a 20px `brand-strong` `Plus` icon that turns 45° into a cross while expanded. Its children SHALL render in the panel in `body-sm` `ink-muted` with `space-6` below, at most `modal-md` wide. The heading level SHALL default to 3.

#### Scenario: Expand
- **WHEN** a collapsed Disclosure's title is pressed
- **THEN** the panel is shown, the trigger has `aria-expanded="true"` and the icon is turned 45°

#### Scenario: Focus ring on the title
- **WHEN** the title receives keyboard focus
- **THEN** the focus ring surrounds the title, rounded by `focus-ring-radius`

### Requirement: DisclosureGroup
`DisclosureGroup` SHALL wrap React Aria `DisclosureGroup` with its props unchanged, drawing a 1px `line` rule above each Disclosure and below the group. Only one Disclosure SHALL stay expanded unless the consumer sets React Aria's `allowsMultipleExpanded`.

#### Scenario: Accordion
- **WHEN** a DisclosureGroup has the first item expanded and the user expands the second
- **THEN** the first collapses and the second expands
