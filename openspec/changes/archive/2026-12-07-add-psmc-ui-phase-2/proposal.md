# Proposal

## Why

Phase 1 (`0.1.x`) ships the foundations and the everyday kit. Apps built on it still have to step outside psmc-ui for menus, searchable lists, numeric input, progress, notifications and file upload, which is exactly the hand-built UI the library exists to prevent. The design reference already covers these components, so Phase 2 can ship them as the next releasable minor version.

## What Changes

- **UI package, Phase 2 components**: React Aria Components with the PSMC UI applied, under the same conventions as Phase 1 (React Aria props unchanged, only visual props added, `psmc-ui-` classes, tokens only, data-attribute states, no shadow, `data-theme` theming, reduced motion). The CSS is ported from `components/bundle.css`:
  - Actions: ToggleButton, ToggleButtonGroup, Toolbar.
  - Forms: SearchField, NumberField, Slider, DropZone, FileTrigger.
  - Choice: ComboBox, ListBox, TagGroup.
  - Overlays: Menu (with MenuTrigger, MenuItem, MenuSection, SubmenuTrigger).
  - Navigation: Breadcrumbs, Disclosure, DisclosureGroup.
  - Status: ProgressBar, Meter, Toast.
- **Shared list option styling**: Select, ListBox, ComboBox and Menu share one option style (40px option, `brand-soft` hover and focus, `brand-strong` check, overline section headers). The Phase 1 Select option CSS moves to a shared module, with no visual change to Select.
- **Toast stays unstable**: React Aria 1.22.1 only ships Toast as `UNSTABLE_`. psmc-ui exports it under the same `UNSTABLE_` names and renames it when React Aria does. The README's auto-dismiss rule (5 seconds for info and success, never for errors or toasts with an action) is documented, not enforced: the consumer passes React Aria's `timeout`.
- **ComboBox match highlight**: psmc-ui styles a `<mark>` inside an option with the `brand-strong` underline. The consumer wraps the matching text, and psmc-ui adds no matching logic.
- **New tokens upstream**: a few reference values have no token (the segmented control's inner height and padding, the slider thumb's hover border, the default Slider and Meter width, the slider's track box). The owner adds them to the PSMC Claude Design system and syncs before those components are built. No value is invented in the repository.
- **Consumer lint**: raw `<input type="search|number|file">`, `<progress>`, `<meter>` and `<details>` are flagged with the psmc-ui component to use. Messages that pointed to "not shipped yet" components now name them.
- **Agent kit**: the skill inventory, usage rules and examples cover the Phase 2 components, including the Toast timing rule and the ComboBox `<mark>` pattern.
- **Quality gates and Storybook**: the per-component test contract, story coverage and reference parity apply to every component, not only Phase 1's. Every Phase 2 component gets stories for each reference state, Vitest and axe tests, Docker baselines in both themes and a parity entry.

## Capabilities

### New Capabilities

None. Every Phase 2 component belongs to a capability that Phase 1 created.

### Modified Capabilities

- `actions`: adds ToggleButton, ToggleButtonGroup and Toolbar.
- `forms`: adds SearchField, NumberField, Slider, DropZone and FileTrigger.
- `choice`: adds ComboBox, ListBox and TagGroup, and the option styling they share with Select.
- `overlays`: adds Menu.
- `navigation`: adds Breadcrumbs, Disclosure and DisclosureGroup.
- `status`: adds ProgressBar, Meter and Toast.
- `library-conventions`: unstable React Aria exports keep their prefix, list options share one style, and reduced motion covers the Disclosure icon and the indeterminate ProgressBar.
- `consumer-lint`: flags the native elements Phase 2 replaces.
- `agent-kit`: the skill covers every shipped component, not only Phase 1's.
- `quality-gates`: the test contract and parity review apply to every component.
- `storybook`: story coverage applies to every component.

## Impact

- **Code**: about 15 new component folders in `packages/ui/src/` (each with `.tsx`, `.css`, `.stories.tsx`, `.test.tsx`, `contrast.ts`, `index.ts`), a shared option module extracted from `Select`, new entries in `packages/ui/package.json` and `src/index.ts`, `styles.css` imports, consumer lint plugins and fixtures, agent skill inventory, reference captures and `PARITY.md` entries, and new Docker baselines.
- **Design source**: the owner adds the missing tokens in Claude Design, then the `sync-psmc-design` skill updates `design/psmc/`. The tokens package needs no code change, because it discovers token families from the file.
- **Dependencies**: none new. `react-aria-components` stays at 1.22.1, which exports every Phase 2 component (Toast as `UNSTABLE_`).
- **Release**: a Changesets minor bump of `@fyloup/psmc-ui` (0.2.0), plus `@fyloup/psmc-tokens` for the new tokens and `@fyloup/psmc-biome-config` for the new lint rules.

## Out of scope

- **Phase 3** (separate change): Table, GridList, Tree, DateField (+ TimeField), DatePicker (+ DateRangePicker), Calendar (+ RangeCalendar), Autocomplete, Sheet, NavigationTree, TokenField, ColorPicker (ColorArea, ColorSlider, ColorWheel, ColorField), ColorSwatchPicker (+ ColorSwatch), and the example app's Table and DatePicker.
- Behaviour React Aria does not provide, even where a README describes it: computing the ComboBox match highlight, choosing Toast timeouts from the status, and collapsing Breadcrumbs beyond four levels into a Menu. These are documented for consumers instead. The three-toast cap is React Aria's own `maxVisibleToasts` queue option, which the consumer sets.
- Changes to the example app (Phase 3 updates it).
