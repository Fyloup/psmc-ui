# Spec Delta

## MODIFIED Requirements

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
