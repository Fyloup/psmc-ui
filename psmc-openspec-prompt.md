Build `psmc-ui`: the reusable, themed React component library for the PSMC design system, plus the agent tooling that makes every future project use it instead of rebuilding UI.

## Goal

When I start a new React project, an AI agent must never hand-build generic components (buttons, modals, inputs, menus, tables, date pickers…). It installs `psmc-ui`, imports from it, and the result matches PSMC exactly. All interaction and accessibility behaviour comes from **React Aria Components** (`react-aria-components`). We only add PSMC styling and a thin, opinionated API on top. We don't reimplement focus management, keyboard handling, overlays, positioning or ARIA ourselves.

## Source of truth: the PSMC design reference

Unzip `psmc-design-reference.zip` into `design/psmc/` at the repo root and commit it. Read it before writing the proposal. The docs are in French.

- `design/psmc/README.md`: the brand book. It covers principles, tone, colours, typography, themes, focus, contrast and the shared rules for every component family ("Règles communes").
- `design/psmc/tokens.json`: **all** tokens (colours light/dark, type styles, spacing, radius). Generate everything from this file. Never copy values by hand. The CSS variable is `--psmc-ui-` + the token name.
- `design/psmc/tokens.css`: the tokens as compiled CSS variables (reference output to match).
- `design/psmc/components/<Name>/README.md`: the spec for each component. It covers anatomy, tokens, states, sizes and usage rules, and names the React Aria components it wraps.
- `design/psmc/components/<Name>/preview.html` + `components/bundle.css`: static reference renderings and the reference CSS (`psmc-*` classes). Use them as the visual target. Port the CSS into the library, translating state classes into React Aria data attributes (table below).
- `design/psmc/components/bundle.js`, `index.d.ts`: the current prototype of Button, IconButton, Card, TechTag, SectionLabel and Icon (plain React). Re-implement them on React Aria; keep the props API.
- `design/psmc/assets/Icons/*.svg`: the icon set (24px, 1.75 stroke, round caps, `currentColor`).

State class → React Aria attribute mapping:

| reference class | React Aria |
|---|---|
| `.is-hover` | `[data-hovered]` |
| `.is-focus` | `[data-focus-visible]` (fields: `[data-focus-within]` / `[data-focused]`) |
| `.is-selected` | `[data-selected]` |
| `.is-disabled` | `[data-disabled]` |
| `.is-invalid` | `[data-invalid]` |
| `.is-open` | `[data-open]` / `[aria-expanded="true"]` |
| `.is-indeterminate` | `[data-indeterminate]` |
| `.is-expanded` | `[data-expanded]` |
| `.is-drop-target` | `[data-drop-target]` |
| `.is-current` | `[aria-current]` / `[data-current]` |
| `.is-today`, `.is-outside`, `.is-unavailable` | `[data-today]`, `[data-outside-month]`, `[data-unavailable]` |
| `.is-range-start` / `.is-range-end` | `[data-selection-start]` / `[data-selection-end]` |

## Before writing the proposal

- Use the React Aria MCP server (`react-aria`) and the React Aria agent skill to read the current docs for every component you wrap. Do not rely on memory for the API. Some are new or unstable and must be checked: `Toast` (`UNSTABLE_` API), `Sheet`, `NavigationTree`, `TokenField`, `Autocomplete`.
- Check React Aria's vanilla CSS starter kit as a structural base for the styles, but the PSMC reference CSS decides every visual value.

## Constraints

