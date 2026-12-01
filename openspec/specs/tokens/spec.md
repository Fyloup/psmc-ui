# tokens Specification

## Purpose

Turns the PSMC token source (`design/psmc/tokens.json`) into the CSS custom properties, typography classes, font loading, grid background and typed token names that every other package and every consuming app relies on.

## Requirements

### Requirement: Tokens are generated from the design reference only
The tokens package SHALL generate every token output from `design/psmc/tokens.json`. No colour, spacing, radius, font or type value SHALL be typed by hand in a generated output. A change to `tokens.json` followed by a build SHALL be reflected in every output.

#### Scenario: Value change propagates
- **WHEN** the `light` value of `brand` in `tokens.json` is changed and the tokens package is rebuilt
- **THEN** `--psmc-ui-brand` in the generated `tokens.css` has the new value and no other file needs editing

#### Scenario: Unknown token shape fails the build
- **WHEN** `tokens.json` contains a token whose value is neither a string nor a `{ light, dark }` object
- **THEN** the generator exits non-zero and names the offending token

### Requirement: CSS variable naming
Every generated custom property SHALL be named `--psmc-ui-` followed by the token name from `tokens.json` (for example `--psmc-ui-brand`, `--psmc-ui-space-4`, `--psmc-ui-radius-pill`, `--psmc-ui-font-sans`). No unprefixed variable SHALL be emitted.

#### Scenario: Prefix applied to every family
- **WHEN** `tokens.css` is generated
- **THEN** it defines `--psmc-ui-surface`, `--psmc-ui-space-10`, `--psmc-ui-grid-pitch`, `--psmc-ui-radius-lg`, `--psmc-ui-control-md`, `--psmc-ui-underline-offset`, `--psmc-ui-grid-opacity`, `--psmc-ui-font-mono` and defines no property without the `--psmc-ui-` prefix

#### Scenario: Parity with the reference output
- **WHEN** the generated `tokens.css` is compared with `design/psmc/tokens.css` after stripping the `psmc-ui-` prefix
- **THEN** every variable and value in the reference exists with the same value in each theme

### Requirement: Light theme by default, dark only on explicit attribute
`tokens.css` SHALL define the light colour values on `:root` and `[data-theme="light"]`, and the dark values on `[data-theme="dark"]`. Each theme block SHALL set the matching `color-scheme`. No generated file SHALL contain a `prefers-color-scheme` media query.

#### Scenario: No attribute renders light
- **WHEN** a page loads `tokens.css` and `<html>` has no `data-theme` attribute, while the operating system prefers dark
- **THEN** `--psmc-ui-surface` resolves to `#E5E7E4` and the computed `color-scheme` is `light`

#### Scenario: Dark attribute renders dark
- **WHEN** `data-theme="dark"` is set on `<html>`
- **THEN** `--psmc-ui-surface` resolves to `#18191A` and the computed `color-scheme` is `dark`

### Requirement: Non-colour token families
The generator SHALL emit every `{ tokens: [...] }` family of `tokens.json` other than `color` and `type` (today `spacing`, `radius`, `size`, `stroke` and `opacity`) as `--psmc-ui-<name>`, discovering families from the file rather than from a hard-coded list. Token names are unique across these families, so they are emitted as they are.

#### Scenario: Every family emitted
- **WHEN** `tokens.css` is generated
- **THEN** it defines `--psmc-ui-control-md: 44px` (size), `--psmc-ui-focus-ring-width: 2px` (stroke), `--psmc-ui-grid-opacity: 0.6` (opacity) and every other entry of these families

#### Scenario: New family picked up
- **WHEN** a new family `motion-free` with a `tokens` list is added to `tokens.json` and the package is rebuilt
- **THEN** its entries are emitted as `--psmc-ui-<name>` with no generator change

#### Scenario: Later-phase tokens present
- **WHEN** `tokens.css` is generated in Phase 1
- **THEN** it also defines the tokens only later phases use (for example `--psmc-ui-slider-track` and `--psmc-ui-calendar-width`), even though no Phase 1 component uses them yet

### Requirement: Typography classes
The tokens package SHALL emit `typography.css` with one class per text style in `tokens.json`, named `psmc-ui-text-<style-name>`. Each class sets font family, size, line height, weight and, when defined, letter spacing and text transform. Each style's values SHALL also be exposed as `--psmc-ui-text-<style-name>-*` variables.

#### Scenario: Heading class
- **WHEN** an element has class `psmc-ui-text-heading`
- **THEN** it renders in the sans family at 28px on a 36px line height with weight 400

#### Scenario: Label class transforms case
- **WHEN** an element has class `psmc-ui-text-label`
- **THEN** it renders at 13px, weight 500, letter spacing 0.08em, uppercase

### Requirement: Font loading
The tokens package SHALL emit `fonts.css`, which loads Atkinson Hyperlegible Next and Atkinson Hyperlegible Mono from Google Fonts with `display=swap` and every weight used by the type styles.

#### Scenario: Weights cover the type scale
- **WHEN** `fonts.css` is inspected
- **THEN** it requests weights 400 and 500 for both families

### Requirement: Grid background
The tokens package SHALL emit `grid.css` with a `psmc-ui-grid-bg` class that draws, on the `surface` colour, a grid of `grid-mark` crosses at `grid-opacity` (0.6), crosses of `grid-cross` size with 0.8px strokes, at `grid-pitch` intervals, centred on the page, in both themes.

#### Scenario: Grid follows the theme
- **WHEN** an element with `psmc-ui-grid-bg` is rendered in light then in dark theme
- **THEN** the crosses use the light then dark `grid-mark` value and the ground uses the matching `surface`

#### Scenario: Grid centred
- **WHEN** the viewport width changes
- **THEN** a cross stays aligned on the horizontal centre of the element

### Requirement: Typed token names
The tokens package SHALL export TypeScript types and constants listing every token name and its CSS variable name, so that consumers referencing an unknown token get a type error.

#### Scenario: Unknown token is a type error
- **WHEN** consumer code passes `"brand-loud"` where a colour token name is expected
- **THEN** `tsc` reports an error

#### Scenario: Variable helper
- **WHEN** consumer code reads the exported variable name for `brand-strong`
- **THEN** it gets `--psmc-ui-brand-strong`

### Requirement: Automated contrast test
The repository SHALL contain a test that computes WCAG contrast for every foreground/background token pair declared as used by Phase 1 components, in both themes. Text pairs SHALL reach 4.5:1 (3:1 when declared as 24px or larger). Control border, focus ring and icon pairs SHALL reach 3:1. A failing pair SHALL fail the test run.

#### Scenario: Passing pairs
- **WHEN** the contrast test runs on the current tokens
- **THEN** every declared pair meets its threshold in light and dark

#### Scenario: Regression caught
- **WHEN** `ink-subtle` light is changed to a value giving 3.9:1 on `surface`
- **THEN** the contrast test fails and names the pair, the theme and the measured ratio

#### Scenario: Forbidden pair documented as exception
- **WHEN** a pair such as `brand` text on `surface` is only allowed at 24px or larger
- **THEN** it is declared with the large-text flag and checked against 3:1
