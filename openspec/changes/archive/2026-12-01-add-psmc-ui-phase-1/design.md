# Design

## Context

The repository is greenfield. It contains only `openspec/` and the design reference in `design/psmc/`, first unzipped from `psmc-design-reference.zip`, then updated from the PSMC Claude Design system. See proposal.md for motivation and the specs for requirements.

Facts observed in the reference that shape the approach:

- `tokens.json` (version 4) holds colours as `{ light, dark }` pairs with usage notes, a type scale in three groups (Display, Text, Code), spacing (including `grid-pitch` and `grid-cross`), radii, and three families the owner added upstream in the PSMC Claude Design system: `size` (control heights, icon sizes, selection controls, paddings, surfaces and layout widths, including the Phase 2/3 sizes for slider, meter, calendar, tree, sheet, toast…), `stroke` (10 tokens: borders, focus ring width/offset/inset/radius, underline thickness and offsets, spinner stroke) and `opacity` (`grid-opacity`). The type scale has 16 styles, including `overline`, `button-sm` and `button-lg`. Names are unique across all non-colour families, and `design/psmc/tokens.css` and `README.md` were regenerated. The README states that SVG stroke widths and animation durations stay literals.
- `components/bundle.css` (37 KB, no `box-shadow`) is written against bare variables (`--brand`) and uses many raw pixel values (`44px`, `1.5px`, `14px`, `6px 10px`…) plus raw font sizes that duplicate the type scale. It loads Google Fonts with `@import` and has two `prefers-reduced-motion` blocks.
- The previews show states with classes (`is-hover`, `is-focus`, …). `bundle.js` and `index.d.ts` define the prototype API of Button, IconButton, Card, TechTag, SectionLabel and Icon (30 icon names). `SectionLabel` defaults to `h2` and `Card` to `h3`.
- The owner's "PSMC" Claude Design system (a Design System artifact on claude.ai, read-only from this repo unless the owner asks) is the source of truth, because that is where the design is updated. The zip was a one-time export of it, without the logos, which were later copied from the system's asset store. The design system keeps its reference in `project/` files (README, `tokens.json`, `components/<Name>/README.md` and `preview.html`, `bundle.css`, `bundle.js`, `index.d.ts`) and its icons and logos in its asset store, indexed by `project/design-system.json`. It is private, so CI cannot fetch it.
- The brand book calls the library `@psmc/ui`. The prompt's `@<owner>/psmc-ui` naming wins, because GitHub Packages requires the owner scope.

Versions checked on npm on 2026-11-27: `react-aria-components` 1.22.1 (peer React 16.8–19), Storybook 10.6, Vitest 5.1, `@playwright/test` 1.65, Vite 8.4, Biome 2.6.9, TypeScript 7.0, `@changesets/cli` 3.0, Bun 1.4 (1.3.14 is installed locally). React Aria 1.22.1 type definitions confirm:

- `Button` has `isPending` and sets `data-pending`, and its props omit DOM `onClick`.
- Fields expose `data-invalid`, `data-disabled`, `data-readonly` and `data-required`. Select exposes `data-open` and `data-placeholder`. Checkbox exposes `data-indeterminate`.
- `Popover` has `offset` and `Modal` has `isDismissable`.
- `Toast` is still `UNSTABLE_`. `Sheet`, `NavigationTree`, `TokenField`, `Autocomplete` and `PreviewTrigger` exist. These matter for later phases only.
- Every entry starts with `import 'client-only'`.

## Goals / Non-Goals

**Goals:**
- A token pipeline where `tokens.json` is the only place a design value is typed.
- Thin components: React Aria for behaviour, ported reference CSS for appearance, prototype props kept where the prototype defined them.
- Checks that make the constraints self-enforcing (lint, contrast, axe, visual).

**Non-Goals:**
- Server-rendering support beyond what React Aria offers. Components are client components.
- A CSS-in-JS or utility layer, runtime theming APIs, or a theme provider. The theme is the `data-theme` attribute only.
- A `Logo` component. The logo SVGs are part of the committed reference only. Their colours are fixed in the files and must not be recoloured.
- `PreviewTrigger`.
- Any behaviour React Aria does not provide (for example, an automatic form error summary). psmc-ui only styles React Aria components.

## Decisions

### D0. `design/psmc/` is a synced mirror of the Claude Design system
The Claude Design system is private to the owner's claude.ai account, so neither CI nor `bun install` can read it. The repository therefore keeps a committed mirror in `design/psmc/` that the generators, tests and agents read. It is never edited by hand:
- `design/psmc/SOURCE.json` records the artifact URL, the synced version, the date, and a SHA-256 per file. A Vitest check compares the tree with the manifest, so a hand edit, a stray file or a missing file fails `bun run test` with a message pointing to the sync.
- A project skill, `.claude/skills/sync-psmc-design/SKILL.md`, performs the sync in Claude Code with the Artifact tool. It reads `project/design-system.json` to find the files and asset records, reads each `project/` file and each icon and logo asset, writes them under `design/psmc/` at the reference paths (`assets/Icons/<name>.svg`, `assets/Logos/<name>.svg`), deletes files gone upstream, writes `SOURCE.json`, runs `bun run build` and `bun run test`, and summarises the diff. Generated files of the design system (`tokens.css`) are mirrored too, for the parity test.
- The Claude Design system's page-only files (`index.html`, `SKILL.md`, `artifact-type/`) are not mirrored.
- *Alternative*: fetch from Claude Design at build time. Rejected because the artifact needs the owner's session and builds must be reproducible offline and in CI.
- *Alternative*: keep the zip. Rejected because it goes stale the moment the design changes.

### D0b. Icons are Lucide, re-exported; no icon component
Owner decision: icons come from Lucide, imported as components, and psmc-ui adds no `Icon` component (the library only ships React Aria components). Lucide matches the PSMC style (24 grid, strokes, round caps and joins, `currentColor`) and covers every reference icon. `lucide-react` 1.82 (ISC) is ESM, side-effect free, one module per icon, and hides icons from assistive technology unless they are labelled.
- `packages/icons` re-exports the canonical Lucide icon names of `lucide-react` (about 1,700), pinned to an exact version and generated from lucide-react's declarations. Names ending in `Icon` and starting with `Lucide` are excluded, as are deprecated aliases (for example `AlertTriangle`), `Icon`, `DynamicIcon` and `LucideProvider`. A test fails when the generated file drifts from lucide-react. Aliases are not re-exported because they have no bundle impact (they point at the same module and unused names are tree-shaken), but they add autocomplete noise, give the codebase inconsistent names and break on a Lucide major upgrade when the deprecated aliases are removed. An `export *` re-export would bring them in.
- The stroke is `icons.css`: `svg.lucide { stroke-width: 1.75; }`. A CSS `stroke-width` overrides the SVG attribute, so the PSMC stroke applies with no provider and no wrapper per icon. The 1.75 literal is an allowed SVG stroke width. `lucide` is the only third-party class psmc-ui styles, so the lint config allows it in `icons.css` by one documented exception. `styles.css` imports `icons.css`. The stroke scales with the icon size, like the reference icons.
- psmc-ui components use the same re-export internally (`Check` and `Minus` in Checkbox, `ChevronDown` in Select, `X` for the Modal close button, `TriangleExclamationPoint` in field errors, `ArrowUpRight` for external links, `ArrowRight` in Card), and size icons through CSS with the `icon-*` tokens.
- Reference mapping, all checked against `lucide-react` 1.82: arrow-right `ArrowRight`, arrow-up `ArrowUp`, arrow-down `ArrowDown`, arrow-up-right `ArrowUpRight`, download `Download`, upload `Upload`, at `AtSign`, plus `Plus`, minus `Minus`, check `Check`, close `X`, chevron-down/up/left/right `ChevronDown`/`ChevronUp`/`ChevronLeft`/`ChevronRight`, search `Search`, calendar `Calendar`, clock `Clock`, info `Info`, check-circle `CircleCheck`, alert `TriangleExclamationPoint`, more `Ellipsis`, list `List`, grid `LayoutGrid`, file `File`, folder `Folder`, align-left `TextAlignStart`, align-center `TextAlignCenter`, home `House`, settings `SlidersHorizontal`.
- **Upstream:** the PSMC Claude Design system's iconography section, `assets/Icons` and `bundle.js` paths should switch to these Lucide icons at 1.75, so the reference previews match the library. That's an owner action in Claude Design followed by a sync. Until then, small icon differences against the previews are accepted during the parity review (D13).
- *Alternatives*: Material Symbols Rounded (filled shapes, weights only in steps of 100 as SVG, Google look), a name-based `Icon` (bundles every icon or needs a curated list), or Lucide `DynamicIcon` (late, network-loaded icons). All were rejected by the owner.

### D1. Every design length and opacity comes from `tokens.json`
Component CSS takes dimensions from the `size` family (`height: var(--psmc-ui-control-md)`), strokes, focus ring and underlines from `stroke` (`outline: var(--psmc-ui-focus-ring-width) solid var(--psmc-ui-brand-strong)`, `text-underline-offset: var(--psmc-ui-underline-offset)`), and the grid opacity from `opacity`. The generator emits every `{ tokens: [...] }` family other than `color` and `type` as `--psmc-ui-<name>`, discovering families from the file, so a family added upstream needs no generator change. There is no supplement file and no collision handling, because names are unique across families. Every token is emitted in Phase 1, including the ones only later phases use. A later change adds a token upstream only when a component needs one that is missing.

