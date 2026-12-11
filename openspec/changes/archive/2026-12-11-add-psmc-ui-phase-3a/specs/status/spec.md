# Spec Delta

## ADDED Requirements

### Requirement: StatusBadge
`StatusBadge` SHALL render a non-interactive `span` pill, `badge-height` high, with `radius-pill`, `space-2` horizontal padding and a `space-1` gap between an `icon-xs` icon and its label in the `badge` text style. It is not a React Aria component, because React Aria has no badge.

#### Scenario: Badge anatomy
- **WHEN** `<StatusBadge status="success">Live</StatusBadge>` is rendered
- **THEN** a `badge-height` pill shows a check icon then "Live" in the `badge` style

### Requirement: StatusBadge status
`StatusBadge` SHALL accept a visual `status` prop: `success`, `warning`, `danger` or `info`. Each status SHALL use its `*-soft` background with text and icon in the status colour, except `info`, which uses `brand-soft` and `brand-strong`. The default icons SHALL be `Check`, `Clock`, `TriangleExclamationPoint` and `Info`, and an optional `icon` prop SHALL replace the default.

#### Scenario: Status colours
- **WHEN** a badge is rendered for each status in both themes
- **THEN** each label reaches at least 4.5:1 against its background, as `contrast.ts` checks

#### Scenario: Icon replaced
- **WHEN** `<StatusBadge status="warning" icon={<Hourglass />}>Queued</StatusBadge>` is rendered
- **THEN** the hourglass replaces the clock icon and the warning colours stay

### Requirement: StatusBadge carries its meaning without colour
The icon SHALL always be shown, so colour never carries the status alone, and the icon SHALL be hidden from assistive technology because the label names the status. `StatusBadge` SHALL NOT be focusable or clickable.

#### Scenario: Not interactive
- **WHEN** a StatusBadge is rendered in a Table cell
- **THEN** it is not in the tab order, has no button or link role, and its accessible text is only its label
