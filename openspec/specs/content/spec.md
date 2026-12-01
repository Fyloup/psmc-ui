# content Specification

## Purpose

Provides the PSMC content components (Card, TechTag and SectionLabel) that present portfolio-style content on the grid background, keeping the prototype props API from `design/psmc/components/index.d.ts`.

## Requirements

### Requirement: Card surface
`Card` SHALL render a `surface-raised` panel with `radius-lg` corners, `space-10` padding, `space-6` gaps between blocks and no shadow.

#### Scenario: Minimal card
- **WHEN** `<Card title="Intranet redesign" />` is rendered
- **THEN** it renders a flat `surface-raised` panel with `radius-lg` corners containing the title

### Requirement: Card content slots
`Card` SHALL accept `title` (required, rendered in the `title` style), `as` (`h2`, `h3` or `h4`, default `h3`), `meta` (uppercase `label` style in `ink-subtle`), `description` (`description` style), `points` (list with em-dash bullets in `ink-subtle`), `tags`, and `media` (56px square on `brand-soft` with `radius-sm`). Omitted slots SHALL render nothing.

#### Scenario: Heading level
- **WHEN** `<Card as="h2" title="Work" />` is rendered
- **THEN** the title is an `h2`

#### Scenario: Dash bullets
- **WHEN** `points={["Shipped X", "Cut Y"]}` is passed
- **THEN** a list of two items is rendered, each preceded by an em dash and not by a dot

### Requirement: Card action
`Card` SHALL accept one `action`: `{ label, href }`, rendered as a primary `LinkButton`, or `{ label, onPress }`, rendered as a primary `Button`. Both get an `arrow-right` end icon and are aligned to the start. Only one action SHALL be possible.

#### Scenario: Link action
- **WHEN** `action={{ label: "Read case study", href: "/case" }}` is passed
- **THEN** a primary link button to `/case` with a trailing arrow is rendered

#### Scenario: Press action
- **WHEN** `action={{ label: "Open", onPress: fn }}` is passed and the button is pressed
- **THEN** `fn` is called through React Aria `onPress`

### Requirement: TechTag
`TechTag` SHALL render a non-interactive pill on `surface-raised` with a 1px dashed `line` border and 13px `tag` text in `ink`, with an optional 16px `icon` before the text. It SHALL NOT be focusable or clickable.

#### Scenario: Tag with icon
- **WHEN** `<TechTag icon={<ReactLogo />}>React</TechTag>` is rendered
- **THEN** a dashed pill shows a 16px logo then "React", and it is not in the tab order

### Requirement: SectionLabel
`SectionLabel` SHALL render a heading in the `section` style (22px, uppercase, 0.04em letter spacing) in `ink-subtle`. `as` SHALL accept `h2` or `h3`, defaulting to `h2`.

#### Scenario: Default level
- **WHEN** `<SectionLabel>Work</SectionLabel>` is rendered
- **THEN** an `h2` displays "WORK" visually while its text content stays "Work"
