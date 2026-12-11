# Spec Delta

## RENAMED Requirements

- FROM: `### Requirement: Phase 1 demo content`
- TO: `### Requirement: Demo content`

## MODIFIED Requirements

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