Port rules:
- Font size, line height, weight and letter spacing come from the `--psmc-ui-text-<style>-*` variables. Button `sm`/`md`/`lg` labels use `button-sm`/`button`/`button-lg`, and section headers use `overline`.
- Negative or derived values use `calc()` on a token: the tab rule overlap is `calc(-1 * var(--psmc-ui-border-thin))`, the tooltip arrow centring is `calc(-1 * var(--psmc-ui-tooltip-arrow))`, and the external-link icon's vertical alignment is `calc(-1 * var(--psmc-ui-hairline-gap))`.
- SVG stroke widths (1.75, 2.5 for the checkbox tick) and animation durations stay literals, as the README states.
- A raw value with no matching token gets no invented name. It is reported to the owner, who adds it upstream.

### D2. Class names: `psmc-ui-` everywhere, including typography and grid
The owner confirmed `psmc-ui-` as the single prefix, which replaces the prompt's `.psmc-text-heading` and `.psmc-grid-bg` examples. The tokens package therefore emits `.psmc-ui-text-heading` and `.psmc-ui-grid-bg`. This keeps one lint rule (every class starts with `psmc-ui-`), with one documented exception: the Lucide class `lucide` that `icons.css` styles on icon SVGs (D0b). Component classes follow a BEM-like scheme: `psmc-ui-button`, `psmc-ui-button--secondary`, `psmc-ui-button__icon`.

### D3. Custom token generator, run with Bun
A TypeScript script (`packages/tokens/scripts/build.ts`, run with `bun`) reads `tokens.json` (colour and type, plus every other `{ tokens }` family) and writes `dist/tokens.css`, `typography.css`, `fonts.css`, `grid.css`, `index.js` and `index.d.ts`. The input shape is small and bespoke, so a dedicated script of about 200 lines is simpler and more transparent than configuring Style Dictionary. The parity test strips the prefix and compares the output with `design/psmc/tokens.css`.

### D4. Grid background with a CSS mask
`.psmc-ui-grid-bg` sets `background-color: var(--psmc-ui-surface)` and draws a `::before` layer. That layer is filled with `var(--psmc-ui-grid-mark)` at `opacity: var(--psmc-ui-grid-opacity)`, masked by an inline SVG cross (0.8px strokes, `grid-cross` size) repeated at `grid-pitch` with `mask-position: center`. Using a mask keeps the colour as a token, which an SVG data-URI fill cannot do, so the grid re-themes for free. The SVG data-URI lives in the tokens package, where literals are allowed.

### D5. Build: Vite library mode with preserved modules; CSS not imported from JS
`packages/ui` and `packages/icons` build with Vite library mode (Rollup `preserveModules`, ESM only). Declarations are emitted with `tsc --emitDeclarationOnly`. Package `exports` map `.`, `./<component>` (kebab-case) and `./styles.css` plus `./<component>.css`. JS modules do **not** import CSS. Consumers import `styles.css` once (or individual component CSS), which keeps JS side-effect free for tree-shaking and avoids bundler CSS-handling differences. `sideEffects: ["**/*.css"]`. Each entry starts with `'use client'`, because React Aria imports `client-only`, so Next.js server components can render psmc-ui components as client boundaries.

### D6. Component pattern
Each component is `forwardRef(function Button(props, ref) {…})`, using the `function` keyword (project convention). It renders the React Aria component, composes `className` through React Aria `composeRenderProps`, and spreads the remaining props. React Aria's own `className` render-prop machinery handles merging, so function `className` works unchanged. `forwardRef` is kept as the one component pattern (React 19 also accepts ref as a prop). Props types are `Omit<RACProps, fixed props> & PsmcProps`.

### D6b. Static content components are the only non-React Aria components
Owner decision: psmc-ui ships React Aria components only, with one exception. `Card`, `TechTag`, `SectionLabel` and `Fieldset` are kept as plain styled components, because they are static content (no interaction, focus or ARIA state), React Aria has no equivalent, and they are part of the PSMC design. They follow the other library conventions (`psmc-ui-` classes, tokens only, `className` merge, ref forwarding) but have no React Aria props to pass through. Any interactive part inside them (Card's action) is a React Aria-based psmc-ui component. A future component joins this exception only if it is static and React Aria has no equivalent.

### D7. React Aria API only; PSMC adds visual props (Button, IconButton, LinkButton)
Owner decision: psmc-ui follows React Aria's API and behaviour and only applies the UI. Button and IconButton therefore take React Aria `ButtonProps` unchanged (`onPress`, `isDisabled`, `isPending`). The prototype's `onClick`, `disabled` and `loading` aliases are dropped. Only visual props are added: `variant`, `size`, `startIcon`, `endIcon`, `pendingLabel`, and `label` for IconButton.
- **Pending state** follows React Aria. In 1.22.1, `isPending` keeps focus, blocks presses, sets `aria-disabled` and `data-pending`, and announces the change. The spinner is a React Aria `ProgressBar` (indeterminate, `aria-label={pendingLabel}`) rendered in place of the start icon. The prototype's `aria-busy` and "disabled wins over loading" rules are dropped in favour of React Aria's behaviour.
- **Accessible name of a pending text button.** React Aria 1.22.1 adds the progress bar's label to the button name only when the button itself has `aria-label` or `aria-labelledby` (`dist/private/Button.mjs`). Without either, `<Button isPending>Save changes</Button>` is named "Save changes", and "Loading" survives only as a child `progressbar` that screen readers may skip, so the loading cue is lost. The options were:
  - A, accept as is: the name stays "Save changes". Rejected, because the loading state is then not part of the name.
  - B, wire only an id and a documented prop: psmc-ui gives the label an id and documents a prop that the consumer must pass to `aria-labelledby`. Rejected, because the name is right only when the consumer remembers that prop.
  - C, consumers pass `aria-label`: the consumer repeats the visible label as `aria-label`, which can drift from the text.
  - Chosen: the label is rendered in a span with an id, and Button passes `aria-labelledby` pointing to that id. React Aria then composes "Save changes Loading" from the label span and the progress bar, with no consumer action and no repeated label.
  IconButton needs no change: its `label` is already `aria-label`, so React Aria composes "Save Loading".
- **Links that look like buttons** are a separate `LinkButton`, which is React Aria `Link` with button styling, instead of an `href` prop switching `Button`'s element. React Aria `Link` with `isDisabled` handles the disabled link.
- **Card** (not a React Aria component) keeps its prototype props, except that `action.onClick` becomes `action.onPress`, to stay consistent.
- *Alternative*: keep the prototype aliases. Rejected by the owner.

### D8. IconButton tooltip uses PSMC Tooltip
IconButton wraps itself in `TooltipTrigger` + `Tooltip` showing `label`, and sets `aria-label`. As a result, the actions capability depends on overlays, so Tooltip is built before IconButton in the task order.

### D9. Form is React Aria Form with PSMC layout, no error summary
`Form` is React Aria `Form` with the PSMC layout (stack, optional card, title, intro, actions row). Validation, blocking the submit, focusing the first invalid field and server errors (`validationErrors`) are React Aria's. Errors show on each field through the styled `FieldError`. The Form README's top-of-form error summary is **not** built, because it would be behaviour React Aria does not provide. This is a known gap against the README, recorded in the skill so agents don't hand-build it either. If React Aria ships a summary primitive later, a future change can style it.

### D10. Optional marker as a prop
`isOptional` on fields renders `(optional)` inside the label. This is a PSMC-specific prop, the only new field prop besides `prefix`/`suffix`, `description` and `errorMessage`.

### D11. Interaction-driven state stories; Playwright waits for a ready flag
Hover, focus and open stories use Storybook `play` functions (`userEvent.hover`, `userEvent.tab`, `userEvent.click`), so React Aria sets the real data attributes. `preview.ts` defines a global `afterEach` that sets `data-story-ready` on `<html>` once `play` has finished. Playwright reads `index.json` from the static Storybook build, loads `iframe.html?id=<id>&globals=theme:<light|dark>`, waits for `data-story-ready`, then calls `toHaveScreenshot`. Static states (disabled, invalid, selected, indeterminate) use props directly. Each component also gets a `Reference` story that reproduces its `preview.html` layout for the parity review.
- *Alternative*: a story-only prop that forces data attributes. Rejected because it would test a fake path and pollute the public API.

### D12. Visual tests in the official Playwright image
`bun run test:visual` runs Playwright against a served `storybook-static`. `bun run test:visual:docker` runs the same command in `mcr.microsoft.com/playwright:v<version>-noble`, with the version read from `package.json`, and installs Bun inside the container. CI runs the visual job with `container:` set to that image. Baselines are only updated through the Docker script. The owner has installed Docker Engine in WSL, which is where the baselines are generated. Threshold: `maxDiffPixelRatio` of 0.001, with animations disabled.

### D13. Reference parity
A one-off script serves `design/psmc/components/<Name>/preview.html` with `bundle.css`, `tokens.css` and React from a CDN or a local copy. It screenshots each preview in both themes and stores the screenshots under `tests/reference/`. Proposed baselines are reviewed side by side against them. This review is manual: reference and story layouts are not pixel-identical (the previews use demo grids). Story baselines stay the automated gate.

### D14. Lint layers (Biome)
Biome 2.6.x replaces the earlier ESLint and Stylelint pair, so one tool and one config cover JS, TS, JSX and CSS.
- `packages/biome-config` (`@<owner>/psmc-biome-config`) is the shareable config, enabled by one `extends` entry in `biome.json`, with the formatter on. Biome's built-in rules do what they can: `noRestrictedImports` (forbidden modules), `noRestrictedElements` (raw `button`, `dialog`, `select`) and `noHexColors` (CSS hex). GritQL plugins (Biome's custom rule language, loaded through `plugins`) cover what Biome lacks: `<input type="checkbox|radio|range|date">`, `role="dialog"`, CSS `rgb()`, `hsl()` and other colour functions, named colours, `box-shadow` and `drop-shadow`.
- The repository's `biome.json` extends it and adds repository-only GritQL plugins: length literals other than `0` and numeric `opacity` values in `packages/ui` and `packages/icons` CSS (unitless SVG `stroke-width` and time values such as `0.15s` stay allowed), the `psmc-ui-` class prefix, and a ban on `.is-*` classes. Its one exception is `svg.lucide` in `icons.css` (D0b). React Aria imports are allowed inside `packages/ui`.
- Every built-in rule and every plugin has valid and invalid fixtures, run through the Biome CLI.

