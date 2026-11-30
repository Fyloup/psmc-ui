# psmc-ui

A React component library for the PSMC design system, built on React Aria Components.
Phase 1 is in progress (see `openspec/changes/add-psmc-ui-phase-1`).

## Design source

The PSMC design system is maintained in Claude Design (artifact
`https://claude.ai/artifact/2YAkmuQkhdMtxemUEBUg28`). Nothing in this repository edits it.

The flow is:

1. The owner changes tokens, component READMEs, previews or icons in Claude Design.
2. A Claude Code session runs the `sync-psmc-design` project skill
   (`.claude/skills/sync-psmc-design/SKILL.md`). It copies the `project/` files and the icon
   and logo assets into `design/psmc/` and rewrites `design/psmc/SOURCE.json` with the
   artifact version and a SHA-256 per file.
3. `bun run build` regenerates the token and icon outputs from `design/psmc/`, and
   `bun run test` checks that the mirror matches its manifest.

`design/psmc/` is read-only. A hand edit makes `bun run test` fail and names the file.
