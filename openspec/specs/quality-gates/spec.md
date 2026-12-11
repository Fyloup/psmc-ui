# quality-gates Specification

## Purpose

Defines the automated checks that make each phase releasable: the root scripts, the per-component test contract, Playwright visual regression against the reference renderings, and the CI that enforces them.

## Requirements

### Requirement: Root scripts
The root `package.json` SHALL define `build`, `typecheck`, `test`, `lint`, `build-storybook` and `test:visual` scripts, all run with `bun run`, each covering every workspace. `bun run test` SHALL run Vitest with a jsdom environment.

#### Scenario: Clean checkout
- **WHEN** a contributor runs `bun install` then `bun run build`, `bun run typecheck`, `bun run test` and `bun run lint` on a clean checkout
- **THEN** every command exits 0

#### Scenario: Not bun test
- **WHEN** `bun run test` runs
- **THEN** tests run under Vitest with a DOM available, not under the Bun test runner

### Requirement: Per-component test contract
Each component SHALL have tests covering: rendering, keyboard interaction, disabled and (where it applies) invalid states, rendering under both themes, and an axe check with no violations. Re-exports of React Aria components and helpers without visuals (such as `MenuTrigger`, `SubmenuTrigger`, `FileTrigger`, `UNSTABLE_ToastQueue`, `TableLoadMoreItem` and `useDragAndDrop`) are covered by the tests of the component they serve.

#### Scenario: Missing coverage detected
- **WHEN** a component folder has no test exercising keyboard interaction or no axe assertion
- **THEN** a repository check run by `bun run test` fails and names the component

#### Scenario: Axe check
- **WHEN** a component's axe test runs on its default and invalid renders
- **THEN** axe reports no violations

#### Scenario: Open overlays checked
- **WHEN** the axe test of Menu, ComboBox, Toast, DatePicker or DateRangePicker runs
- **THEN** it runs with the menu, list, toast or calendar open, and axe reports no violations

### Requirement: Static checks for forbidden patterns
`bun run lint` SHALL fail when any package outside tokens contains a `box-shadow`, a colour literal, a design size or radius literal, or a direct state class used instead of a React Aria data attribute.

#### Scenario: Shadow introduced
- **WHEN** a contributor adds `box-shadow` to a component stylesheet
- **THEN** `bun run lint` fails

### Requirement: Visual regression over every story
Playwright SHALL screenshot every Storybook story in light and dark theme with `toHaveScreenshot`, after the story's interactions complete. Baselines SHALL be committed. A pixel difference above the configured threshold SHALL fail the run.

#### Scenario: Unintended visual change
- **WHEN** a contributor changes a component's padding and runs `bun run test:visual`
- **THEN** the affected stories fail in both themes with a diff image

#### Scenario: New story without baseline
- **WHEN** a story is added and no baseline exists
- **THEN** the visual run fails in CI until a baseline is generated and committed

### Requirement: Stable rendering environment
Visual tests SHALL run in the official Playwright Docker image pinned to the installed `@playwright/test` version, locally through a script and in CI. Baselines SHALL only be generated in that image.

#### Scenario: Local run uses the container
- **WHEN** a contributor runs the baseline update script
- **THEN** the screenshots are produced inside the pinned Playwright container

### Requirement: Reference parity review
For each component with a `preview.html`, a story SHALL reproduce the layout of its preview. Its light and dark screenshots SHALL be compared with screenshots of the reference preview (rendered with `components/bundle.css` and `tokens.css`) before the baseline is accepted, and the comparison SHALL be recorded.

#### Scenario: Parity checked before accepting a baseline
- **WHEN** a new component baseline is proposed
- **THEN** a side-by-side or diff of the story and the reference preview is produced for both themes and attached to the change

#### Scenario: Phase 2 references captured
- **WHEN** the reference capture script runs
- **THEN** it captures every Phase 1 and Phase 2 preview in both themes, and each component folder has an entry in `tests/reference/PARITY.md`

#### Scenario: Phase 3a references captured
- **WHEN** the reference capture script runs after Phase 3a
- **THEN** it also captures the Table, GridList, Tree, DateField, DatePicker, Calendar and StatusBadge previews in both themes, and each new component folder has a `PARITY.md` entry

### Requirement: Continuous integration on pull requests
A GitHub Actions workflow using `oven-sh/setup-bun` SHALL run install (frozen lockfile), lint, typecheck, test, build, Storybook build and the visual tests on every pull request. Any failing step SHALL fail the workflow.

#### Scenario: Pull request checks
- **WHEN** a pull request is opened
- **THEN** the workflow runs every check and reports a failing status if one fails
