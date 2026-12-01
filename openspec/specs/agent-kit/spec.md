# agent-kit Specification

## Purpose

Provides the agent-facing kit (a Claude Code skill, a CLAUDE.md/AGENTS.md snippet and a setup README) so that an AI agent working in any new React project installs psmc-ui and imports from it instead of hand-building UI.

## Requirements

### Requirement: Design-system skill
`agent/skills/psmc-design-system/SKILL.md` SHALL be a valid skill whose description triggers on any UI work in a React project (components, forms, dialogs, styling, layout, theming).

#### Scenario: Valid skill file
- **WHEN** the skill file is parsed
- **THEN** it has frontmatter with `name` and `description`, and the description mentions building or styling UI in React

### Requirement: Skill content
The skill SHALL cover: install and setup (`.npmrc`, `bun add`, the `styles.css` import, the theme attribute); the full Phase 1 inventory with import paths and key props; which component to use when, taken from the READMEs' usage rules; icons (Lucide components imported from the PSMC icons package, the reference icon mapping, no name-based icon component); token, theme and no-shadow rules; content tone; and the Biome config.

#### Scenario: Inventory complete
- **WHEN** the skill's inventory is compared with the UI package's exports
- **THEN** every exported Phase 1 component appears with its import path, and no unexported component is listed

#### Scenario: Usage rule present
- **WHEN** an agent reads the skill to choose between Checkbox and Switch
- **THEN** the skill states that Switch is for settings applied immediately and Checkbox for choices confirmed by a submit

### Requirement: Missing-component rule
The skill and the snippet SHALL state that when no psmc-ui component fits, the agent composes one from psmc-ui and React Aria Components, proposes adding it to the library, and never hand-builds behaviour.

#### Scenario: Missing component guidance
- **WHEN** an agent needs a component Phase 1 does not ship, such as a Menu
- **THEN** the skill tells it to compose from psmc-ui and React Aria Components and propose adding it to psmc-ui

### Requirement: Inventory stays in sync
A test SHALL fail when a component exported by the UI package is missing from the skill inventory, or when the inventory lists a component that is not exported.

#### Scenario: New export without docs
- **WHEN** a component is added to the UI package exports but not to the skill
- **THEN** `bun run test` fails and names the component

### Requirement: CLAUDE.md snippet
`agent/CLAUDE.md.snippet` SHALL contain 10 to 15 lines, usable in a user-level or project `CLAUDE.md` or `AGENTS.md`, telling agents to use psmc-ui, load the skill, never import React Aria or other UI kits directly in app code, and follow the missing-component rule.

#### Scenario: Snippet length
- **WHEN** the snippet's lines are counted
- **THEN** it has between 10 and 15 lines

### Requirement: Agent setup README
`agent/README.md` SHALL explain how to install the skill globally in `~/.claude/skills/`, how to add the React Aria MCP server, and how to configure npm auth for GitHub Packages.

#### Scenario: Global install steps
- **WHEN** a developer follows `agent/README.md`
- **THEN** the skill is available in Claude Code in any project and the React Aria MCP server is configured
