# design-source Specification

## Purpose

Makes the owner's "PSMC" Claude Design system the single source of truth for the design reference, and keeps `design/psmc/` in the repository as a read-only, verifiable mirror of it that the build, tests and agents read.

## Requirements

### Requirement: Claude Design system is the source of truth
The PSMC design system in Claude Design SHALL be the only place where tokens, the brand book, component READMEs, previews, reference CSS, icons and logos are edited. `design/psmc/` SHALL be a mirror of it, and SHALL NOT be edited by hand. The original zip SHALL NOT be a source.

#### Scenario: Design change flows from Claude Design
- **WHEN** the owner changes a token in the PSMC Claude Design system
- **THEN** the change reaches the repository only through a sync of `design/psmc/`, never through a manual edit

### Requirement: Mirror manifest
`design/psmc/SOURCE.json` SHALL record the Claude Design system URL, the artifact version that was synced, the sync date, and the SHA-256 of every mirrored file, including the logo and icon assets.

#### Scenario: Manifest after a sync
- **WHEN** a sync completes
- **THEN** `SOURCE.json` names the synced artifact version and lists a hash for every file under `design/psmc/` except itself

### Requirement: Hand edits are detected
`bun run test` SHALL fail when a file under `design/psmc/` differs from its hash in `SOURCE.json`, or when a file is present without being listed, or listed without being present.

#### Scenario: Manual edit rejected
- **WHEN** a contributor edits `design/psmc/tokens.json` directly
- **THEN** `bun run test` fails, names the file, and says to change the Claude Design system and re-sync

### Requirement: Documented sync procedure
The repository SHALL provide a project skill for Claude Code that syncs the mirror from the Claude Design system. The skill reads the artifact's `project/` files and its asset store (logos, icons), writes them under `design/psmc/` at their reference paths, rewrites `SOURCE.json`, rebuilds the generated packages and runs the tests. The repository README SHALL describe this flow.

#### Scenario: Sync updates mirror and outputs
- **WHEN** the owner asks Claude Code to sync the PSMC design in this repository
- **THEN** the skill updates `design/psmc/` and `SOURCE.json` from the current artifact version, regenerates the tokens and icons outputs, and reports which files changed and whether the tests pass

#### Scenario: Removed upstream file
- **WHEN** a file was deleted from the Claude Design system since the last sync
- **THEN** the sync removes it from `design/psmc/` and from `SOURCE.json`
