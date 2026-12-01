# icons Specification

## Purpose

Provides the PSMC icon set: the Lucide icons, re-exported with the PSMC stroke and pinned to one version, imported one component at a time so apps only bundle the icons they use. psmc-ui adds no icon component of its own.

## Requirements

### Requirement: Lucide icons through the icons package
The icons package SHALL re-export, from `lucide-react` pinned to one version, only the canonical Lucide icon component names (about 1,700). It SHALL NOT re-export the `...Icon` and `Lucide...` duplicates, deprecated aliases, `Icon`, `DynamicIcon` or `LucideProvider`, and SHALL NOT define its own icon component, name-based icon component or icon list.

#### Scenario: Import by component
- **WHEN** an app writes `import { Download } from "@<owner>/psmc-icons"` and renders `<Download />`
- **THEN** the Lucide download icon renders

#### Scenario: No name-based component
- **WHEN** consumer code imports `Icon` from the icons package
- **THEN** `tsc` reports that no such export exists

#### Scenario: Aliases not exported
- **WHEN** consumer code imports `XIcon` or `AlertTriangle` from the icons package
- **THEN** `tsc` reports that no such export exists

### Requirement: Only imported icons are bundled
Importing some icons SHALL NOT bundle the others. The icons package SHALL be ESM and marked side-effect free, except for its stylesheet.

#### Scenario: Single icon import
- **WHEN** an app imports only `Check` from the icons package and is built for production
- **THEN** the output bundle contains no other icon's path data

### Requirement: PSMC stroke
Icons rendered on a page that loads the psmc-ui stylesheet SHALL draw with a 1.75 stroke width (in the 24-unit icon grid), round caps and joins, and `currentColor`, matching the brand book, whatever `strokeWidth` prop is passed.

#### Scenario: Stroke applied
- **WHEN** `<Download />` is rendered on a page with `@<owner>/psmc-ui/styles.css`
- **THEN** its computed `stroke-width` is 1.75 and its stroke is the current text colour

### Requirement: Icons are decorative unless labelled
Icons SHALL keep Lucide's accessibility behaviour: hidden from assistive technology by default, and exposed with their accessible name when the consumer passes `aria-label` or a title.

#### Scenario: Decorative icon
- **WHEN** `<Download />` is rendered without a label
- **THEN** the SVG has `aria-hidden="true"`

#### Scenario: Labelled icon
- **WHEN** `<TriangleExclamationPoint aria-label="Error" />` is rendered
- **THEN** the SVG is exposed with the accessible name "Error"

### Requirement: Reference icon mapping
The icons package README and the agent skill SHALL list the Lucide component for each icon of the PSMC reference set, for example `at` → `AtSign`, `more` → `Ellipsis`, `alert` → `TriangleExclamationPoint`, `check-circle` → `CircleCheck`, `settings` → `SlidersHorizontal`, `close` → `X`, `grid` → `LayoutGrid`, `home` → `House`.

#### Scenario: Mapping complete
- **WHEN** the mapping is compared with the icon list of the PSMC design reference
- **THEN** every reference icon has a Lucide component that the icons package exports
