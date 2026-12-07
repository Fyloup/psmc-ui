# psmc-ui

React components for the PSMC design system, built on React Aria Components. psmc-ui only applies the PSMC look. React Aria provides the props, behaviour and accessibility, and psmc-ui does not change them.

Phases 1 and 2 are implemented. The specifications are in `openspec/specs/`, and changes in progress or archived are in `openspec/changes/`. The Storybook documentation is at https://fyloup.github.io/psmc-ui/.

## Packages

| Package                     | Contents                                                                                      |
| --------------------------- | --------------------------------------------------------------------------------------------- |
| `@fyloup/psmc-ui`           | React Aria components with the PSMC styles, and `styles.css`                                  |
| `@fyloup/psmc-tokens`       | Design tokens as CSS custom properties, typography, fonts and grid CSS, and typed token names |
| `@fyloup/psmc-icons`        | Lucide icon components re-exported with the PSMC stroke (`icons.css`)                         |
| `@fyloup/psmc-biome-config` | Biome shareable config that steers consumers to psmc-ui and the tokens                        |

The repository also contains `apps/storybook`, the documentation site (private), and the design mirror in `design/psmc/`.

## Install

GitHub Packages requires authentication even for public packages, so a consuming project needs a classic personal access token with the `read:packages` scope.

1. Add this `.npmrc` to the consuming project (commit it, it holds no secret):

   ```ini
   @fyloup:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
   ```

2. Export the token in your shell, for example `export GITHUB_TOKEN=<your token>`. Bun reads `.npmrc` and expands the variable.

3. Install the package. Its dependencies (`@fyloup/psmc-tokens` and `@fyloup/psmc-icons`) come with it:

   ```sh
   bun add @fyloup/psmc-ui
   ```

In CI, store the token as a repository secret (for example `PSMC_PACKAGES_TOKEN`) and pass it as `GITHUB_TOKEN`:

```yaml
- uses: oven-sh/setup-bun@v2
  with:
    bun-version: 1.3.14
- name: Install
  run: bun install --frozen-lockfile
  env:
    GITHUB_TOKEN: ${{ secrets.PSMC_PACKAGES_TOKEN }}
```

## Usage

Import the stylesheet once, near the app entry. It contains the fonts, tokens, typography, grid and icon styles, and the styles of every component:

```ts
import "@fyloup/psmc-ui/styles.css";
```

In a TypeScript app, this side-effect CSS import needs a declaration for CSS files. Vite templates include one (`/// <reference types="vite/client" />` in `src/vite-env.d.ts`). Without it, TypeScript reports TS2882.

`styles.css` holds every component's styles. To ship only what the app uses, import the base stylesheets and the stylesheet of each component you use instead (this imports from `@fyloup/psmc-tokens` directly, so add it to the app's dependencies):

```ts
import "@fyloup/psmc-tokens/fonts.css";
import "@fyloup/psmc-tokens/tokens.css";
import "@fyloup/psmc-tokens/typography.css";
import "@fyloup/psmc-tokens/grid.css";
import "@fyloup/psmc-icons/icons.css";
import "@fyloup/psmc-ui/button.css";
```

The theme is the `data-theme` attribute on `<html>`. Use `light` (the default look) or `dark`. psmc-ui ignores `prefers-color-scheme`, so set the attribute yourself:

```html
<html data-theme="light">
```

Components follow React Aria's API. Use `onPress`, `isDisabled` and `isPending`, not `onClick`, `disabled` or `loading`:

```tsx
import { Button } from "@fyloup/psmc-ui";
import { Download } from "@fyloup/psmc-icons";

export function ExportButton({ onExport }: { onExport: () => void }) {
  return (
    <Button variant="secondary" startIcon={<Download />} onPress={onExport}>
      Export
    </Button>
  );
}
```

Icons are Lucide components with the PSMC stroke applied by the stylesheet. Import only the icons you use, so the bundle stays small. Icons are decorative (hidden from assistive technology) unless you give them a label.

Each component is also available as its own entry, for example `@fyloup/psmc-ui/button`, with its stylesheet at `@fyloup/psmc-ui/button.css`.

### Lint the consuming project

Add the shared Biome config to your `biome.json`. It flags raw native controls, direct imports of other UI kits, colour literals and shadows:

```json
{
  "extends": ["@fyloup/psmc-biome-config"]
}
```

Install the config with `bun add -d @fyloup/psmc-biome-config`.

## Scripts

Run these from the repository root with Bun. Each script covers every workspace. Run `bun run build` after `bun install`, and again after changing a package: the typecheck, test and Storybook steps import the packages from their built `dist/` folders.

| Command                         | What it does                                                                                             |
| ------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `bun install --frozen-lockfile` | Installs every workspace with the committed `bun.lock`                                                   |
| `bun run build`                 | Builds the tokens, icons and UI packages into their `dist/` folders                                      |
| `bun run typecheck`             | Runs TypeScript over every workspace                                                                     |
| `bun run test`                  | Builds the tokens package, then runs Vitest with jsdom                                                   |
| `bun run lint`                  | Runs Biome over the repository (the PSMC rules and the formatter)                                        |
| `bun run build-storybook`       | Builds the Storybook site into `apps/storybook/storybook-static`                                         |
| `bun run test:visual`           | Runs the Playwright visual suite on the host (run `build-storybook` first)                               |
| `bun run test:visual:docker`    | Runs the same suite in the pinned Playwright container, which is where baselines are created and checked |

Storybook for development:

```sh
bun run --filter '@fyloup/psmc-storybook' dev
```

Visual baselines are only valid when generated in the Docker container, so use `test:visual:docker` as the gate. The host run is for debugging: host fonts and rendering can differ from the container, so some baselines (for example the Foundations type scale) can fail there.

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

## Releases

Versions are managed with Changesets. For a change that should be released:

```sh
bunx changeset
```

Commit the generated file in `.changeset/` with your change. On every push to `main`, the `Release` workflow (`.github/workflows/release.yml`) opens or updates a release pull request that bumps the versions and changelogs. Merging that pull request publishes the changed packages to GitHub Packages with the workflow's `GITHUB_TOKEN`. `bunx changeset status` lists the changed packages and exits with 1 when a changed package has no changeset, so run it before opening a pull request.

## Owner setup checklist

Do these once on the GitHub repository (`Fyloup/psmc-ui`). The package scope is already `@fyloup` everywhere.

1. **Enable GitHub Pages from Actions.** Repository Settings, Pages, Build and deployment, Source: GitHub Actions. The `Storybook Pages` workflow then publishes the site to `https://fyloup.github.io/psmc-ui/`.

2. **Allow the workflows to write.** Repository Settings, Actions, General, Workflow permissions: choose "Read and write permissions", and allow GitHub Actions to create and approve pull requests. The release workflow needs both, to open the release pull request and to publish packages.

3. **Push to `main`.** The first push runs `CI`, `Storybook Pages` and `Release`. With no pending changesets, `Release` publishes the `0.1.0` versions that are not on the registry yet.

4. **Check package visibility.** The packages are published with public access. After the first release, open each package under https://github.com/Fyloup?tab=packages and confirm its visibility is Public. Packages: `psmc-tokens`, `psmc-ui`, `psmc-icons` and `psmc-biome-config`.

5. **Create the consumer token.** A classic personal access token with `read:packages` lets consuming projects install the packages. Store it as a secret in each consuming repository, as shown under Install.

6. **Check the CI workflows.** `CI` runs on every pull request, `Storybook Pages` on pushes to `main`, and `Release` on pushes to `main`. The visual job needs the pinned Playwright container, which GitHub downloads on first use.
