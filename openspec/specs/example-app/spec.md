# example-app Specification

## Purpose

Provides a minimal Vite consumer app that proves psmc-ui installs and works with a few lines of setup and shows the Phase 1 kit in both themes. Later phases extend it.

## Requirements

### Requirement: Setup in under 10 lines
`examples/vite-app` SHALL consume the packages as a regular app would (package imports, not source paths). Its psmc-ui setup (styles import, theme attribute, the `biome.json` `extends` entry) SHALL take fewer than 10 lines in total.

#### Scenario: Setup lines
- **WHEN** the setup lines in the app entry and `biome.json` are counted
- **THEN** there are fewer than 10

### Requirement: Demo content
The app SHALL render a form with TextField, Select, Checkbox, a DatePicker and a primary Button, a Button that opens a Modal, Tabs, and a sortable Table of projects with a StatusBadge per project, using only psmc-ui components.

#### Scenario: Form submits
- **WHEN** the user fills the form and presses the submit Button
- **THEN** the form validates through psmc-ui Form and reports the submitted values, including the chosen date

#### Scenario: Modal opens
- **WHEN** the user presses the Modal trigger
- **THEN** a PSMC Modal opens and closes with Escape

#### Scenario: Table sorts
- **WHEN** the user presses the "Budget" column header of the projects Table
- **THEN** the app sorts the rows by budget and the header shows the sort direction

### Requirement: Theme switch
The app SHALL provide a control, built with psmc-ui, that toggles `data-theme` on `<html>` between light and dark.

#### Scenario: Toggle theme
- **WHEN** the user toggles the theme control
- **THEN** the whole app switches between the light and dark token values

### Requirement: Example passes the Biome config
The example app SHALL pass the psmc-ui Biome config with no rule disabled, and SHALL build as part of `bun run build`.

#### Scenario: Lint clean
- **WHEN** `bun run lint` runs
- **THEN** the example app reports no errors from the PSMC rules
