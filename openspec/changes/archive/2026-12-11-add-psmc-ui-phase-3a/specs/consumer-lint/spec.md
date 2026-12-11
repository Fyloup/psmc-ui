# Spec Delta

## MODIFIED Requirements

### Requirement: Raw native controls flagged
The config SHALL report, in JSX, raw `<button>`, `<dialog>`, `<select>`, `<progress>`, `<meter>`, `<details>` and `<table>`, any `<input>` of type checkbox, radio, range, date, time, datetime-local, month, week, search, number or file, and any element with `role="dialog"`. Each message SHALL name the PSMC component to use instead. Other inputs, such as `type="hidden"`, SHALL stay allowed.

#### Scenario: Raw button
- **WHEN** app JSX contains `<button onClick={save}>Save</button>`
- **THEN** Biome reports that `Button` from psmc-ui should be used

#### Scenario: Raw checkbox
- **WHEN** app JSX contains `<input type="checkbox" />`
- **THEN** Biome reports that `Checkbox` from psmc-ui should be used

#### Scenario: Plain hidden input allowed
- **WHEN** app JSX contains `<input type="hidden" />`
- **THEN** Biome reports nothing for it

#### Scenario: Phase 2 replacements named
- **WHEN** app JSX contains `<input type="search" />`, `<input type="number" />`, `<input type="file" />`, `<progress />`, `<meter />` or `<details>`
- **THEN** Biome reports, respectively, `SearchField`, `NumberField`, `FileTrigger` or `DropZone`, `ProgressBar`, `Meter` and `Disclosure` from psmc-ui

#### Scenario: Phase 3a replacements named
- **WHEN** app JSX contains `<table>`, `<input type="time" />`, `<input type="datetime-local" />`, `<input type="month" />` or `<input type="week" />`
- **THEN** Biome reports `Table` for the table, `TimeField` for the time input, and `DateField` or `DatePicker` for the other inputs
