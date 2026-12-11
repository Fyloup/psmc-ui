# Reference parity

Each entry compares a component's `Reference` story (light and dark baselines in `tests/visual/stories.spec.ts-snapshots/`) with its reference capture `tests/reference/<Name>-<theme>.png`, which renders `design/psmc/components/<Name>/preview.html` with the reference `bundle.css` and `tokens.css` (design.md D13). Every Phase 1 component folder in `packages/ui/src` has an entry, and `packages/ui/test/parity.test.ts` fails when one is missing. Both themes were compared by eye in the task group 13 review (13.4), with the Docker baselines and the reference captures side by side. The Fieldset and LinkButton entries explain why they have no capture.

## Accepted for every component

- **Background.** Storybook draws every story on the PSMC grid (storybook spec, grid decorator). The reference captures use a plain surface. The grid is not part of the component.
- **Layout.** The `Reference` stories reproduce the arrangement of each preview with the same tokens. The preview's demo grid is not reproduced pixel for pixel (design.md D13).
- **Interaction cells.** A static story cannot show hover or focus without fake state attributes (design.md D11), so the `Reference` stories omit the Hover and Focus cells. The dedicated Hover and Focus stories, produced by `play` interactions, cover those states.
- **Icons.** The reference still draws the old PSMC icons. The library draws Lucide icons at the PSMC stroke (design.md D0b), so glyph shapes differ until the owner syncs the design system.

## Button

Compared side by side in light and dark. Fills, borders, text sizes, disabled colours, the pending spinner and the three sizes match the reference. The row and column labels use the caption style in `ink-subtle` (the `.psmc-ui-story-grid > span` rule in the Storybook preview CSS), and the Sizes row is included. The pending secondary and tertiary buttons keep the arrow-right end icon, as in the preview. Hover and focus are covered by the dedicated stories (shared entry above). Baselines: 20 stories per theme, including the Reference story.

## LinkButton

There is no `LinkButton` preview in `design/psmc/components`, so there is no reference capture. LinkButton uses the Button styles, so its visuals are checked through the Button entry above. Its `Reference` story is a layout check only. Found and fixed during this review: `LinkButton.css` reset `text-decoration`, which removed the tertiary underline on hover. The Secondary and Tertiary stories now pass the arrow-right end icon, as the Button stories do.

## Link

Compared in light and dark. The underline thickness (1px, offset 3px, 2px on hover), the `brand-strong` colour, the external arrow after the text and the disabled colour match the reference. The reference prose paragraph uses the `ink-muted` colour. The story paragraph uses `ink` (body text), because the colour belongs to the surrounding text, not to the link. Hover and focus are covered by the dedicated stories (shared entry above).

## Card

Compared in light and dark. After the layout fix (media beside the title and meta, then description, points, tags and action in one column), the structure, spacing, type and tags match the reference. The reference content is reproduced exactly in the `Reference` story.

## TechTag

Compared in light and dark. The dashed pill, border, radius, 13px text and padding match the reference. The `Reference` story uses a 12px gap between pills, as the preview's row does. The preview has no icon, so the icon is not part of this comparison.

## SectionLabel

Compared in light and dark. The uppercase, letter-spacing, 22px size and `ink-subtle` colour match the reference. The `Reference` story uses the same text as the preview ("Work").

## Separator

Compared in light and dark. The horizontal rule and the 24px vertical rules between inline actions sit at the same positions as in the reference (rule at 66px, row at 83px from the top of the frame). The vertical rules inside the reference row are inside a React Aria `Toolbar`, which gives the 24px height (the toolbar rule in `Separator.css`).

The text colour deviation found in the 13.4 review is resolved: the `Reference` story sets its prose and labels in `ink-muted`, like the preview.

## Tooltip