### D15. Contrast pairs declared per component
`packages/ui/src/<Name>/contrast.ts` exports the token pairs a component uses: `{ fg, bg, kind: 'text' | 'large-text' | 'non-text', states? }`. A test in `packages/tokens` aggregates them with tokens from `tokens.json` and checks both themes. Disabled states are excluded, as WCAG 1.4.3 and 1.4.11 exempt inactive components. Tabs' `line-strong` disabled text relies on that exemption. `scrim` is not a text background and is not checked. Alpha colours are flattened over `surface` before measuring.

### D16. Test setup and React 19
Vitest uses jsdom, `@testing-library/react`, `@testing-library/user-event` and `vitest-axe`. A test helper renders the UI under `data-theme="light"` and `"dark"` and asserts the computed CSS variable on `<html>`. jsdom cannot resolve CSS, so theme tests check that the attribute switch leaves the component free of inline colour and that the stylesheet defines the variable for both themes. Real colour checks belong to Playwright. The suite runs once, against React 19. React 18 is not supported, so there are no React 18 aliases and CI runs `test` once.

### D17. Coverage check
A small Vitest test walks `packages/ui/src/*/` and checks that each component folder has the four files (`.tsx`, `.css`, `.stories.tsx`, `.test.tsx`), that its test file calls the shared `expectNoAxeViolations` helper and a keyboard helper, and that each export appears in the agent skill inventory, which is parsed from a fenced table in `SKILL.md`.

### D18. Release workflow
`changesets/action` with `publish: bunx changeset publish`. `.npmrc` in CI points `@<owner>` at GitHub Packages with `NODE_AUTH_TOKEN=${{ secrets.GITHUB_TOKEN }}`, and the workflow sets `permissions: packages: write, contents: write, pull-requests: write`. Changesets config: `updateInternalDependencies: patch`, `access: public`. Initial versions are `0.1.0`. A separate `pages.yml` builds Storybook with `--output-dir storybook-static` and deploys it with `actions/deploy-pages`. The Vite base path comes from `${{ github.event.repository.name }}`.

## Risks / Trade-offs

