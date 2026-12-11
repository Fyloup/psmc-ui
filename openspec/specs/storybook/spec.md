# storybook Specification

## Purpose

Provides the psmc-ui documentation site: every component and state rendered in both themes on the PSMC grid, a Foundations section generated from the tokens, accessibility checks on every story, and a public deployment.

## Requirements

### Requirement: Theme toolbar
Storybook SHALL offer a toolbar control with Light and Dark that sets `data-theme` on the preview's `<html>`. Light SHALL be the default. The control SHALL NOT follow `prefers-color-scheme`.

#### Scenario: Switch to dark
- **WHEN** the reader picks Dark in the toolbar
- **THEN** the preview `<html>` gets `data-theme="dark"` and the story re-themes

### Requirement: Grid background decorator
Every story SHALL render on the `psmc-ui-grid-bg` background by default. A story SHALL be able to opt out through a parameter.

#### Scenario: Default background
- **WHEN** any component story is opened
- **THEN** it renders on the `surface` colour with the cross grid

### Requirement: Accessibility addon on every story
`@storybook/addon-a11y` SHALL run on every story and show axe violations in its panel, as information only (`test: "todo"`). Stories SHALL NOT be an accessibility gate: the gate is the axe check in each component's own tests (quality-gates).

#### Scenario: Violation reported
- **WHEN** a story renders a control without an accessible name
- **THEN** the a11y panel shows the violation, and no build or test fails because of the story

### Requirement: Stories cover every reference state
Each component SHALL have stories covering every variant, size and state shown in its `design/psmc/components/<Name>/preview.html` (for example default, hover, focus, disabled, pending, invalid, selected, indeterminate, open, expanded, drop target, sorted, range). Hover and focus SHALL be produced by real interaction in the story, not by faking state attributes.

#### Scenario: Button states
- **WHEN** the Button stories are listed
- **THEN** stories exist for each variant in default, hover, focus, disabled and pending, and for sizes sm, md and lg

#### Scenario: Hover produced by interaction
- **WHEN** a hover story finishes loading
- **THEN** React Aria has set `data-hovered` on the component because a pointer hover was performed

#### Scenario: Toast stories without timers
- **WHEN** the Toast stories are captured
- **THEN** their toasts are added without a `timeout`, so the screenshot never depends on a timer

#### Scenario: Drop target story
- **WHEN** the DropZone drop-target story finishes loading
- **THEN** React Aria has set `data-drop-target` because a drag over the zone was performed

#### Scenario: Calendar stories with a fixed date
- **WHEN** the Calendar, DatePicker and DateRangePicker stories are captured
- **THEN** they show a fixed month and mark "today" through a fixed date, so the screenshot never depends on the day it runs

### Requirement: Foundations section
Storybook SHALL contain a Foundations section that renders, from `tokens.json` and the icons package at build time, the colour tokens per theme with usage notes, the type scale, every other token family (spacing, radius, size, stroke, opacity), the grid background, and the PSMC reference icons with their Lucide component names.

#### Scenario: Token added appears
- **WHEN** a new colour token is added to `tokens.json` and Storybook is rebuilt
- **THEN** the Foundations colour page shows it without story edits

### Requirement: Static build and Pages deployment
`bun run build-storybook` SHALL produce a static site. CI SHALL deploy it to GitHub Pages on merge to `main`, with the base path derived from the repository name.

#### Scenario: Deployment on main
- **WHEN** a commit is merged to `main`
- **THEN** the workflow builds Storybook and publishes it to the repository's GitHub Pages site