Compared in light and dark. The ink background, the caption text in `surface`, the radius, the arrow, the 10px gap above the trigger (twice the arrow height) and the dark inversion match the reference. The `Reference` story shows the two tooltips open with `isOpen`. Differences: the triggers are text buttons, not the round icon buttons of the preview (the round shape is IconButton, covered in its own entry), and the focus ring on the second trigger is not drawn (a static story cannot show focus without a fake state, D11). Hover and focus are covered by the dedicated stories (shared entry above).

## IconButton

Compared in light and dark. Sizes (36, 44 and 52px with 16, 18 and 20px icons), the secondary outline, the primary fill, the disabled colours, the pending spinner, the tertiary icon and the row and column labels match the reference. Differences: the `Reference` story packs its columns closer than the preview's 64px cells (story layout), the Hover and Focus columns are the dedicated stories (D11), the download glyph is Lucide (D0b), and the Focus stories show the PSMC tooltip because keyboard focus opens it (Tooltip spec). Baselines: 19 stories per theme.

## Popover

Compared in light and dark. The `surface-raised` fill, the 1px `line` border, the radius, the 24px padding, the 6px gap from the trigger, the title and text styles, and the tertiary action with its arrow match the reference. The `Reference` story aligns the popover to the trigger's start edge, as the preview does. Difference: the preview fixes the popover at 300px, while the story popover takes its width from the content (the preview's inline width is a demo value and is not a token), so the body text wraps differently. The `Flip` story and `tests/visual/overlays.spec.ts` check the flip above the trigger near the bottom edge and the 6px gap.

## Modal

Compared in light and dark. The 480px card, the `radius-lg` corners, the 32px padding, the heading title, the body text in `ink-muted`, the close icon at the top right and the right-aligned actions match the reference, and the alert dialog has no close button. Differences: the story scrim covers the whole viewport, while the preview draws the card on a 400px band (demo layout), and the grid background shows through the scrim (accepted for every component above). The `md` size and the alert have no reference preview, so their baselines are not compared.

## TextField

Compared in light and dark (the `Reference` story against `TextField-light.png` and `TextField-dark.png`). The uppercase labels, the lowercase "(optional)", the 44px control with its 1px `line-strong` border, the description, the phone field's danger border with its error text and 16px icon, the disabled field and the 112px message area match the reference. Differences: (1) the textarea shows the browser's vertical resize grip, which the spec requires (the preview draws a plain box; `forms.spec.ts` checks `resize: vertical`); (2) the Email focus ring in the reference is not in the `Reference` story, and the `Focus` story covers it (design.md D11). Baselines: 34 (17 stories in both themes).

## Checkbox

Compared in light and dark. The 20px box with its 1.5px `line-strong` border and `radius-xs`, the `brand` fill with the `on-brand` check, the dash for the indeterminate state, the danger border, the disabled and disabled-selected colours, the label size and the 36px row rhythm match the reference. Found and fixed in this review: the label rule set its own colour, so disabled labels stayed at full ink; the label now inherits the row colour. Differences: the Hover and Focus rows of the States column are the dedicated `Hover` and `Focus` stories (design.md D11). Baselines: 26 (13 stories in both themes).

## RadioGroup

Compared in light and dark. The 20px circles with their `line-strong` border, the 10px `brand` dot on the selected option, the stacked layout (`space-1`), the horizontal layout (`space-6`, checked by `forms.spec.ts`), the error text with its icon and the disabled option match the reference. Difference: the invalid options take the danger border, because the spec makes RadioGroup states follow Checkbox (a Checkbox group error gives every box a danger border). The preview shows only the error text on the group. The Freelance hover and Part time focus cells are the dedicated `Hover` and `Focus` stories. Baselines: 16 (8 stories in both themes).

## Switch

Compared in light and dark. The 44x24 track, the thumb, the on state (`brand` track with the `on-brand` thumb on the right), the disabled and disabled-on states and the 36px row rhythm match the reference in light. In dark, the reference draws the off and hover tracks in a light grey (measured `#B3B4B4`), which is not a token. The README and the spec say `surface-raised`, which is `#232527` in dark, and the implementation uses that token. The disabled-on track also looks lighter in the reference. The owner should check this capture against the Claude Design preview. Differences: the Hover and Focus rows are the dedicated stories (design.md D11). Reduced motion is covered by `tests/visual/forms.spec.ts`, which checks the computed `transition` of the thumb. Baselines: 14 (7 stories in both themes).