- **No Tailwind**, no CSS-in-JS runtime. Plain CSS files using only custom properties prefixed **`--psmc-ui-`** (e.g. `--psmc-ui-brand`, `--psmc-ui-space-4`, `--psmc-ui-radius-pill`, `--psmc-ui-font-sans`). The reference `tokens.css` uses bare names (`--brand`); the generator adds the prefix. Component class names use the `psmc-ui-` prefix too.
- TypeScript strict, React 18+ and React 19 compatible, ESM, tree-shakeable (one entry per component plus a root index).
- **No box-shadow anywhere.** No raw colour, size or radius literal outside the tokens package. The only exception is user-chosen colours inside colour components.
- Theme: light by default, dark only when `data-theme="dark"` is set on `<html>`. **Ignore `prefers-color-scheme`.** Each theme sets `color-scheme`.
- Every interactive state follows the component README. Focus is always the 2px `brand-strong` ring with a 2px offset (inset by -2px for list and table rows).
- All motion respects `prefers-reduced-motion`.
- Contrast: text ≥ 4.5:1 (3:1 at ≥24px). Control borders, focus rings and icons ≥ 3:1, in both themes. Add an automated contrast test over the token pairs each component uses.

## Repository layout (Bun workspaces monorepo)

Use **Bun** as the package manager and script runner everywhere: `workspaces` in the root `package.json`, `bun install`, `bun run <script>`, `bun.lock` committed, `oven-sh/setup-bun` in CI. Keep Vitest (with jsdom) as the test runner, run through `bun run test`, not `bun test`, which has no DOM environment by default. Storybook, Changesets and publishing must all work from Bun scripts.


1. **`packages/tokens`**: reads `design/psmc/tokens.json` and generates:
   - `tokens.css`: light on `:root`, dark on `[data-theme="dark"]`, plus spacing, radius and font families.
   - `typography.css`: one class per text style, e.g. `.psmc-text-heading`.
   - `fonts.css`: Google Fonts for Atkinson Hyperlegible Next and Atkinson Hyperlegible Mono.
   - `grid.css`: the signature background grid of crosses, `.psmc-grid-bg`, spec in the README.
   - Typed TS exports of token names. Every variable is `--psmc-ui-<token-name>`.
2. **`packages/ui`**: one folder per component (`Component.tsx`, `Component.css`, `Component.stories.tsx`, `Component.test.tsx`). Each wraps the React Aria component(s) named in its README. It re-exports unrestricted React Aria props, forwards refs and merges `className`. A single `styles.css` entry imports tokens + all component CSS.
3. **`packages/icons`**: React components generated from `design/psmc/assets/Icons/*.svg` plus the `Icon` component (`<Icon name="check" />`).
4. **`packages/eslint-config`** (for consuming apps):
   - Forbid direct imports of `react-aria-components`, `react-aria` and other UI kits (MUI, Chakra, Radix, shadcn, Headless UI) in app code.
   - Flag raw `<button>`, `<dialog>`, `<select>`, `<input type="checkbox|radio|range|date">` and `role="dialog"`, with a message pointing to the PSMC equivalent.
   - Ship a matching Stylelint config that forbids colour literals and `box-shadow`.
5. **`apps/storybook`**: Storybook (latest stable, React + Vite) with:
   - a light/dark theme toolbar that sets `data-theme` on `<html>`;
   - the grid background as a decorator;
   - `@storybook/addon-a11y` on every story;
   - every state from the reference previews;
   - one "Foundations" section rendering tokens, type scale, spacing, radii and icons from `tokens.json`.

   Deploy it to GitHub Pages.