- [Agents or developers used to the prototype write `onClick`, `disabled` or `loading`] → TypeScript rejects them, the skill lists the React Aria names, and the JSDoc on `ButtonProps` points to `onPress`, `isDisabled` and `isPending`.
- [Form README asks for an error summary that psmc-ui doesn't provide] → Documented as a gap in the skill and the Form story. Field-level errors and React Aria's focus on the first invalid field cover the accessibility need.
- [Fonts from Google Fonts make visual tests flaky or offline-dependent] → The Playwright run waits for `document.fonts.ready`. The Docker image fetches fonts at test time, and if this proves unstable, Storybook self-hosts the same font files for tests only.
- [`play` interactions such as hover may render slightly differently in Docker] → The ready flag plus disabled animations. Small thresholds absorb antialiasing.
- [Storybook 10, Vitest 5 and TypeScript 7 are recent majors and could have plugin incompatibilities] → Pin exact versions in the first task. If a combination fails, fall back one major for the offending tool and record it.
- [React Aria `client-only` imports] → `'use client'` on every entry (D5). Document that psmc-ui components are client components.
- [The reference CSS duplicates type sizes as raw px] → Mapping each value to a type style or size token is manual work during porting. The lint rule catches anything missed.
- [GritQL plugins are younger and less documented than Biome's built-in rules] → Every plugin has valid and invalid fixtures run through the Biome CLI, and Biome is pinned to 2.6.9, so a plugin change cannot land untested.
- [TypeScript 7 may work now that typescript-eslint is gone] → The implementation retries TypeScript 7 and falls back to 6.0.3 only if the Vite or declaration build fails. The outcome is recorded in this entry when the apply run finishes. Outcome (second apply run): TypeScript 7.0.2 is kept. Typecheck, the Vite builds and the declaration emit pass, so the 6.0.3 fallback was not needed (see the implementation record below).

## Migration Plan

Greenfield, nothing to migrate. Phase 1 releases as `0.1.0` of each package once CI is green and the owner has replaced `<owner>`. Rollback means deprecating a published version (`npm deprecate`) and publishing a fix. GitHub Packages versions are immutable.

## Open Questions

- The exact Playwright diff threshold might need tuning after the first CI runs. This does not change the approach.
- Whether to self-host fonts for visual tests depends on CI stability (see Risks).

## Implementation record (apply phase)

Recorded while implementing the tasks. Each entry states what was pinned or changed and why.

Owner decisions made after the apply run resolve these items below: the React 18 aliases (React 19 only, D16), `PortalProvider` (dropped from the utility re-exports, D4.4), the `export *` icon re-export (canonical names only, D0b), the `svg[class~="lucide"]` stroke selector (`svg.lucide` with one documented lint exception, D0b) and the pending accessible name (D7). The entries are kept as the record of what happened.

### Pinned versions (exact)

- Root: `typescript@6.0.3` (fallback, see below), `vite@8.4.0`, `vitest@5.1.2`, `jsdom@31.0.1`, `@testing-library/react@16.3.3`, `@testing-library/user-event@14.6.13`, `@testing-library/jest-dom@8.0.0`, `vitest-axe@0.1.0`, `axe-core@4.14.1`, `react@19.3.1`, `react-dom@19.3.1`, `react-18@npm:react@18.3.1`, `react-dom-18@npm:react-dom@18.3.1`, `@playwright/test@1.65.1`, `eslint@10.15.0`, `@eslint/js@10.0.1`, `typescript-eslint@8.74.0`, `globals@17.14.0`, `stylelint@18.1.0`, `@types/react@19.3.3`, `@types/react-dom@19.3.0`, `@types/node@26.6.11`.
- `packages/ui`: `react-aria-components@1.22.1`, `react-aria@3.53.1` (the version RAC 1.22.1 depends on), `@storybook/react-vite@10.6.9` and `storybook@10.6.9` (dev, for story types).
- `apps/storybook`: `storybook@10.6.9`, `@storybook/react-vite@10.6.9`, `@storybook/react@10.6.9`, `@storybook/addon-a11y@10.6.9`, `vite@8.4.0`.
- `packages/icons`: `lucide-react@1.82.0`.
- `packages/eslint-config`: `typescript-eslint@8.74.0`.

### Fallbacks taken

- TypeScript 7.0.2 to 6.0.3. `typescript-eslint` 8.74 refuses to load with TypeScript 7 ("typescript-eslint does not support TS 7.0"). The whole repository uses TypeScript 6.0.3 so one compiler is used everywhere. Revisit when typescript-eslint supports TypeScript 7.
- Vitest 5, Vite 8, React 19 and react-aria-components 1.22.1 were not changed.

### Deviations from the written design

- D0b icon re-export: `export * from "lucide-react"` also exports lucide's base `Icon` component and the network-loaded `DynamicIcon`. Both break the icons spec ("no Icon export"). `packages/icons/src/index.ts` is therefore generated (`packages/icons/scripts/generate-exports.ts`, filter in `scripts/lib.ts`) as named re-exports of every forwardRef icon component (7,299 names). A test fails when the generated file drifts from lucide.
- D0b stroke selector: `svg.lucide` is a class selector, which the `psmc-ui-` class rule (D14, consumer and repository lint) rejects. `icons.css` uses `svg[class~="lucide"]`, which matches the same elements and keeps the 1.75 stroke.
- D7 pending name: the design says React Aria composes the spinner's label into the pending button's name ("Save Loading"). In react-aria-components 1.22.1 this happens only when the consumer also passes `aria-label` or `aria-labelledby` to the button (`dist/private/Button.mjs`). Chromium's accessibility snapshot of a pending Button shows the name "Save changes" with a child `progressbar` labelled "Loading". Not resolved: adding the link would be added behaviour the spec forbids. Owner decision needed.
- D7 ButtonProps: React Aria's `ButtonProps` still includes DOM `onClick`, so the PSMC props type omits it (`Omit<AriaButtonProps, "onClick">`). `disabled` and `loading` are rejected by TypeScript.
- D11 and D12: baselines cannot be produced without Docker. Local Playwright runs were used only to check the mechanics (a deliberate padding change failed both themes, the reverted file passed) and the local snapshots were deleted.
- D16 React 18: the REACT=18 run fails in 9 test files (56 tests). The `react-dom/*` and `react/*` subpath aliases were added, but the externalised `@testing-library/react` and react-aria packages still resolve React 19 internals. Inlining them made it worse (`ReactCurrentDispatcher` is undefined). Open.
- D4.4 utilities: `PortalProvider` is not exported by react-aria-components 1.22.1 or react-aria 3.53.1 (checked in the installed packages). It is not re-exported. Owner decision needed (drop it from the list, or name the React Aria export that replaces it).
- D2 `design/psmc/tokens.css`: the artifact does not publish `tokens.css` (it is generated upstream but not in `project/`). The mirror keeps the existing file, listed in `SOURCE.json`. The parity test shows the generated tokens match it on every light and dark value.
- Mirror scope: `project/design-system.json` is mirrored too (it is a `project/` file), and so are `project/archived/` and `project/components/Cover/`, which are `project/` files that the task text does not list.
- Root `test` script builds the tokens package first (`test/index.test.ts` imports its `dist`).

### Verification status at the end of this apply run

- `bun run build`, `bun run typecheck`, `bun run lint`, `bun run test` (React 19, 138 tests) exit 0. `REACT=18 bun run test` exits 1 (see D16).
- `bun run build-storybook` exits 0. `actionlint` 1.7.12 passes on `.github/workflows/ci.yml`.
- Not run: `bun run test:visual:docker` (Docker not installed), `bun run test:visual` baselines (Docker only).

### Second apply run (owner decisions applied)

Owner decisions that revise the entries above, applied in this run. The entries above are kept as the record of the first run.

- React 19 only (D16): the `react-18` and `react-dom-18` aliases, the `REACT=18` switch in `vitest.config.ts` and in the CI workflow, and the React 18 check in the React version test are removed. The UI and icons packages declare `^19` peers. The reference capture (`tests/reference/capture.ts`) gets React 19 from a browser bundle built at capture time from `tests/reference/vendor.ts` (React 19 ships no UMD build). The 34 reference PNGs were recaptured with it and checked by eye (Button light).
- Biome replaces ESLint and Stylelint (D14). `packages/eslint-config` and the ESLint and Stylelint packages are removed. `packages/biome-config` (`@<owner>/psmc-biome-config`, Biome 2.6.9) holds the shared config, the GritQL plugins under `packages/biome-config/plugins/`, and fixture tests that run each rule through the Biome CLI (48 tests). The repository `biome.json` extends it and adds `biome/repo.biome.json`, the repository-only plugins (lengths, numeric opacity, `psmc-ui-` class prefix, `.is-*` classes), scoped to `packages/ui` and `packages/icons`. `bun run lint` is `biome check .`.
- Biome plugins from an extended config: they load and apply to the consumer, but only when the plugin entry sets `"resolutionKind": "config"`. Without it Biome resolves the relative path against the consumer and fails with "couldn't find the plugin file". Package-based plugins need `biome-manifest.json`, whose format is not documented in the Biome plugin page, so the shared config uses file plugins through `extends` instead. This is the answer to the owner's question: plugins from `extends` work with `resolutionKind: "config"`, and no fallback is needed.
- Biome GritQL findings used by the plugins: a declaration pattern (`$prop: $value`) does not match values that contain a function, so colour functions match the function nodes by name (`rgb($_)`, `rgba($_, $_, $_, $_)` and so on), while named colours, lengths and `drop-shadow` match declaration text with regex (`r"..."`, without look-around or capture groups). Class selectors match `CssClassSelector`. Biome's `preset` field replaces `recommended`, and the shared config sets `root: false`.
- Test-only rule relaxations in the repository config: `noNonNullAssertion`, `noExplicitAny` and `noRestrictedElements` (test fixtures use raw elements as focus-order neighbours). Source code is fixed instead. Documented ignores: `noTemplateCurlyInString` in the token generator (it emits JavaScript and TypeScript source) and `noArrayIndexKey` in Card (static lists, `ReactNode` items cannot be keys).
- TypeScript 7.0.2 is kept (root pin). `typescript-eslint` is gone, so the earlier refusal no longer applies. Typecheck, `bun run build` (Vite builds and declaration emit for every package) and the tests pass on 7.0.2. The earlier note "TypeScript 6.0.3 pinned" is superseded.
- Icons (D0b, owner revision): `packages/icons/src/index.ts` exports canonical Lucide names only. They are read from lucide-react's declaration file: entries that are exported under their own name, minus `@deprecated` declarations, `Icon`, `DynamicIcon`, `LucideProvider`, helpers, names ending in `Icon` and names starting with `Lucide`. Count for lucide-react 1.82.0: 2,105 names, not the "about 1,700" in the plan (1,700 was an estimate; the list is the derivation the plan describes). A test checks drift from lucide-react (order-insensitive, because Biome's organise-imports pass reorders specifiers). `icons.css` uses `svg.lucide { stroke-width: 1.75; }` as the owner decided. The one documented lint exception is the `lucide` class in the repository's class-prefix rule (`biome/plugins/css-class-prefix.grit`, which accepts `psmc-ui-*` and `lucide` only). The first run's attribute-selector workaround is removed.
- Packages/ui exports: one entry and one stylesheet per component (`./button` and `./button.css` and so on), generated from the folder list and checked by a test. `PortalProvider` is still not exported. The test helpers gain `renderInThemes` and `pressTab`.
- Not run in this run: `actionlint` (the release binary download was refused by the environment, so the CI workflow is not linted; only `bun install --frozen-lockfile` and a YAML read were possible). No git repository exists, so `git status` checks (task 1.1) cannot run. Resolved later: the owner installed `actionlint` 1.7.12 in `~/.local/bin` and `ci.yml` passes it (task 4.10); the owner created the git repository, and `git check-ignore` and `git ls-files` show the zip and build outputs are ignored and untracked (task 1.1).
- Pending text Button (D7, owner revision): the label sits in `span.psmc-ui-button__label` with a `useId` id, and Button passes `aria-labelledby` to it only when the consumer gave no `aria-label` or `aria-labelledby`, so consumer naming is unchanged. React Aria then appends the spinner's id. Test result: the name is "Save changes Loading" (accessible-name computation joins the two parts with a space). The spec's "Save changes Loading" is the comma notation for the same two parts, so no extra text was added to force a comma.
- Visual baselines (D11, D12): `tests/visual/docker.sh` runs in `mcr.microsoft.com/playwright:v1.65.1-noble` and needs `unzip` (added to the script and to the CI visual job), and it runs as root inside the container, so the script hands the repository back to the host user afterwards. The Placeholder baselines (light and dark) were generated in Docker. The same run also wrote baselines for the 29 component stories already in the Storybook build; those were deleted because they have not been reviewed against `tests/reference/` (the review gate of the parity requirement). Negative check: a deliberate `padding-left: 40px` on the placeholder text fails both themes in Docker (2,003 differing pixels each); after reverting, the Placeholder tests pass in Docker again. The whole suite therefore fails on the component stories until their baselines are generated and reviewed (tasks 5.x).


### Task group 5 run (actions, content and status components)

Recorded while completing tasks 5.1 to 5.6. Each entry states what changed from the earlier run and why.

- Link (spec "External link icon"): the `external` prop is removed. The 16px `arrow-up-right` icon now follows from `target="_blank"`, as the spec says, and `rel` is left to React Aria and the consumer. Link props are React Aria `LinkProps` unchanged.
- Card: `title` is required (content spec). The root is an `article`, and the head row holds the media beside the title and meta, followed by the description, points, tags and action, as in the reference preview.
- Separator: a vertical rule stretches to its row by default. Inside a React Aria `Toolbar` (`[role="toolbar"]`) it is `separator-vertical` (24px) high. A plain row of inline actions with no toolbar stretches, because the spec's "row of inline actions" case has no hook other than the toolbar role.
- LinkButton: `LinkButton.css` no longer resets `text-decoration`, which had removed the tertiary underline on hover. LinkButton has no reference preview in `design/psmc/components`.
- Button pending label and states: unchanged from the second run. Stories now cover every variant in default, hover, focus, disabled and pending, and sizes sm, md and lg (20 Button stories).
- Visual suite (D11): synthetic pointer events from a play function set `data-hovered`, but Chrome re-evaluates hover at the real pointer position once layout settles and clears it before the screenshot. Stories tagged `pointer-hover` therefore get a real pointer hover (`locator.hover()`) in `tests/visual/stories.spec.ts` before `toHaveScreenshot`. The play function still performs the interaction.
- Storybook frame helpers in `apps/storybook/.storybook/preview.css` (`psmc-ui-story-grid`, `psmc-ui-story-measure`, `psmc-ui-story-tight`, `psmc-ui-story-chips`) only lay out reference stories. They use tokens and add no component styling.
- Reference parity: `tests/reference/PARITY.md` records one entry per group 5 component. Hover and focus cells are not in the static reference stories (D11), and the reference captures have no Storybook grid background.
- Baselines for group 5 were generated only through `tests/visual/docker.sh` with `--grep` and `--update-snapshots`, after the stale baselines of these components were deleted. The unrelated Foundations placeholder baselines were not touched.

### Task group 6 run (overlay components)

Recorded while completing tasks 6.1 to 6.4. Each entry states what was built and where it departs from the written design.

- Gaps are margins from tokens, not React Aria offsets (D1). The Popover gap is `--psmc-ui-popover-offset` as a margin on the side facing the trigger (`data-placement`), and React Aria's `offset` is set to 0 (a consumer's `offset` still adds to it). The Tooltip gap is twice `--psmc-ui-tooltip-arrow` (10px, as in the reference) through `calc()`, with React Aria's offset left at 0. This keeps every length in the tokens, because React Aria's offset is a plain number.
- TooltipTrigger and DialogTrigger are re-exported unchanged from React Aria (`Tooltip/index.ts`, `Popover/index.ts`). Consumers cannot import react-aria-components (the consumer lint config forbids it), so the wrappers must come from psmc-ui.
- One Dialog for both overlays (`Modal/Modal.tsx`). The PSMC `Dialog` takes `title` (rendered in React Aria's title slot, so it is the accessible name) and `actions` (right-aligned row), both visual. Inside a `Modal` it adds the close IconButton (tertiary sm, Lucide `X`, `slot="close"`) unless the role is `alertdialog`. A Popover uses the same Dialog without the close button, because the close button depends on an internal modal context, not on a prop.
- Alert dialogs are not dismissable by default. The alert rule relies on React Aria's default (`isDismissable` unset). PSMC does not override `isDismissable`, so a consumer that sets it on an alert modal gets the outside-click close. Recorded as a gap, not worked around.
- Modal entry fades the scrim and the card surface from `transparent` and moves the card up by `--psmc-ui-space-2`, instead of animating `opacity`. The lint rule bans numeric opacity literals (including `0`) and the tokens have no zero opacity. Reduced motion keeps the fade and removes the move. The visual suite runs with reduced motion, so the entry itself is not captured in baselines.
- The IconButton spinner's accessible label is the fixed word "Loading" (the same default as Button's `pendingLabel`). IconButton adds no `pendingLabel` prop, because the spec adds only `label`.
- Stories: hover uses `delay={0}` on the Tooltip stories only (the React Aria delay is 1.5s by default), and keyboard focus opens the IconButton tooltip, so the IconButton focus stories show it. The Storybook helpers `.psmc-ui-story-grid > span` (caption labels) and `.psmc-ui-story-room-top` (room above a reference row) only lay out reference stories.
- Verification: the flip above a bottom-edge trigger and the 6px gap are checked in `tests/visual/overlays.spec.ts`, run by the same Docker pass (the Playwright `testMatch` now covers `overlays.spec.ts`).