## Form

Compared in light and dark. The `surface-raised` card with `radius-lg` corners and `space-10` padding, the 440px width, the heading-style title, the fields with their labels and the lowercase "(optional)", the invalid email field with its error text, and the actions row (a primary and a tertiary Button) match the reference. Difference, the known gap of design.md D9: the preview's error summary block ("Fix 1 field to send your message.") is not built, because React Aria provides no summary primitive and psmc-ui adds no validation behaviour. The gap is stated in the `Reference` story description. The `Reference` story has no intro sentence, as the preview has none. Baselines: 8 for `Form` (4 stories in both themes: Card, Plain, ServerError, Reference).

## Fieldset

No reference preview exists in `design/psmc/components` (the forms README describes field groups, with no preview), so there is no reference capture. The `Default` story is checked for layout and against the spec (native `fieldset` with an uppercase `legend`) only. Baselines: 2 (1 story in both themes).

## Select

Compared in light and dark (the `Reference` story against `Select-light.png` and `Select-dark.png`). The three columns at the preview's 280px field width and 32px gap, the uppercase labels, the 44px trigger with the value in `ink` and the 18px chevron, the open trigger, the popover as wide as the trigger with its 8px padding and 40px options, the Europe section header, the invalid Language field with its danger border and error text, and the dark surface and brand-soft highlight match the reference. Differences:

