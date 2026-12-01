# Proposal

## Why

Every new React project rebuilds the same generic UI (buttons, fields, dialogs, menus) by hand, drifts from the PSMC design system and reimplements accessibility badly. `psmc-ui` is a single themed component library built on React Aria Components. Together with agent tooling that steers AI agents to it, new projects match PSMC exactly and never hand-build behaviour. The design reference (`design/psmc/`) is now complete, so the foundations and the everyday kit can ship as a first releasable phase.

## What Changes

- Make the owner's "PSMC" Claude Design system the single source of truth for the design (tokens, brand book, component specs, reference CSS, icons, logos). The repository keeps `design/psmc/` as a read-only mirror of it, with a `SOURCE.json` manifest (artifact version and file hashes), a test that rejects hand edits, and a Claude Code project skill that re-syncs the mirror. The original zip is no longer used.
- Create a Bun workspaces monorepo: `packages/tokens`, `packages/ui`, `packages/icons`, `packages/biome-config`, `apps/storybook`, `examples/vite-app`, `agent/`. Vitest + jsdom runs through `bun run test`.
- **Tokens package**: generates `tokens.css` (light on `:root`, dark on `[data-theme="dark"]`, `color-scheme` per theme, `prefers-color-scheme` ignored), `typography.css`, `fonts.css`, `grid.css` and typed TS token names, all from `design/psmc/tokens.json`. Every variable is `--psmc-ui-<token-name>`. Includes an automated WCAG contrast test over the token pairs the components use.
- **Icons package**: re-exports the canonical Lucide icon names (`lucide-react`, ISC licence, about 1,700 icons), pinned to one version, with the PSMC 1.75 stroke applied by the stylesheet. Icons are imported as components (`import { Download } from "@<owner>/psmc-icons"`), so apps only bundle the icons they use. There is no `Icon` component: the library only ships React Aria components plus this icon re-export.
- **UI package, Phase 1 components**: React Aria Components with the PSMC UI applied and nothing else. React Aria's props, behaviour and accessibility are kept as they are, and PSMC only adds styling and visual props (variant, size, icons). The CSS is ported from `components/bundle.css`, with state classes translated to React Aria data attributes:
  - Actions: Button, LinkButton (React Aria `Link` styled as a button), IconButton, Link.
  - Content: Card, TechTag, SectionLabel.
  - Status: Separator.
  - Forms: TextField (+ TextArea), Checkbox (+ CheckboxGroup), RadioGroup, Switch, Form.
  - Choice: Select.
  - Overlays: Modal (+ Dialog), Popover, Tooltip.
  - Navigation: Tabs.
  - Re-exports of the React Aria utilities without visuals (FocusRing, FocusScope, VisuallyHidden, I18nProvider, Virtualizer, Group).
- **Consumer lint config**: one Biome shareable config (`@<owner>/psmc-biome-config`) that forbids direct React Aria and third-party UI kit imports, flags raw native controls, and rejects colour literals and `box-shadow`, built on Biome's built-in rules plus GritQL plugins for the rules Biome lacks.
- **Storybook** (React + Vite) with a light/dark toolbar, grid background decorator, a11y addon on every story, a Foundations section and stories for every reference state. Deployed to GitHub Pages.
- **Quality gates**: Vitest tests per component (render, keyboard, disabled/invalid, theme, axe). Playwright screenshot tests over every story in both themes, run in the official Playwright Docker image. GitHub Actions CI for lint, typecheck, test, build and Storybook.
- **Distribution**: Changesets versioning and publishing to public GitHub Packages under the `@<owner>` placeholder scope, plus documented consumer `.npmrc` auth.
- **Agent kit**: `agent/skills/psmc-design-system/SKILL.md`, `agent/CLAUDE.md.snippet`, `agent/README.md`.
- **Example app**: `examples/vite-app`, a minimal consumer showing a form, a Modal and Tabs in both themes.

## Capabilities

### New Capabilities

- `design-source`: the Claude Design system as the source of truth, the `design/psmc/` mirror, its manifest, hand-edit detection and the sync skill.
- `tokens`: token generation from `tokens.json` (CSS variables, themes, typography, fonts, grid background, TS names) and the token contrast test.
- `icons`: the Lucide icon re-export, its PSMC stroke and the reference icon mapping.
- `library-conventions`: rules shared by every UI component (React Aria wrapping, prop passthrough, refs, `className` merging, focus ring, reduced motion, theme, no shadow, no literals, entry points, `styles.css`, utility re-exports).
- `actions`: Button, LinkButton, IconButton, Link.
- `content`: Card, TechTag, SectionLabel.
- `status`: Separator (Phase 2 adds ProgressBar and Meter).
- `forms`: TextField/TextArea, Checkbox/CheckboxGroup, RadioGroup, Switch, Form.
- `choice`: Select (Phase 2 adds ComboBox and TagGroup; Phase 3 adds Autocomplete and TokenField).
- `overlays`: Modal/Dialog, Popover, Tooltip.
- `navigation`: Tabs.
- `consumer-lint`: the Biome config for consuming apps.
- `storybook`: the documentation site, its decorators, Foundations section and deployment.
- `quality-gates`: the per-component test contract, Playwright visual regression and CI.
- `distribution`: monorepo packaging, versioning, GitHub Packages publishing and consumer auth.
- `agent-kit`: the skill, the CLAUDE.md snippet and the setup README that make agents use psmc-ui.
- `example-app`: the minimal consumer app.

### Modified Capabilities

None. This is the first change and there are no existing specs.

## Impact

- **New code**: the whole repository (no existing code). Root `package.json` with workspaces, `bun.lock`, `tsconfig` base, `.github/workflows/`, `.changeset/`.
- **Dependencies**: `react-aria-components` (1.22.x at time of writing), React 19 as the only peer dependency, Vite, Vitest, jsdom, Testing Library, `vitest-axe`/axe-core, Storybook 10 (React + Vite, addon-a11y), `@playwright/test`, Biome 2.6.9 (replaces ESLint and Stylelint), TypeScript, Changesets.
- **External systems**: GitHub Packages and GitHub Pages, set up later by the owner. Every owner-specific value uses the `<owner>` placeholder.

## Out of scope / next changes

- **Phase 2** (separate change): Menu, ComboBox, SearchField, NumberField, ToggleButton (+ ToggleButtonGroup), Toolbar, Disclosure (+ DisclosureGroup), Breadcrumbs, Toast, ProgressBar, Meter, TagGroup, ListBox, Slider, DropZone (+ FileTrigger).
- **Phase 3** (separate change): Table, GridList, Tree, DateField (+ TimeField), DatePicker (+ DateRangePicker), Calendar (+ RangeCalendar), Autocomplete, Sheet, NavigationTree, TokenField, ColorPicker (ColorArea, ColorSlider, ColorWheel, ColorField), ColorSwatchPicker (+ ColorSwatch).
- Creating the GitHub repository, remote, tokens or Pages site.
- A `Logo` component (the logo SVGs are committed in the reference only).
- The Form README's top-of-form error summary: React Aria provides no such behaviour, and psmc-ui does not build behaviour of its own.
- `PreviewTrigger` hover previews (mentioned in the Popover README).
