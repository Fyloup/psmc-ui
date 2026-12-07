# Spec Delta

## MODIFIED Requirements

### Requirement: Raw native controls flagged
The config SHALL report raw `<button>`, `<dialog>`, `<select>`, `<progress>`, `<meter>`, `<details>`, `<input type="checkbox">`, `<input type="radio">`, `<input type="range">`, `<input type="date">`, `<input type="search">`, `<input type="number">`, `<input type="file">` and any element with `role="dialog"` in JSX. Each message SHALL name the PSMC component to use instead. Other inputs, such as `<input type="hidden">`, SHALL stay allowed.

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

### Requirement: GritQL plugins for rules Biome lacks
The shareable config SHALL load GritQL plugins, through its `plugins` field, for the rules Biome does not provide: raw `<input type="checkbox|radio|range|date|search|number|file">`, `role="dialog"`, colour functions and named colours, `box-shadow` and `drop-shadow`. Repository-only rules (length literals, numeric opacity, class prefix, `.is-*` classes) SHALL NOT ship in it.

#### Scenario: Plugin rule active without extra setup
- **WHEN** an app that extends the config contains `<input type="date" />`
- **THEN** Biome reports an error from the GritQL plugin, and the app needs no configuration beyond the `extends` entry

#### Scenario: Repository-only rule not shipped
- **WHEN** an app that extends the config writes `padding: 8px` in a stylesheet
- **THEN** Biome reports nothing for that declaration
