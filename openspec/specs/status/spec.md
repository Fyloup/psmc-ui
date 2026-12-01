# status Specification

## Purpose

Provides the PSMC status components, starting with Separator in Phase 1. ProgressBar and Meter join this capability in Phase 2.

## Requirements

### Requirement: Separator
`Separator` SHALL wrap React Aria `Separator` and render a 1px `line` rule, horizontal by default and vertical when `orientation="vertical"`, with the `separator` role and the matching `aria-orientation`. A vertical separator stretches to its container's height, except inside a toolbar or a row of inline actions, where it is `separator-vertical` (24px) high.

#### Scenario: Horizontal separator
- **WHEN** `<Separator />` is rendered
- **THEN** a full-width 1px `line` rule with role `separator` is rendered

#### Scenario: Vertical separator
- **WHEN** `<Separator orientation="vertical" />` is rendered inside a row
- **THEN** a 1px-wide `line` rule stretches to the row height and has `aria-orientation="vertical"`

#### Scenario: Vertical separator between inline actions
- **WHEN** `<Separator orientation="vertical" />` sits between two buttons in a toolbar
- **THEN** it is `separator-vertical` (24px) high
