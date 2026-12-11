# consumer-lint Specification

## Purpose

Ships a Biome shareable config that consuming apps extend, so that direct use of React Aria or other UI kits, hand-built native controls, colour literals and shadows are caught automatically, steering both humans and agents to psmc-ui.

## Requirements

### Requirement: Biome shareable config package
The `@<owner>/psmc-biome-config` package SHALL export a Biome shareable config that a consuming app enables with one `extends` entry in its `biome.json`. The config SHALL cover JS, TS, JSX, TSX and CSS files and SHALL turn the Biome formatter on.

#### Scenario: Minimal setup
- **WHEN** an app's `biome.json` lists `"@<owner>/psmc-biome-config"` in `extends`
- **THEN** all PSMC rules are active for the app's JS, TS, JSX, TSX and CSS files, and the formatter is on

### Requirement: Forbidden imports
The config SHALL report an error when app code imports `react-aria-components`, `react-aria`, `react-stately`, a third-party UI kit (MUI, Chakra UI, Radix UI, shadcn/ui, Headless UI), `lucide-react` or another icon library (Material Symbols, Heroicons, Tabler, Phosphor, react-icons). The message SHALL point to psmc-ui or the PSMC icons package. It SHALL use Biome's built-in `noRestrictedImports`.

#### Scenario: Direct React Aria import
- **WHEN** app code contains `import { Button } from "react-aria-components"`
- **THEN** Biome reports an error telling the author to import from psmc-ui

#### Scenario: Direct icon import
- **WHEN** app code imports from `lucide-react` or `@tabler/icons-react`
- **THEN** Biome reports an error telling the author to import the icon from the PSMC icons package

#### Scenario: Third-party kit import
- **WHEN** app code imports from `@mui/material` or `@radix-ui/react-dialog`
- **THEN** Biome reports an error naming the psmc-ui alternative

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

### Requirement: Colour literals and shadows rejected in CSS
The config SHALL report CSS hex colours (Biome's built-in `noHexColors`), the colour functions `rgb()`, `hsl()`, `hwb()`, `lab()`, `lch()`, `oklab()`, `oklch()` and `color()`, named colours other than `transparent` and `currentColor`, and any `box-shadow` or `drop-shadow` declaration. Messages SHALL point to `--psmc-ui-` colour tokens and to 1px borders for elevation.

#### Scenario: Hex colour rejected
- **WHEN** an app stylesheet contains `color: #2462f2`
- **THEN** Biome reports an error suggesting a `--psmc-ui-` colour token

#### Scenario: Colour function rejected
- **WHEN** an app stylesheet contains `color: rgb(36 98 242)`
- **THEN** Biome reports an error suggesting a `--psmc-ui-` colour token

#### Scenario: Shadow rejected
- **WHEN** an app stylesheet contains `box-shadow: 0 1px 2px var(--psmc-ui-line)`
- **THEN** Biome reports an error

### Requirement: GritQL plugins for rules Biome lacks
The shareable config SHALL load GritQL plugins, through its `plugins` field, for the rules Biome does not provide: raw `<input type="checkbox|radio|range|date|search|number|file">`, `role="dialog"`, colour functions and named colours, `box-shadow` and `drop-shadow`. Repository-only rules (length literals, numeric opacity, class prefix, `.is-*` classes) SHALL NOT ship in it.

#### Scenario: Plugin rule active without extra setup
- **WHEN** an app that extends the config contains `<input type="date" />`
- **THEN** Biome reports an error from the GritQL plugin, and the app needs no configuration beyond the `extends` entry

#### Scenario: Repository-only rule not shipped
- **WHEN** an app that extends the config writes `padding: 8px` in a stylesheet
- **THEN** Biome reports nothing for that declaration

### Requirement: Configs are tested through the Biome CLI
The `biome-config` package SHALL include tests that run each rule against valid and invalid fixtures through the Biome CLI.

#### Scenario: Fixture coverage
- **WHEN** `bun run test` runs
- **THEN** every forbidden import, every flagged element and input, every hex, colour-function and named colour rule, and `box-shadow` have a passing invalid-fixture test and a passing valid-fixture test, each run through the Biome CLI
