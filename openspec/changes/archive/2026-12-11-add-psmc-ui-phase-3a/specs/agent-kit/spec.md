# Spec Delta

## MODIFIED Requirements

### Requirement: Skill content
The skill SHALL cover: install and setup (`.npmrc`, `bun add`, the `styles.css` import, the theme attribute); the inventory of every shipped component with import paths and key props; which component to use when, taken from the READMEs' usage rules; the README rules psmc-ui leaves to the consumer; icons (Lucide components from the PSMC icons package, the reference icon mapping, no name-based icon component); token, theme and no-shadow rules; content tone; date values; and the Biome config.

#### Scenario: Inventory complete
- **WHEN** the skill's inventory is compared with the UI package's exports
- **THEN** every exported component appears with its import path, and no unexported component is listed

#### Scenario: Usage rule present
- **WHEN** an agent reads the skill to choose between Checkbox and Switch
- **THEN** the skill states that Switch is for settings applied immediately and Checkbox for choices confirmed by a submit

#### Scenario: Badge and tag rule present
- **WHEN** an agent reads the skill to show a project's status
- **THEN** the skill states that StatusBadge is for a non-interactive status, TagGroup for filters and TechTag for technical labels

#### Scenario: Consumer-side rules stated
- **WHEN** an agent reads the skill to show a toast or a ComboBox
- **THEN** the skill tells it to pass a 5000 ms `timeout` for info and success toasts and none for errors or toasts with an action, to set `maxVisibleToasts` to 3, and to wrap the matching text of a ComboBox option in `<mark>`

#### Scenario: Shipped and unshipped components
- **WHEN** an agent reads the skill's list of components the design describes but the package does not ship
- **THEN** it lists only the Phase 3b components (Autocomplete, Sheet, NavigationTree, TokenField and the colour pickers), and no Phase 3a component

#### Scenario: Date values and sorting stated
- **WHEN** an agent reads the skill to build a DatePicker or a sortable Table
- **THEN** the skill tells it to add `@internationalized/date` and pass its values (for example `parseDate`), and to sort the rows itself on `onSortChange`

### Requirement: Missing-component rule
The skill and the snippet SHALL state that when no psmc-ui component fits, the agent composes one from psmc-ui and React Aria Components, proposes adding it to the library, and never hand-builds behaviour.

#### Scenario: Missing component guidance
- **WHEN** an agent needs a component the package does not ship, such as a ColorPicker
- **THEN** the skill tells it to compose from psmc-ui and React Aria Components and propose adding it to psmc-ui