### Visual flake (IconButton hover) and the pointer-hover harness

Recorded while fixing the flaky "Actions/IconButton / Tertiary Hover (dark)" screenshot. The cause had two parts, both in the visual path:
- React Aria opens a hover tooltip only after its 1.5s delay (react-stately `TOOLTIP_DELAY`), and the screenshot was taken without waiting for it, so the tooltip was in some captures and not in others.
- The synthetic hover of a play function is cleared by Chrome once layout settles, and the real pointer placed by the harness did not always reopen the tooltip (React Aria's warm-up and delay state differ between runs). A play-function wait for the tooltip therefore timed out, so the play cannot make the state deterministic.

Fix (design.md D11, D12): the hover stories tagged `tooltip-open` (the IconButton hover stories) are documented with their tooltip, as a real hover shows it. In `tests/visual/stories.spec.ts`, a pointer-hover story hovers the element its play function marked with `data-pointer-target` (or its first button or link), and it counts as ready when any `data-hovered` element exists. A `tooltip-open` story also waits for the tooltip to be visible. If the tooltip has not opened within 2.5s, the pointer leaves and enters again, which starts React Aria's delay afresh. The `Forms` hover stories use the same marker. Only the affected baselines were regenerated (the six IconButton hover stories in both themes). Three consecutive full Docker runs passed before group 7 (169 tests each), and again after group 7 (273 tests each, 0 flaky, 0 retries).

Playwright's `--update-snapshots` rewrites a snapshot only when it fails the comparison. A change smaller than the tolerance (`maxDiffPixelRatio` 0.001, about 1,000 pixels) leaves the old image in place and the test still passes, so a baseline that should change must be deleted first. This was seen with the Checkbox disabled labels and is the way the group 7 baselines were regenerated.

### Task group 7 run (form components)

Recorded while completing tasks 7.1 to 7.6. Each entry states what was built and where it departs from the written design.

- Shared field parts live in `packages/ui/src/shared/field/` (`FieldParts.tsx`, `field.css`, `contrast.ts`). That folder is lowercase, so the component coverage check does not treat it as a component, and it is not exported from the root. `FieldLabel` renders the React Aria `Label` with the lowercase "(optional)" after a space in the label text (inside a span, the space is dropped by the accessible name computation in jsdom). `FieldDescription` is `Text slot="description"`. `FieldError` wraps React Aria `FieldError` with the 16px `TriangleExclamationPoint`, and its message is a string or a function of the validation result, falling back to React Aria's validation errors (which carry server errors from `validationErrors`).
- The contrast test in `packages/tokens/test/contrast.test.ts` now globs `packages/ui/src/**/contrast.ts`, so the shared field pairs are checked too.
- The PSMC props on fields are visual: `label`, `description`, `errorMessage`, `isOptional`, `placeholder`, `prefix`, `suffix` (TextField and TextArea), `rows` (TextArea), and `orientation` on CheckboxGroup. RAC 1.22.1 `CheckboxGroup` has no orientation prop, so the PSMC layout modifier (`psmc-ui-checkbox-group--horizontal`) is the only layout hook there. RadioGroup uses React Aria's own `orientation` and its `data-orientation`.
- The field control is a React Aria `Group` around the input (TextField), so hover, focus, invalid and disabled apply to the whole box with its prefix and suffix. The TextArea is the control box itself. The control styling is the shared `.psmc-ui-field-control`, with states from `data-hovered`, `data-focus-within` or `data-focused`, `data-focus-visible`, `data-invalid` and `data-disabled`.
- Folders: `TextField/` exports TextField and TextArea, `Checkbox/` exports Checkbox and CheckboxGroup, `RadioGroup/` exports RadioGroup and Radio, `Switch/`, `Form/` and `Fieldset/`. Each has the four files, `contrast.ts` and `index.ts`, and each has an entry and stylesheet in `package.json`.
- `build-css.ts` now inlines component stylesheets (it copied them before), so a component CSS may `@import` the shared field CSS. A file is inlined once per output, so `styles.css` holds the field rules once.
- `Form` passes the React Aria `FormProps` unchanged. Its `className` is a plain string in RAC 1.22.1, so it is joined directly and not through `composeRenderProps`. It adds no validation, error collection or focus logic, and no error summary (D9). `title` renders as an h3 in a header, `intro` as a paragraph, `variant` picks `plain` or `card`, and `actions` form the bottom row.
- Radio does not accept `defaultSelected` (it belongs to the group), so stories set the group's `defaultValue`.
- The Switch thumb is styled from the row's React Aria `data-selected` and `data-disabled`. psmc-ui sets no state attribute of its own.
- `tests/visual/forms.spec.ts` (Playwright, run by the same Docker pass) checks what jsdom cannot resolve: the Switch thumb's computed `transition` with reduced motion emulated (`none`) and allowed (`transform`), the TextArea's `resize: vertical` and 112px minimum, the Checkbox focus ring on the 20px box only, and the horizontal RadioGroup's 24px column gap in one row. `testMatch` in `tests/visual/playwright.config.ts` now includes `forms.spec.ts`.
- Reference captures and accepted differences are recorded in `tests/reference/PARITY.md` (TextField, Checkbox, RadioGroup, Switch, Form, Fieldset). The Switch dark track difference is a reference-side question for the owner: the captured off track is a light grey that matches no token, while the README and the spec say `surface-raised`.
- Baselines created for group 7: TextField 34, Checkbox 26, RadioGroup 16, Switch 14, Form 8, Fieldset 2 (100 in total, counted per theme).

### Tooltip hover flake (step 0 follow-up) and task group 8 run

Step 0. `Overlays/Tooltip / Hover` was the only hover story that shows a tooltip without the `tooltip-open` tag (the IconButton hovers already had it). The tag is added, and the two Tooltip hover baselines were deleted and regenerated in Docker with `--grep`. Checked: `--repeat-each=10` over the Tooltip and IconButton stories (46 tests) gave 460 passed, 0 failed, 0 flaky. Three full Docker runs in a row gave 274 passed each, 0 failed, 0 flaky.

Task group 8 (choice and navigation):
- Select: the PSMC `Select` renders the React Aria trigger and the `ListBox` itself, so consumers pass `SelectItem` and `SelectSection` as children (thin wrappers that add the check, the option classes and the overline heading). `SelectSection` takes `title` (visual) and renders React Aria's `Header`, which names the group. The list is the PSMC `Popover` surface with `--trigger-width` as its width and `listbox-max-height` on the surface (padding included), so the scroll sits on the surface.
- Select chevron: the rotation to 180 degrees while open is kept, and the transition is removed under reduced motion. The task text says "no rotation under reduced motion", but the Select spec's open scenario requires the chevron to point up, and library-conventions says chevron rotation does not animate. Owner decision needed if the rotation itself must not change under reduced motion.
- Select `Reference` story: the middle select is opened by a click in the play function, not with `isOpen`, because React Aria moves focus into the list on open and `isOpen` then draws a keyboard ring that the preview does not show.
- Storybook helper `.psmc-ui-story-width-md` (640px from the `modal-md` token) for the Tabs reference width.
- Tabs: the four React Aria parts with PSMC classes only. No deviation.
- Baselines: Select 18 (9 stories in both themes), Tabs 8 (4 stories in both themes). Parity entries in `tests/reference/PARITY.md`.

### Task group 9 run (Storybook Foundations and deployment)

Recorded while completing tasks 9.1 and 9.2. Each entry states what was built and where it departs from the written plan.

- Foundations (9.1): `apps/storybook/src/foundations/` holds `data.ts`, a pure extraction module with no React and no file access, `data.test.ts`, `foundations.css` (tokens only) and `Foundations.stories.tsx`. The stories import `design/psmc/tokens.json` and `packages/icons/README.md?raw` at build time. Stories: Colours (light and dark columns side by side, each with `data-theme`, usage notes), Type scale (the 16 styles, font stacks), Spacing, radius, size, stroke and opacity (one table per family, discovered from the file, with a sample), Grid background (the `grid-*` tokens), Reference icons (the README mapping rendered with the Lucide components) and Icon gallery (every icon export, tagged `visual-skip`).
- Dummy tokens: `data.test.ts` adds a dummy spacing token, a dummy colour, and a brand-new `motion` family to a copy of the reference file and checks that the extraction returns them with no edit to the data code or the stories. The tests read `tokens.json` directly from disk, so the reference file is never written.
- Deviation: the reference icon mapping is read from the README table of `packages/icons`, the same table its test checks, so the icons API gains no export. The icon gallery is excluded from the Playwright suite (`visual-skip` filter in `tests/visual/stories.spec.ts`), because the full Lucide set is too tall for one screenshot. It stays in Storybook.
- Deviation: the placeholder story (`apps/storybook/src/Placeholder.stories.tsx`) and its two baselines are removed. The Foundations stories replace it.
- `apps/storybook` gains the `@<owner>/psmc-icons` workspace devDependency (for the icon gallery); `bun.lock` is updated.
- Deployment (9.2): `.github/workflows/pages.yml` runs on push to `main` (and `workflow_dispatch`). The build job runs `bun run build`, then `bun run build-storybook` with `PSMC_STORYBOOK_BASE=/${{ github.event.repository.name }}/` (so `/psmc-ui/` here), and uploads `apps/storybook/storybook-static` with `actions/upload-pages-artifact`. The deploy job has `pages: write` and `id-token: write`, the `github-pages` environment, and `actions/deploy-pages`. The top-level permissions are `contents: read`.
- Deviation: the Storybook CLI has no `--base` option. `apps/storybook/.storybook/main.ts` reads `PSMC_STORYBOOK_BASE` and sets it as the Vite `base` in `viteFinal`. Unset, the build is served from the root, as before.
- Base path check: the build with `PSMC_STORYBOOK_BASE=/psmc-ui/` was served under `/psmc-ui/` only, in Chromium. `iframe.html` loads its scripts from `/psmc-ui/assets/...`, the manager loads its relative `sb-manager/` and `sb-addons/` files, and the Foundations reference-icons story renders its table. No request failed, and no request fell outside the prefix. The default build (no base) was checked the same way at the root, with the same result.
- Accessibility: no script runs the Storybook test runner in this repository, so the addon's `test: "error"` gate is not exercised by `bun run`. For this group, axe-core 4.14.1 was run in local Chromium over the six Foundations stories in both themes: no violations. This was a mechanical check, not a baseline.
- Verification (run after the last change):
  - `bun run lint` exit 0 (200 files checked, no fixes applied).
  - `bun run typecheck` exit 0.
  - `bun run test` exit 0: 33 test files, 312 tests passed (7 of them in `apps/storybook/src/foundations/data.test.ts`).
  - `bun run build` exit 0. `bun run build-storybook` exit 0 (default, no base path).
  - `~/.local/bin/actionlint` exit 0 on every workflow (`.github/workflows/*.yml`, including `pages.yml`).
  - Docker baselines (`tests/visual/docker.sh --grep Foundations --update-snapshots`): 10 Foundations baselines written (5 stories in light and dark, `foundations--colours`, `foundations--type-scale`, `foundations--value-family-tables`, `foundations--grid-background`, `foundations--reference-icons`). The captures were reviewed by eye: the colour table shows both themes, and the icons render with their Lucide names.
  - Full Docker visual suite (`tests/visual/docker.sh`), run twice: each run 308 passed, 0 failed, 0 flaky, exit 0.
- Group 9 review fix (lead): the Sample column of the token tables was empty because the sample shapes were inline spans, which ignore width and height. They are now `display: block`. Bars are capped at `field-width` so long sizes such as `card-max-width` no longer push the usage column out of the table, and token names no longer wrap. Foundations baselines were regenerated in Docker and reviewed.
- Storybook accessibility (owner decision after group 9): the addon is not enforced. `preview.tsx` sets `a11y: { test: "todo" }`, so violations show in the a11y panel only, and the storybook spec says so. The accessibility gate stays the axe check in each component's tests.

### Task group 10 run (distribution)

Recorded while completing tasks 10.1 to 10.3. Each entry states what was built and where it departs from the written plan.

What was built:
- Changesets 3.0.3, pinned exactly as a root dev dependency. 3.1.0 was published on 2026-11-27, which is less than two weeks before this run, so the newest release older than two weeks was used. `.changeset/README.md` and `.changeset/config.json` are the defaults of `changeset init` with `access: public`, `updateInternalDependencies: patch`, `baseBranch: main`, `commit: false` and no `$schema` line. `changeset init` is interactive and cannot run non-interactively here, so the files were written from the package's own default template. No sample changeset is left in the repository.
- The four publishable packages (`@<owner>/psmc-tokens`, `psmc-ui`, `psmc-icons`, `psmc-biome-config`) are at `0.1.0` with `publishConfig` (registry `https://npm.pkg.github.com`, access public). The two private packages were already private.
- `.github/workflows/release.yml`: `changesets/action@v1` with `version: bunx changeset version` and `publish: bunx changeset publish`, permissions `contents: write`, `packages: write`, `pull-requests: write`. Before the action runs, the job builds the packages and writes the GitHub Packages registry and `${NODE_AUTH_TOKEN}` (set from `GITHUB_TOKEN`) to the runner's user `.npmrc`. It is written there, not to a repository file, because npm reads a project `.npmrc` only from the package directory, and the token stays in the environment.
- The root `README.md`: packages, consumer install (`.npmrc`, classic PAT with `read:packages`, CI secret), usage (`styles.css`, `data-theme`, `onPress`), consumer Biome config, a table of the root scripts, the existing Design source section, releases, and the owner setup checklist.

Deviations:
- Task 10.1 dry run: done on a scratch copy of the repository (node_modules, dist, storybook-static and test-results excluded), not on a branch, as the group instructions asked. The copy was deleted afterwards.
- Internal dependencies of `psmc-ui` changed from `workspace:*` to exact pins (`"0.1.0"`) on `psmc-tokens` and `psmc-icons`. Reasons, all checked in the dry run: (1) Changesets bumps a dependent only when the new version falls outside its range, so `^0.1.0` would not bump ui on a tokens patch (0.1.1 satisfies `^0.1.0`); an exact pin does. (2) `changeset publish` uses `npm publish` for a Bun repository (`getPublishTool` falls back to npm), and npm publishes a literal `workspace:*` range, which consumers cannot install. With the exact pin, the sample changeset on tokens bumped ui from 0.1.0 to 0.1.1, rewrote its tokens range to `0.1.1`, and left icons untouched; `npm pack` of the bumped ui lists `@<owner>/psmc-tokens` at `0.1.1`. Exact pins mean a tokens release always comes with a matching ui release, which is what the coupling needs.
- `bun.lock` workspace entries: `bun install` does not rewrite the `version` or dependency specifier of a workspace entry, and `bun pm pack` reads those values from the lock. The four workspace `version` lines and the two ui dependency lines were therefore edited by hand to match package.json. Regenerating the lock from scratch was rejected because it moved unrelated transitive pins. `bun install --frozen-lockfile` passes. The release flow relies on package.json, not on the lock, for the published ranges, so a later `changeset version` is safe (checked in the dry run: a frozen install still passed after the version bump).
- Bug found and fixed in `packages/ui/vite.config.ts`: Rollup dropped the re-export-only `src/<Name>/index.ts` modules from the output, so `dist/<Name>/index.js` was missing and every `./<component>` subpath export pointed at a file that did not exist. Each component folder's `index.ts` is now a build entry (`componentEntries`, exported from the config). `packages/ui/test/exports.test.ts` has a test for the entry list. All 19 component entries and the root entry now import from the built `dist`.
- Build order: `typecheck`, `test` and `build-storybook` import the packages through their built `dist` folders, so they fail on a clean checkout until `bun run build` has run. The spec's clean-checkout scenario already puts build first, so `ci.yml` (check job and visual job) now runs `bun run build` right after the install, and `tests/visual/docker.sh` runs it before `build-storybook`. The root `test` script is unchanged (it still builds the tokens package first).
- The README lists `bunx changeset` (interactive) and `bunx changeset status`. Only `bunx changeset --help` was run, because the interactive command cannot run non-interactively here. `bunx changeset status` exits 1 in this repository right now, because the uncommitted work changes packages without a changeset; the README says so.
- The first release (0.1.0) is expected to publish without a changeset, because the version is not yet on the registry. This is the Changesets behaviour for unpublished versions, but it was not run against the registry.

Verification (final run, after the last change):
- `bun install --frozen-lockfile` exit 0. `bun run build` exit 0. `bun run lint` exit 0 (203 files checked). `bun run typecheck` exit 0. `bun run test` exit 0 (33 files, 313 tests). `bun run build-storybook` exit 0. `~/.local/bin/actionlint .github/workflows/*.yml` exit 0 (`ci.yml`, `pages.yml`, `release.yml`).
- Clean-copy sequence (dist excluded, then install, build, lint, typecheck, test, build-storybook in the README order): every step exit 0, 313 tests.
- `bun run test:visual:docker` exit 0: 308 passed, 0 failed, 0 flaky. `bun run test:visual` on the host: 306 passed, 2 failed (`Foundations / Type scale`, light and dark). The host renders the fonts differently from the pinned container, so the host run is documented as debugging only and Docker is the gate.
- `bun run --filter '@<owner>/psmc-storybook' dev` starts Storybook and reports "Storybook ready" on port 6006 (stopped after 40 seconds).
- Packed tarballs (`bun pm pack` into a scratch folder, nothing written to the repository): every `exports`, `main` and `types` target exists in each tarball. `psmc-ui` 0.1.0: 124 files, 62 declaration files, 20 CSS files (`styles.css` plus 19 component stylesheets), `dist/<Name>/index.js` for all 19 components, no `*.test.*`, `*.stories.*` or fixture files. `psmc-tokens`: 7 files (`tokens.css`, `typography.css`, `fonts.css`, `grid.css`, `index.js`, `index.d.ts`, `package.json`). `psmc-icons`: 5 files (`dist/index.js`, `dist/index.d.ts`, `icons.css`, `README.md`, `package.json`). `psmc-biome-config`: 11 files (`biome.json` and nine `.grit` plugins). The `@<owner>` placeholder is still in all four packages, as the distribution spec requires.
- README commands: install, lint, typecheck, test, build, build-storybook, dev (timed), `bunx changeset --help`, `bunx changeset status` (exit 1, explained above), `bun run test:visual:docker` and `bun run test:visual` all ran. The owner-setup replace command was run on a scratch copy only: no placeholder was left outside `openspec/`, `design/` had no hits, the frozen install passed, and the tests passed after a build. The README TSX example type-checks against the sources. Publishing, `bun add` from the registry, the consumer `.npmrc` with a real token and the GitHub settings were not run (they need the owner, a token or the registry).

Open items:
- `packages/ui` and `packages/biome-config` list `README.md` in `files`, but neither package has one, so their npm pages have no README. Harmless, left as is.
- The ui declaration output includes `contrast.d.ts` files. They are type-only declarations of the test pairs and do not affect consumers.
- `psmc-openspec-prompt.md` and the openspec documents also contain the `<owner>` placeholder, which is expected, and the owner's replace command rewrites them too.

### Task group 11 run (agent kit)

Recorded while completing tasks 11.1 to 11.3. Files: `agent/skills/psmc-design-system/SKILL.md`, `agent/CLAUDE.md.snippet`, `agent/README.md`, `agent/skill.test.ts` (inventory sync, frontmatter, icon mapping), `agent/kit.test.ts` (snippet length and content, README coverage, no em dashes in `agent/`). `tsconfig.json` now includes `agent/**/*.ts`, so the root typecheck covers the agent tests.

What was built:
- The skill has the frontmatter `name: psmc-design-system` and a description that triggers on any React UI work. Its sections are setup, the inventory, component choice, forms, icons (the reference mapping, 30 rows, identical to `packages/icons/README.md`), tokens and theme, tone, props, the missing-component rule and the Biome config. The UI text is English. It states that the design READMEs' prototype API (`onClick`, `href` on Button, `loading`, `Icon name`) is superseded.
- The inventory is a fenced block labelled `psmc-inventory` with one row per component export, its subpath entry and its key props. Components are the value exports of `packages/ui/src/index.ts`. Types never count (they are erased at runtime). The six React Aria utilities (`FocusRing`, `FocusScope`, `VisuallyHidden`, `I18nProvider`, `Virtualizer`, `Group`) are excluded and listed in the test. Thirty components are counted, including compound parts (`Tab`, `Radio`, `SelectItem`, `Dialog`, `TooltipTrigger`, `DialogTrigger`).
- `skill.test.ts` checks that the inventory lists every component export, that it lists no name the package does not export, that it has no duplicates, and that each row's subpath is in `packages/ui/package.json` and its folder exports the same component.

Verification (11.2):
- A temporary `export { Button as Menu }` appended to `packages/ui/src/index.ts`: the test failed with `expected [ 'Menu' ] to deeply equal []`. The file was restored byte for byte (`cmp`).
- A temporary `Menu` row added to the inventory table: two tests failed (`lists no component that the UI package does not export`, and the subpath test with `Menu: ./menu is not in packages/ui/package.json exports`). The file was restored (`cmp`).
- Real tree: `agent/skill.test.ts` 8 of 8 pass.

Verification (11.3):
- Snippet: 11 lines, within 10 to 15. A temporary 5-line addition (16 lines) failed the test, and the file was restored (`cmp`). The snippet names the `psmc-design-system` skill, forbids importing React Aria or other UI kits in app code, and states the missing-component rule.
- Install in a temp HOME (`$HOME` set to a directory under the scratchpad, which was deleted afterwards): `cp -R agent/skills/psmc-design-system "$HOME/.claude/skills/"` produced `$HOME/.claude/skills/psmc-design-system/SKILL.md`, byte-identical to the source. The snippet was appended to the temp `~/.claude/CLAUDE.md` (11 lines). The real `~/.claude` was not touched.
- The README's `rm -rf` line before the copy was not run, because a fresh temp HOME has nothing to remove and the sandbox refused that removal. The README keeps the line for re-installs.
- The frontmatter parses with `Bun.YAML.parse` into `name` and `description`.
- The React Aria MCP command was taken from the `@react-aria/mcp@1.2.1` package README (Claude Code section) and the `claude mcp add --scope user` flag from `claude mcp add --help`. It was not run, because it would change the real Claude Code configuration.
- The GitHub Packages `.npmrc` block is the one from the root README. It was not tested against the registry (no token).

Deviations and decisions:
- The skill's missing-component rule says to compose the missing component inside psmc-ui, not in app code. The spec's wording ("the agent composes one from psmc-ui and React Aria Components") would conflict with the lint rule that forbids React Aria imports in app code, so the composition happens in the library.
- The RadioGroup and Select threshold is written as "six options or fewer" (the RadioGroup README's "above 6 options, use Select"). The Select README says 5 to 15 options, so the design notes disagree. The owner should confirm.
- The skill refers to Phase 2 and 3 components as not shipped, and the consumer lint messages for `DateField` and `Slider` point to components that do not exist yet. The skill tells agents to follow the missing-component rule for them.
- `Popover` has no `isOpen` prop in the skill, because it is opened through its `DialogTrigger`.

Open items:
- The React Aria MCP server is referenced as `@latest`, which is unpinned. Pin it when the owner decides on a version policy.
- `packages/ui` does not depend on the `agent/` kit. The skill's prop names are checked against the component types by reading them, not by a type test. A future change could derive the props table from the types.
- Group 11 review (lead): every prop and import listed in the skill inventory was type-checked against the real components in a scratch file (no errors; a negative control with `loading` on Button was rejected). The RadioGroup/Select rule now follows both READMEs: RadioGroup below 5 options and never above 6, Select for 5 to 15, ComboBox above 15 or with search. The blank line after the opening frontmatter fence was removed. The stale comment in `packages/ui/src/index.ts` claiming PortalProvider does not exist was corrected (it exists as `UNSAFE_PortalProvider` and is not re-exported by owner decision).
- Biome 2.6.9 formats Markdown and inserts a blank line after the opening frontmatter fence of SKILL.md. Skill files are excluded from Biome (`!agent/skills/**/SKILL.md` in the root config) so the frontmatter stays in the standard form; the agent tests still parse and check the file.

### Task group 12 run (example app)

Recorded while completing tasks 12.1 and 12.2. Files: `examples/vite-app/package.json`, `tsconfig.json`, `biome.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/app.css`, `src/vite-env.d.ts`, `src/App.test.tsx`, `src/setup.test.ts`. The placeholder `src/index.ts` was removed. `bun.lock` gained the `examples/vite-app` workspace block only.

What was built:
- The app imports only from `@<owner>/psmc-ui` and `@<owner>/psmc-icons` (the icon package is declared but not used, because the app needs no icon). It renders a Form (`validationBehavior="aria"`) with a required TextField, a required Select, a Checkbox and a primary submit Button; a tertiary Button that opens a Modal (Dialog with a close button); Tabs with three TabPanels; and a `Switch` labelled "Dark theme" that sets `data-theme` on `<html>`. After a submit, a status line shows the submitted values.
- Setup is three lines: the styles import in `src/main.tsx`, `data-theme="light"` on `<html>` in `index.html`, and the `extends` entry in `biome.json`. `src/setup.test.ts` reads those files and asserts that each line appears exactly once and that the total stays under 10. `src/main.tsx` holds only the imports and the render call.
- Dependencies follow the group 10 strategy: exact pins `0.1.0` on `@<owner>/psmc-ui`, `@<owner>/psmc-icons` and `@<owner>/psmc-biome-config`. `react` and `react-dom` are pinned to `19.3.1` and `vite` to `8.4.0`, the same exact versions as the root. Bun links the three workspace packages (checked under `examples/vite-app/node_modules/@<owner>/`). The lock diff for this group is the `examples/vite-app` block only, with no new package entries. The rest of the diff against HEAD is the uncommitted group 10 work.
- Vite runs without `@vitejs/plugin-react`: TSX uses the `react-jsx` setting from `tsconfig.base.json`, so no extra dependency was added.
- The example is private. Changesets dry run on a scratch copy with a sample patch changeset on `@<owner>/psmc-ui`: `changeset version` exits 0, ui goes to 0.1.1, and the example's `@<owner>/psmc-ui` range is rewritten to `0.1.1`. The example's own version stays `0.0.0`, and `changeset publish` skips private packages. The scratch copy was deleted.

Deviations:
- `examples/vite-app/biome.json` has `"root": false`, `extends` and a `files.includes` entry that ignores `dist` and `node_modules`. The spec says the file extends only the shared config. The extra entry is needed because a nested Biome config does not inherit the root `!**/dist` ignore, so the root lint reported 3794 errors on the built bundle. The entry changes which files are checked, not any rule.
- `src/vite-env.d.ts` (`/// <reference types="vite/client" />`) is needed because TypeScript 7 requires declarations for CSS side-effect imports (TS2882).
- The root Biome overrides for `**/*.test.{ts,tsx}` (`noNonNullAssertion`, `noExplicitAny` and `noRestrictedElements` off) also apply to the example tests. The example tests do not rely on them. A consumer-only run, with a temporary root config that holds only the `extends` entry and the `dist` ignore, reports no diagnostics for the example sources, so the consumer rules pass without the repo overrides.
- `bun run build` prints 26 `MODULE_LEVEL_DIRECTIVE` warnings. Each psmc-ui entry starts with a `'use client'` banner (D5), and the lucide-react modules that psmc-icons re-exports carry their own. Bundling keeps the directives only as warnings. The build exits 0. The fix belongs in the packaging of psmc-ui and psmc-icons (for example, removing the banner for Vite consumers), so it is left open.

Verification (final run, after the last change):
- `bun run lint` exit 0 (213 files checked, no diagnostics).
- `bun run typecheck` exit 0 (tokens, ui, icons, storybook and example).
- `bun run build` exit 0 (tokens, icons, ui, example app built).
- `bun run test` exit 0 (37 files, 334 tests). The example contributes `App.test.tsx` (3 tests: submit shows the values, Escape closes the Modal, the theme switch flips `data-theme`) and `setup.test.ts` (2 tests).
- `bun run build-storybook` exit 0.
- `bun install --frozen-lockfile` exit 0 with no lockfile change.
- Negative lint check: a temporary `import { Button } from "react-aria-components";` at the top of `examples/vite-app/src/App.tsx` made `bun run lint` exit 1 with `lint/style/noRestrictedImports` at `examples/vite-app/src/App.tsx:1:24`, and the message "Import this from @<owner>/psmc-ui instead. psmc-ui wraps React Aria Components with the PSMC styling and keeps their props and behaviour.". The file was restored and checked with `cmp` (identical).
- `changeset status` exits 1 because the uncommitted group 10 work changes packages without a changeset (the state group 10 recorded). The message does not mention the example.

Open items:
- The 26 `use client` build warnings (see deviations).
- The example has no visual baseline. The Storybook visual suite does not cover it.
- Group 12 review (lead): the example Form used `validationBehavior="aria"`, which shows errors but lets an invalid form submit. It now uses React Aria's default (native), which blocks the submit and focuses the first invalid field, as the forms spec and the skill describe. A test covers the blocked submit. The `MODULE_LEVEL_DIRECTIVE` warnings in the example build come from the `'use client'` banners (D5) and are expected for a Vite consumer; the build exits 0.

### Task group 13 run (integration checks)

Recorded while completing tasks 13.1 to 13.4. Scratch work lives outside the repository. The only repository changes are the parity test and the PARITY.md entries.

- 13.1 (clean copy): every file from `git ls-files --cached --others --exclude-standard` was copied into a scratch folder (720 files). Four tracked paths are deleted in the working tree (two Placeholder baselines, the Placeholder story and the example's old `src/index.ts`) and were skipped. In that copy, in README and CI order: `bun install --frozen-lockfile` (538 packages), `bun run build` (exit 0, 26 `MODULE_LEVEL_DIRECTIVE` warnings, see group 12), `bun run typecheck`, `bun run lint` (214 files, no fixes), `bun run test` (38 files, 337 tests, including the two parity tests of 13.4), `bun run build-storybook`, and `bun run test:visual:docker` (308 passed, 0 failed, 0 flaky). `docker.sh` mounts its own repository root, so the container ran on the copy. The real repository's snapshot folder was unchanged afterwards.
- 13.2: the contrast test globs 21 `contrast.ts` files (`packages/ui/src`, including `shared/field`) and declares 66 pairs (36 text, 27 non-text, 3 large text) in both themes. It passes. A negative control in the copy (a `brand` text pair on `surface`) failed and named the pair, the theme and the ratio (4.11:1 light, 3.44:1 dark). The CSS scan covered 26 built stylesheets (tokens, ui, icons, the example's build). Result: 0 `box-shadow`, 0 `drop-shadow`, 0 `prefers-color-scheme`, 15 `prefers-reduced-motion` (allowed), 880 class selectors, all `psmc-ui-` except `lucide` (3 hits, all the `svg.lucide` exception in `icons.css` and its inlined copies). The scan was a scripted one-off outside the repository, checked against a fixture with known findings.
- 13.3 (fresh consumer): `bun pm pack` on the four packages (tokens 4.3 KB, icons 11 KB, ui 26.7 KB, biome-config 2.7 KB), taken from a scratch copy in which `<owner>` was replaced by a test owner in all tracked files, as the distribution spec's owner step does. The repository keeps the placeholder. The consumer is a Vite 8.4.0 and React 19.3.1 app with `file:` tarballs in place of the registry. Its `.npmrc` is the README pattern, and `overrides` pin tokens and icons to the tarballs. Bun installed 38 packages from the tarballs (whether Bun also contacted the registry for the scoped lines was not checked). The bundle results are in the table below. The skill was copied into a temp HOME's `.claude/skills`, and the snippet (11 lines) was appended to the app's `CLAUDE.md`. `tsc` passes on the app against the packed declarations once `@types/react`, `@types/react-dom` and the `vite/client` types (which a Vite template provides) are present.

  | Variant | Entry | JS (bytes) | Select, ListBox, Popover, Modal, Dialog strings | CSS (bytes) |
  | --- | --- | --- | --- | --- |
  | A | root `Button`, `styles.css` | 262,063 (82 KB gzip) | none | 41,014 |
  | A2 | root `Button`, tokens, typography, `button.css` | 262,063 | none | 13,893 (no other component class) |
  | B | `/button` subpath, `styles.css` | 262,077 | none | 41,014 |
  | C (control) | root `Button`, `Select`, `Modal` | 417,538 | present (`psmc-ui-select`, `psmc-ui-modal`, `react-aria-Select`, `react-aria-Modal`, `ListBox`, `ModalOverlay`) | 41,014 |

  The root import tree-shakes, so the `/button` subpath was not needed. JS holds only Button code, plus React Aria's `ProgressBar` for the pending spinner. The CSS is not tree-shaken: `styles.css` carries every component's rules, which is what the README's single import implies. The per-component stylesheets are the lighter option.
- 13.4 (parity): each Docker baseline (`Reference` story) was stacked above its reference capture for both themes and viewed. Every Phase 1 component has an entry in `tests/reference/PARITY.md`. `packages/ui/test/parity.test.ts` fails when a component folder has no entry, and a fixture shows the failure names the folder. One deviation was new: the Separator `Reference` story's text takes the browser default colour, not the `ink-muted` of the preview's `.psmc-prose` (accepted, recorded in the Separator entry, baseline unchanged). The other differences seen in the review were already recorded (Switch dark track, Select check, Form error summary, Modal scrim, Popover width, Tooltip triggers, RadioGroup invalid borders, Link paragraph, TextField grip, and the hover and focus cells that the Reference stories omit).
- No defect was fixed in this group. Open items: the 26 build warnings (group 12), whether the consumer `overrides` are needed (not tested without them), and the `styles.css` size noted above.
- Group 13 review (lead), visual gate: the screenshot tolerance `maxDiffPixelRatio: 0.001` (1,024 pixels on 1280x800) and the default per-pixel threshold (0.2) let real changes pass. A Button baseline without its end arrow still matched a story that renders the arrow, and text colour changes went unnoticed. `tests/visual/playwright.config.ts` now uses `maxDiffPixels: 0` and `threshold: 0.05`. Docker rendering is deterministic: three full runs in a row passed 308 of 308. A negative control (Separator prose colour reverted) failed both Separator Reference baselines.
- Group 13 review (lead), story page colours: Storybook set no default text or page colour, so story text without a colour class used the browser default and stories without the grid frame sat on white. `preview.css` now gives `body` `ink` text on `surface`, as an app would, and the Separator Reference story uses `ink-muted` prose like the preview (the PARITY.md deviation is resolved). All baselines were rewritten in Docker: 71 changed (stories without the grid frame, text colours, and stale baselines the loose tolerance had hidden, such as the Button end arrow). A sample was reviewed by eye (Button, TextField, Separator, Form, Tooltip, Link dark, Card).
- README: notes that a TypeScript app needs Vite's client types for the CSS import (TS2882, found in 13.3), and shows the per-component stylesheet imports for apps that should not ship every component's CSS.
- Owner setup (after group 13): the repository is `Fyloup/psmc-ui`, so `<owner>` was replaced with `fyloup` in 49 files (everything except `openspec/`, `design/` and the prompt files); all gates and the Docker suite pass on the renamed scope. The README checklist now lists only the GitHub steps left, in order: enable Pages from Actions, allow workflows to write and create pull requests, push to `main`, check package visibility. The React Aria MCP server is pinned to `@react-aria/mcp@1.2.1`.
- Verification follow-up (lead): a `LongList` Select story (15 options, open) was added for the "Long list scrolls" scenario, and it exposed a bug. React Aria's Popover sets an inline `max-height` (the room left in the viewport), which overrode the stylesheet's `listbox-max-height` cap on the popover, so a 15-option list grew to about 645px. The cap now sits on the ListBox (`listbox-max-height` minus the surface padding and border), which scrolls, and the popover is a flex column so the list also shrinks in a short viewport. The other open Select baselines changed by text anti-aliasing only (the list is now a scroll container) and were regenerated in Docker.
- Visual tolerance, revised: pixel-exact comparison (`maxDiffPixels: 0`) proved flaky over repeated runs (2 to 3 scattered pixels on some Button stories, up to 118 on the 4,000px Foundations token page). Component stories now allow 10 pixels; Foundations stories allow 500 (their content is checked by the data tests). Ten pixels still fails a missing icon or a text colour change (the Separator colour control differed by more than 1,100 pixels). Foundations passed 100 of 100 under `--repeat-each=10`, and the full suite passed 310 of 310 three times in a row.
- The four `const` arrow-function declarations found by the verification (`packages/ui/test/helpers.tsx`, `packages/tokens/scripts/build.ts` twice, `packages/biome-config/test/biome-config.test.ts`) are now `function` declarations, per the owner's style rule.
- Biome 2.6.9's Markdown formatter also rewrites changeset front matter (it turns the closing fence into a heading, which Changesets cannot parse), so `.changeset/*.md` is excluded from Biome like `SKILL.md`.