- **Check colour (reference cascade).** The spec and the reference's own `.psmc-option-check` rule give the selected check `brand-strong`. The preview draws it neutral, because its `.psmc-option > .psmc-icon` rule (`ink-subtle`) is more specific and wins. The library follows the spec. The owner should confirm this against the Claude Design preview.
- **Focused option.** React Aria moves focus to the selected option when the list opens, so Belgium takes the `brand-soft` background. The preview gives that background only to its hovered option. The option is focused, not hovered, so the background is the focus state of the spec (keyboard focus ring not drawn after a pointer open).
- **Separator above "Other".** The preview draws a hairline `hr` between the last option and the disabled "Other" option. A Select has no API for an unsectioned rule (the spec's rule is between sections), so the library draws no rule there. The section rule is checked by the `Sections` story.
- **Trigger focus ring in the reference.** The preview draws the Belgium trigger with the keyboard ring (`is-focus`). The `Reference` story has the brand-strong open border only, and the `Focus` story shows the ring (design.md D11).
- **Grid background.** Accepted for every component (see above).

The other stories (Placeholder, Filled, Hover, Focus, Open, Invalid, Disabled, Sections) have no reference preview of their own. Hover and focus are covered by their dedicated stories. Baselines: 18 (9 stories in both themes).

## Tabs

Compared in light and dark (the `Reference` story against `Tabs-light.png` and `Tabs-dark.png`). The uppercase label row with 24px gaps on the 1px line, the active Overview with its 2px brand-strong underline and the ink colour, the inactive labels in `ink-subtle`, the disabled Archive in `line-strong`, the panel 24px below the rule with its text measure, and the focus ring on Skills (in the `Focus` story, where Overview stays selected) match the reference in both themes. Differences: the preview's Work tab is in its hover state (`is-hover`), and the `Reference` story leaves Work unhovered; the hover is the dedicated `Hover` story. The grid background is accepted for every component. Baselines: 8 (4 stories in both themes).

## ToggleButton

Compared in light and dark (the `Reference` story against `ToggleButton-light.png` and `ToggleButton-dark.png`). The 36px pill, the `line-strong` border, the `button-sm` label, the `brand-soft` fill with `brand-strong` text on the selected toggle, the disabled colours, the 16px icon before the label and the segmented control (34px segments in a 3px-inset pill, `ink-muted` labels, selected segment `brand-soft`) match the reference. Differences: (1) the reference's Hover and Focus toggles are static and the `Reference` story omits them (accepted for every component above), so the `Hover` and `Focus` stories cover them; (2) the reference shows a check icon on "Remote only", and the story shows the List icon, because the Lucide mapping of the design reference is not yet synced; (3) the story arranges the toggles in one row and the two groups below them, not in the preview's columns (story layout). Baselines: 12 ToggleButton stories in each theme (Default, WithIcon, IconOnly, Selected, Hover, Focus, Disabled, Group, Segmented, SegmentedHover, SegmentedFocus, Reference), 24 images in all.

## Toolbar

Compared in light and dark (the `Reference` story against `Toolbar-light.png` and `Toolbar-dark.png`). The surface-raised pill with its `line` border, the `space-1` padding and gaps, the icon-only toggles with the `brand-soft` disc on the selected align-left action, the 24px vertical rules and the tertiary icons match the reference. Differences: (1) the reference's Upload action shows a focus ring, which a static story cannot show (accepted for every component above; the `Focus` story tabs into the toolbar instead). The alignment icons are Lucide (`TextAlignStart`, `TextAlignCenter`), so their shapes differ from the reference glyphs (D0b). Baselines: 4 Toolbar stories in each theme (Default, Hover, Focus, Reference), plus the Playwright check that the vertical separator is 24px high (`tests/visual/actions.spec.ts`).

## SearchField

Compared in light and dark (the `Reference` story against `SearchField-light.png` and `SearchField-dark.png`). The uppercase label, the 44px control box with its `line-strong` border and `radius-sm` corners, the 18px `Search` icon in `ink-subtle`, the placeholder colour and the 36px round clear button with its `X` icon on a field that has text match the reference. Differences: (1) the preview fixes both fields at 320px (demo layout), while the story uses the `field-width` token like TextField, so the fields are narrower; (2) the reference's second field is focused (brand-strong ring), which a static story cannot show (accepted for every component above), so the `Focus` story covers it; (3) the story's second field is not focused. Baselines: 8 SearchField stories in each theme (Default, Filled, Hover, Focus, WithoutLabel, Invalid, Disabled, Reference).

## NumberField

Compared in light and dark (the `Reference` story against `NumberField-light.png` and `NumberField-dark.png`). The 44px control box, the tabular value text, the 1px `line` divider between the Minus and Plus field buttons, the 36px round buttons with their 18px icons, the disabled decrement at the minimum (`line-strong`) and the caption description "Minimum reached." match the reference. The Budget value is formatted in the fr-FR locale as "12 500 €" (the story sets `maximumFractionDigits: 0`, as the preview does). Differences: (1) the preview fixes the fields at 200px (demo layout), and the story uses the `number-field-width` token, which is the same 200px; (2) the reference's Budget field is focused and its Plus button hovered, which a static story cannot show (accepted for every component above), so the `Focus` and `Hover` stories cover them. Baselines: 9 NumberField stories in each theme (Default, Hover, Focus, Currency, AtMaximum, AtMinimum, Invalid, Disabled, Reference).

## Slider

Compared in light and dark (the `Reference` story against `Slider-light.png` and `Slider-dark.png`). The uppercase label and the value output on one row, the 4px `line` rail with its `brand` fill, the 20px round thumbs with the 2px `brand` ring, the range with two thumbs, the percentage output and the disabled slider (`line-strong` fill and thumb) match the reference. Differences: (1) the range output reads "200–650 €" in the story, while the preview reads "200 € – 650 €": React Aria formats the two values of a range itself (`Intl` range formatting), and psmc-ui does not replace React Aria's output format (react-aria props unchanged); (2) the preview wraps the four sliders in rows of three, and the story stacks them in one column (story layout); (3) the reference's focused thumb (brand-strong ring) and hovered thumb (3px ring) are not in the static `Reference` story (accepted for every component above). The hover ring is checked by `tests/visual/forms.spec.ts` (the hovered thumb's computed border equals `slider-thumb-border-hover`) and the Hover and Focus stories. Baselines: 6 Slider stories in each theme (Default, Hover, Focus, Range, Disabled, Reference), plus that Playwright check.

## DropZone

Compared in light and dark (the `Reference` story against `DropZone-light.png` and `DropZone-dark.png`). The dashed border, the `radius-lg` corners, the padding, the 24px upload icon in `brand-strong`, the title and the caption, the secondary sm "Choose file" button, and the drop target (solid `brand-strong` border on `brand-soft`) match the reference. Differences: (1) the README's invalid state (danger border and error text under the zone) is not reproduced: React Aria's DropZone has no invalid state and drops `aria-describedby`, so DropZone has no `isInvalid` or `errorMessage` props (design.md P5, forms spec "DropZone has no invalid state"). Consumers report rejected files next to the zone, for example with a Toast; (2) the upload glyph is Lucide (`Upload`), so its shape differs from the reference (D0b); (3) the story stacks the two zones in one row with the preview's demo widths replaced by `form-width` (story layout), and the Focus ring is covered by the `Focus` story, not the static `Reference`. Baselines: 5 DropZone stories in each theme (Default, DropTarget, Focus, Disabled, Reference).

## ListBox

Compared in light and dark (the `Reference` story against `ListBox-light.png` and `ListBox-dark.png`). The `surface-raised` panel with its 1px `line` border and `radius-lg` corners, the uppercase section heading, the 40px options with their caption description line, the brand-strong check on the selected option and the disabled option in `ink-subtle` match the reference. Differences: (1) the preview's panel is 300px (demo layout), and the story uses the `field-width` token (280px), the width TextField and Select share; (2) the reference's focused option (brand-strong inset ring) is not in the static `Reference` story (accepted for every component above), so the `Focus` story covers keyboard focus and the `Hover` story covers hover; (3) the glyph of the check is Lucide, so its stroke differs slightly (D0b). Baselines: 7 ListBox stories in each theme (Default, Hover, Focus, Multiple, WithDescriptions, Sections, Reference).

## ComboBox

Compared in light and dark (the `Reference` story against `ComboBox-light.png` and `ComboBox-dark.png`). The uppercase label, the control box with its `line-strong` border, the chevron field button, the open control with its `brand-strong` border and rotated chevron, the list surface, the 40px options and the brand-strong underline of the matched text ("Par" in Paris, Parma, Paramaribo and Saint-Pardoux) match the reference. Differences: (1) the preview shows two combos, City open and Skill with the empty message. The story shows one open list at a time (RAC opens one popover at a time); the empty message is compared in the `Empty` story, which reproduces the Skill combo ("No results for “Kotlin”"); (2) the preview's 300px width is the `field-width` token (280px); (3) the reference's focused field ring is not in the static story (accepted for every component above), so the `Focus` story covers it. Baselines: 8 ComboBox stories in each theme (Default, Hover, Focus, OpenWithMatch, Empty, Invalid, Disabled, Reference).

## TagGroup

Compared in light and dark (the `Reference` story against `TagGroup-light.png` and `TagGroup-dark.png`). The uppercase group labels, the chip-height pills with their 1px `line-strong` border, the selected tags on `brand-soft` with `brand-strong` text, the disabled "Archived" tag, the removable tags with the 14px X and the space-2 gaps match the reference. Differences: (1) the reference's remove button hover (brand-soft disc on "Accessibility") is not in the static story (accepted for every component above); the `RemoveHover` story covers it; (2) the story's spacing between the two groups follows the Storybook layout helper, not the preview's demo spacing (story layout); (3) the icon glyph is Lucide (`X`), which differs slightly from the reference (D0b). Not reproduced: the reference shows no error state for TagGroup, and React Aria's TagGroup has no validation, so the component has no `errorMessage` prop. Baselines: 8 TagGroup stories in each theme (Default, Hover, RemoveHover, Focus, Selected, Disabled, Empty, Reference).

## Menu

Compared in light and dark (the `Reference` story against `Menu-light.png` and `Menu-dark.png`). The secondary trigger with its chevron, the popover surface with its 1px `line` border and `radius-md` corners, the 40px items with their 18px icons, the mono shortcuts at the end, the uppercase section heading, the brand-soft selected item with its check, the submenu chevron on "Move to", the disabled "Archive" and the plain "Delete project" (no red item) match the reference. Differences: (1) the preview draws rules (`hr`) between groups, and the story uses the shared section rule above each section (the spec's "line rules"), so the groups are separated by spacing and a rule only before a section heading; (2) the menu is narrower in the story (the `popover-min-width` token, 220px) than the preview's 260px demo width; (3) the glyphs are Lucide, so their shapes differ slightly (D0b); (4) the reference's focused item (Duplicate) is not in the static story (accepted for every component above), so the `Focus` and keyboard tests cover focus. Baselines: 6 Menu stories in each theme (Closed, Hover, Focus, Open, Sections, Reference).

## Breadcrumbs

Compared in light and dark (the `Reference` story against `Breadcrumbs-light.png` and `Breadcrumbs-dark.png`). The body-sm row with its space-2 gaps, the ink-muted links, the ink-subtle "/" separators, and the current page in ink with no separator after it match the reference. Differences: (1) the reference's hovered link ("Work", underline in ink) and focused link ("Design systems", brand-strong ring) are static there and are not in the `Reference` story (accepted for every component above), so the `Hover` and `Focus` stories cover them; (2) the current page is a psmc-ui Link with `aria-current="page"` (React Aria sets it only on links), where the preview uses a span; the story draws it in ink, as the preview does. Baselines: 4 Breadcrumbs stories in each theme (Default, Hover, Focus, Reference).

## Disclosure

Compared in light and dark (the `Reference` story against `Disclosure-light.png` and `Disclosure-dark.png`). The rules above and below the group, the 18px description-style titles, the plus icon in `brand-strong` that becomes a cross on the open section, the body-sm `ink-muted` panel with space-6 below it and the collapsed rows match the reference. Differences: (1) the reference's focused trigger (brand-strong ring on "Do you work with existing codebases?") is static there and is not in the `Reference` story (accepted for every component above), so the `Focus` story covers it; (2) the icon is Lucide `Plus`, so its shape differs slightly (D0b). The turn of the icon is checked in `tests/visual/navigation.spec.ts`: it has no transition under reduced motion and a 0.2s transition otherwise. Baselines: 6 Disclosure stories in each theme (Collapsed, Expanded, Hover, Focus, Multiple, Reference).

## ProgressBar

Compared in light and dark (the `Reference` story against `ProgressBar-light.png` and `ProgressBar-dark.png`). The uppercase label with the value at the end of its row, the 4px `line` track, the `brand` fill at the same widths (64 %, 3 of 8) and the indeterminate bar with its 30% segment match the reference. Differences: (1) the preview lays the three bars in columns, and the story stacks them (story layout); (2) the value reads "64%" in the story and "64 %" in the preview, because React Aria formats the percentage with the locale of the I18nProvider (the story uses the default locale); (3) the indeterminate segment is captured at a frozen position, because the visual suite disables animation, so the screenshot shows a segment at rest (the motion is checked by `tests/visual/status.spec.ts`: 1.4s normally, 4s under reduced motion). Baselines: 4 ProgressBar stories in each theme (Determinate, WithValueLabel, Indeterminate, Reference), plus the two motion checks.

## Meter

Compared in light and dark (the `Reference` story against `Meter-light.png` and `Meter-dark.png`). The uppercase labels, the value at the end of each row, the 8px `line` track, the brand, success, warning and danger fills, and the danger value text match the reference. Differences: (1) the story uses `valueLabel` for every value text, so the texts ("90 %", "82 %", "11 of 10") are the preview's own; (2) the Seats meter is at its maximum (100%), with its text "11 of 10" in danger, as in the preview, through `maxValue` 10 (story layout); (3) the label and value spacing follows the Storybook story frame, not the preview's demo width (story layout). Baselines: 5 Meter stories in each theme (Default, Success, Warning, Danger, Reference).

## Toast

Compared in light and dark (the `Reference` story against `Toast-light.png` and `Toast-dark.png`). The raised card with its 1px `line` border and `radius-md` corners, the status icons (info in brand-strong, success in success, danger in danger, with the card border unchanged), the body-sm title and muted description, the tertiary "Undo" action under the text and the close button at the end of each card match the reference, in the same order (success, action, danger from the top). Differences: (1) the region is placed at the top left of the story frame by a story-only rule in `apps/storybook/.storybook/preview.css`, because the component fixes the region to the bottom right of the viewport (story layout; the rule is not shipped); (2) the reference's Undo and close buttons are the PSMC button styles, and the story uses the same psmc-ui `Button` and `IconButton`, so their glyphs are Lucide (D0b); (3) the story's three toasts have no timeout, so no screenshot depends on a timer (quality-gates spec). Baselines: 6 Toast stories in each theme (Info, Success, Danger, WithAction, Reference, Focus), plus the card-border check in `tests/visual/status.spec.ts`.

## StatusBadge

Compared in light and dark (the `Reference` story against `StatusBadge-light.png` and `StatusBadge-dark.png`). The 24px pill, the `radius-pill` corners, the 14px icon and the 12px label in each status colour match the reference, and the four statuses sit at the same positions. The `info` status uses `brand-soft` with `brand-strong` text, as the reference does. The reference preview has no icon override, so the `CustomIcon` story is not part of this comparison. Baselines: 6 stories per theme (the `Reference` story included).

## Table

Compared in light and dark (the `Reference` story against `Table-light.png` and `Table-dark.png`). The `surface-raised` panel with its radius and padding, the overline headers with the 14px `brand-strong` sort arrow on the sorted header, the selection column with the indeterminate header checkbox, the `brand-soft` selected row, the StatusBadge in the status column, the right-aligned budget and delivered columns with tabular numerals, and the `line` rules with no rule under the last row match the reference. Differences: (1) the hover on the second row and the focus ring on the third row of the preview are not in the `Reference` story (interaction cells, accepted for every component above); the `Hover` and `Focus` stories show them. (2) React Aria tracks hover only on rows that can be selected, pressed or dragged, so the hover story uses `selectionMode="multiple"`. (3) The checkbox in the table is 28px high, not the 32px the preview's `.psmc-check` rule gives, so the row pitch is about 1px shorter than the preview. Baselines: 10 stories per theme (the `Reference` story included).

## GridList

Compared in light and dark (the `Reference` story against `GridList-light.png` and `GridList-dark.png`, re-captured after the design update to artifact version 1796670566-c389). The `Reference` story shows the stack layout and then the grid layout, as the preview does.

- **Stack layout.** The 520px-wide panel with its 8px padding and radius, the 40px media square in `brand-soft`, the title and caption text, the tertiary download and more actions, the selected checkbox row on `brand-soft` and the 60px minimum row height (added to the 8px padding, as in the preview) match the reference.
- **Grid layout.** The four cards in 240px-minimum columns 16px apart, the `surface-raised` card with its 16px padding and `radius-lg`, the 4:3 media with its 24px `brand-strong` icon, the checkbox 24px from the card's top and start edges, the foot with the title, the caption and the more button, and the selected card (`brand-soft`, `brand-strong` outline, `surface-raised` media) match the reference.

Differences: (1) the preview's stack list keeps the browser's default 40px left padding on its `ul`, so its rows start 40px further in than the panel edge; the library starts the rows at the panel padding. (2) The hover, focus and drop states the preview shows on the second, third and fourth rows and cards are not in the `Reference` story (interaction cells, accepted for every component above); the `Hover`, `Focus`, `Drag`, `GridHover`, `GridFocus` and `GridDrag` stories show them, produced by a real pointer or keyboard. (3) The glyphs are Lucide icons (design.md D0b). (4) The reference `tokens.css` is not published by the artifact, so the capture server appends the tokens it lacks (`grid-item-min-width` and `grid-item-media-ratio` among them) from `tokens.json`; without them the preview's grid collapses to one column. Baselines: 12 stories per theme.

## Tree

Compared in light and dark (the `Reference` story against `Tree-light.png` and `Tree-dark.png`). The 36px rows, the 20px indentation per level, the chevron that turns 90 degrees when a row is expanded, the 18px `ink-subtle` icons, the body-sm titles, the `brand-soft` selected row and the 320px column on a surface-raised panel match the reference. Differences: (1) the preview's `ul` keeps the browser's default 40px left padding, so its rows start 40px further in; the library starts the rows at the panel padding (as for GridList). (2) The hover on the Button row and the focus ring on bundle.js are not in the `Reference` story (interaction cells, accepted for every component above); the `Hover` and `Focus` stories show them. (3) The chevron rotation uses a 0.15s transition, the reference value; the transition is removed under `prefers-reduced-motion` (`collections.spec.ts`). Baselines: 6 stories per theme.

## DateField

Compared in light and dark (the `Reference` story against `DateField-light.png` and `DateField-dark.png`). The uppercase labels, the 44px controls with their 1px `line-strong` border, the tabular segments with the `/` and `:` literals in `ink-subtle`, the placeholder in `ink-subtle`, the 09:30 time and the invalid 31/12/2026 end date with its danger border and error line match the reference. Differences: (1) the preview's fields are 200px wide and sit in a row with the widths set inline; the library uses `field-width` (280px) and the story wraps them in a row. (2) The focused segments of the birth date (month) and the time (hours) are not in the `Reference` story (a static story cannot show focus without a fake state, design.md D11); the `Focus` story covers the month segment. (3) The preview's placeholders are "dd / mm / yyyy" and the library shows the locale's placeholders ("jj / mm / aaaa" in fr-FR). Baselines: 7 stories per theme.

## Calendar

Compared in light and dark (the `Reference` story against `Calendar-light.png` and `Calendar-dark.png`). The 312px calendar, the month heading between the two tertiary icon buttons, the round 40px days with tabular numerals in the calendar-day style, the today ring in `brand-strong` on 27 November, the selected day in `brand`, the struck-through unavailable weekends and the grey days of the adjacent months match the reference. Differences: (1) the weekday names are the locale's (the `en-GB` locale in the stories, "M T W T F S S"), where the preview writes "MO TU WE"; (2) the preview's hover and focus days are not in the `Reference` story (interaction cells, design.md D11); the `Hover` and `Focus` stories show them; (3) the preview's range (10 to 14 November) is in the `Range` story, because one static story cannot show a range and a single selected day together. Baselines: 9 stories per theme. The date stories run with a fixed clock (design.md P9).

## DatePicker

Compared in light and dark (the `Reference` story against `DatePicker-light.png` and `DatePicker-dark.png`). The open field with its `brand-strong` border, the 36px calendar button, the French date format, the calendar in a popover with `space-4` padding aligned to the start of the field, and the selected 27 November match the reference. Differences: (1) the selected day has a focus ring in the library, because React Aria moves focus into the calendar when the popover opens; the preview has none. (2) The preview's calendar button has a hover disc (interaction state, design.md D11), which the `Reference` story does not show. (3) The popover is wider by the difference between the preview's `auto` width and the 312px calendar (the preview fixes the popover at `auto` width). Baselines: 8 stories per theme. The date stories run with a fixed clock (design.md P9).
