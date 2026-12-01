# distribution Specification

## Purpose

Defines how the psmc-ui packages are laid out, versioned and published to public GitHub Packages, and how consuming projects authenticate to install them, with every owner-specific value kept as the `<owner>` placeholder until the owner sets up GitHub.

## Requirements

### Requirement: Bun workspaces monorepo
The repository SHALL be a Bun workspaces monorepo with `packages/tokens`, `packages/ui`, `packages/icons`, `packages/biome-config`, `apps/storybook` and `examples/vite-app`, a committed `bun.lock`, and `design/psmc/` committed as the mirror of the PSMC Claude Design system. Bun SHALL be the only package manager and script runner.

#### Scenario: Install
- **WHEN** a contributor runs `bun install --frozen-lockfile` on a clean checkout
- **THEN** every workspace is installed and linked with no lockfile change

### Requirement: Scoped package names
The publishable packages SHALL be named `@<owner>/psmc-tokens`, `@<owner>/psmc-ui`, `@<owner>/psmc-icons` and `@<owner>/psmc-biome-config`, with `publishConfig.registry` set to `https://npm.pkg.github.com`. `apps/storybook` and `examples/vite-app` SHALL be private.

#### Scenario: Placeholder in one place to replace
- **WHEN** the owner replaces `<owner>` with their GitHub login across the repository as the README instructs
- **THEN** package names, registry config, imports in the example app and workflow settings are all correct with no other edits

### Requirement: Changesets versioning
Versioning SHALL use Changesets run through `bunx changeset`. Internal dependencies between the packages SHALL be bumped together.

#### Scenario: Changeset bump
- **WHEN** a changeset bumps `@<owner>/psmc-tokens` and `bunx changeset version` runs
- **THEN** `@<owner>/psmc-ui`, which depends on it, gets its dependency range and a patch bump updated

### Requirement: Publish on merge to main
A GitHub Actions workflow SHALL, on merge to `main`, open or update a Changesets release pull request, and when it is merged, publish the changed packages to GitHub Packages with public visibility using the workflow `GITHUB_TOKEN`.

#### Scenario: Release
- **WHEN** the Changesets release pull request is merged
- **THEN** the workflow publishes the bumped packages to `https://npm.pkg.github.com` using `GITHUB_TOKEN`, with no personal token stored in the repository

### Requirement: Consumer authentication documented
The README SHALL document the consumer `.npmrc`, which contains `@<owner>:registry=https://npm.pkg.github.com` and `//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}`. It SHALL state that GitHub Packages requires a classic PAT with `read:packages` even for public packages, that Bun reads this file, and how a consuming repository's CI provides the token.

#### Scenario: Consumer follows the README
- **WHEN** a developer adds the documented `.npmrc`, exports a PAT with `read:packages` as `GITHUB_TOKEN`, and runs `bun add @<owner>/psmc-ui`
- **THEN** the package installs from GitHub Packages

### Requirement: Owner setup checklist
The README SHALL list the steps the owner performs after creating the repository: replacing `<owner>`, enabling GitHub Pages from Actions, and checking package visibility and workflow permissions.

#### Scenario: Checklist present
- **WHEN** the owner reads the README setup section
- **THEN** it lists every placeholder replacement and repository setting needed for CI, publishing and Pages
