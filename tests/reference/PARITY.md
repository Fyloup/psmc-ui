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