6. **`agent/`**:
   - `skills/psmc-design-system/SKILL.md`: triggers on any UI work. It covers install and setup, the full component inventory with import paths and key props, which component to use when (from the READMEs' usage rules), token rules, theme rules, content tone, and the rule "if a component is missing, compose it from psmc-ui + React Aria Components and propose adding it to the library; never hand-build behaviour".
   - `CLAUDE.md.snippet` (10–15 lines for a user-level or project `CLAUDE.md`/`AGENTS.md`).
   - `README.md`: how to install the skill globally (`~/.claude/skills/`), add the React Aria MCP server, and configure npm auth for GitHub Packages.
7. **`examples/vite-app`**: a minimal consumer, with setup in under 10 lines. It renders a form (TextField, Select, Checkbox, Button), a Modal and Tabs in both themes. Later phases add more.

## Distribution: public GitHub Packages (set up later)

- **I'll set up GitHub myself later.** Don't create a repo, remote or tokens, and don't ask me for the owner. Use the placeholder `<owner>` everywhere and list it in the README as a setup step. Prepare the config so it works once the placeholder is replaced.
- Target: public GitHub repository, packages published to **GitHub Packages** (`https://npm.pkg.github.com`), public visibility, scope = the GitHub owner (GitHub Packages only supports scoped packages named after the owner): `@<owner>/psmc-tokens`, `@<owner>/psmc-ui`, `@<owner>/psmc-icons`, `@<owner>/psmc-eslint-config`.
- **GitHub Packages requires an access token even to install public packages.** Document the consumer `.npmrc`:
  - `@<owner>:registry=https://npm.pkg.github.com`
  - `//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}`, using a classic PAT with `read:packages`.

  Bun reads this `.npmrc`. Also show how CI in consuming repos provides it.
- Changesets for versioning (run via `bunx changeset`). GitHub Actions (with `oven-sh/setup-bun`): lint, typecheck, test, build and Storybook on PRs. Publish on merge to `main` with `GITHUB_TOKEN`.

## Component scope and build order

Every component in `design/psmc/components/` ships. Build it in three phases, each one releasable on its own:

- **Phase 1: foundations and the everyday kit**
  - tokens, icons, grid background;
  - Button, IconButton, Link, Card, TechTag, SectionLabel, Separator;
  - TextField (+ TextArea), Checkbox (+ CheckboxGroup), RadioGroup, Switch, Select, Form;
  - Modal (+ Dialog), Popover, Tooltip, Tabs.
- **Phase 2: richer interaction**
  - Menu, ComboBox, SearchField, NumberField, ToggleButton (+ ToggleButtonGroup), Toolbar;
  - Disclosure (+ DisclosureGroup), Breadcrumbs, Toast, ProgressBar, Meter;
  - TagGroup, ListBox, Slider, DropZone (+ FileTrigger).
- **Phase 3: data and specialised input**
  - Table, GridList, Tree;
  - DateField (+ TimeField), DatePicker (+ DateRangePicker), Calendar (+ RangeCalendar);
  - Autocomplete, Sheet, NavigationTree, TokenField;
  - ColorPicker (ColorArea, ColorSlider, ColorWheel, ColorField), ColorSwatchPicker (+ ColorSwatch).

React Aria utilities without visuals (FocusRing, FocusScope, VisuallyHidden, I18nProvider, PortalProvider, Virtualizer, Group) are re-exported as-is.

## Acceptance criteria (per phase)

- `bun run build`, `bun run typecheck`, `bun run test` and `bun run lint` pass.
- Each component has tests (render, keyboard interaction, disabled/invalid states, theme switch, axe) and stories covering every state shown in its reference preview, in both themes.
- Visual parity with `design/psmc/components/<Name>/preview.html`, enforced by **Playwright** screenshot tests over every Storybook story in light and dark (`toHaveScreenshot`, baselines committed, run in CI in the official Playwright Docker image so renders are stable).
- No component reimplements behaviour React Aria provides. No colour/size literal outside the tokens package. No box-shadow.
- The skill, snippet and ESLint config are enough for an agent in a brand-new project to import from psmc-ui instead of building components.

## Decisions already made (don't ask)

- Package manager: Bun. Styling: plain CSS, no Tailwind. Docs: Storybook. Visual regression: Playwright.
- CSS custom property and class prefix: `psmc-ui-`.
- GitHub owner and repo: later; use the `<owner>` placeholder.

## Scope of this change

This change covers **Phase 1 only**, plus the monorepo setup, tokens, icons, Storybook, Playwright, ESLint/Stylelint configs, the agent kit and the example app. Phases 2 and 3 will be separate OpenSpec changes. In this proposal, list them under "Out of scope / next changes" without specs or tasks. Structure the specs one capability per component family (e.g. `tokens`, `actions`, `forms`, `overlays`, `navigation`) so later phases add to them.
