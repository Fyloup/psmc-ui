# navigation Specification

## Purpose

Provides the PSMC navigation components, starting with Tabs in Phase 1. Breadcrumbs, Disclosure and NavigationTree join this capability in later phases.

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
