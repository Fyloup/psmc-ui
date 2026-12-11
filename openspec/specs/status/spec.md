# status Specification

## Purpose

Provides the PSMC status components: Separator, ProgressBar, Meter, StatusBadge, and Toast through React Aria's unstable Toast API.

## Requirements

### Requirement: Separator
`Separator` SHALL wrap React Aria `Separator` and render a 1px `line` rule, horizontal by default and vertical when `orientation="vertical"`, with the `separator` role and the matching `aria-orientation`. A vertical separator stretches to its container's height, except inside a toolbar or a row of inline actions, where it is `separator-vertical` (24px) high.

#### Scenario: Horizontal separator
- **WHEN** `<Separator />` is rendered
- **THEN** a full-width 1px `line` rule with role `separator` is rendered

#### Scenario: Vertical separator
- **WHEN** `<Separator orientation="vertical" />` is rendered inside a row
- **THEN** a 1px-wide `line` rule stretches to the row height and has `aria-orientation="vertical"`

#### Scenario: Vertical separator between inline actions
- **WHEN** `<Separator orientation="vertical" />` sits between two buttons in a toolbar
- **THEN** it is `separator-vertical` (24px) high

### Requirement: ProgressBar
`ProgressBar` SHALL wrap React Aria `ProgressBar` with its props unchanged. It SHALL render its visual `label` in the uppercase `label` style and, when determinate, React Aria's value text on the right, above a `slider-track` high `line` track filled in `brand` to the current percentage.

#### Scenario: Determinate
- **WHEN** `<ProgressBar label="Uploading" value={3} maxValue={8} valueLabel="3 of 8 files" />` is rendered
- **THEN** "3 of 8 files" is shown on the right and the fill covers 37.5% of the track

### Requirement: Indeterminate ProgressBar
With `isIndeterminate`, the ProgressBar SHALL show no value and a `brand` segment 30% of the track wide that travels across it. Under reduced motion the segment SHALL move more slowly.

#### Scenario: Indeterminate
- **WHEN** `<ProgressBar label="Loading" isIndeterminate />` is rendered
- **THEN** no value text is shown, the segment animates across the track, and the element has no `aria-valuenow`

### Requirement: Meter
`Meter` SHALL wrap React Aria `Meter` with its props unchanged. It SHALL render its visual `label` in the uppercase `label` style, React Aria's value text on the right, and a `meter-track` high `line` track filled to the value. Its default width SHALL be `meter-width`. The value SHALL always be written, so colour never carries the information alone.

#### Scenario: Storage meter
- **WHEN** `<Meter label="Storage" value={62} />` is rendered
- **THEN** "62%" is shown on the right and the fill covers 62% of the track

### Requirement: Meter tone
Meter SHALL accept a visual `tone` prop: `brand` (default), `success`, `warning` or `danger`, which colours the fill. With `danger`, the value text SHALL also be `danger`. psmc-ui SHALL NOT pick the tone from the value: the consumer chooses it.

#### Scenario: Over the limit
- **WHEN** `<Meter label="Quota" value={96} tone="danger" />` is rendered
- **THEN** the fill and the value text are `danger`

### Requirement: Toast keeps React Aria's unstable API
psmc-ui SHALL export `UNSTABLE_ToastRegion`, `UNSTABLE_Toast` and `UNSTABLE_ToastQueue` under React Aria's `UNSTABLE_` names. `UNSTABLE_ToastQueue` is React Aria's queue, re-exported unchanged, including its `maxVisibleToasts` option and the per-toast `timeout`.

#### Scenario: Unstable names only
- **WHEN** consumer code imports `ToastRegion` from psmc-ui
- **THEN** `tsc` reports that no such export exists, and `UNSTABLE_ToastRegion` resolves

### Requirement: Toast appearance
Each toast SHALL be a `toast-width` card on `surface-raised` with a 1px `line` border and `radius-md`, showing a 20px status icon, a `body-sm` `ink` title and an optional `ink-muted` description, at most one tertiary sm `Button` action, and a close IconButton (`X`) on the right. The toast content type SHALL be `{ title, description?, status?, action? }`, where `status` is `info` (default), `success` or `danger`.

#### Scenario: Status colours only on the icon
- **WHEN** a toast with `status: "danger"` is shown
- **THEN** its icon is the `danger` `TriangleExclamationPoint` and the card keeps its `line` border and `surface-raised` background

#### Scenario: Close button
- **WHEN** the close button of a toast is pressed
- **THEN** React Aria removes the toast from the queue

### Requirement: Toast region
`UNSTABLE_ToastRegion` SHALL take the queue and render each toast as a PSMC Toast, stacked bottom-right of the viewport with `space-3` gaps and `toast-width` wide. psmc-ui SHALL NOT choose timeouts or cap the stack: the consumer passes React Aria's `timeout` and `maxVisibleToasts`.

#### Scenario: Region landmark
- **WHEN** a toast is added to the queue
- **THEN** it appears in the region, which React Aria exposes as a landmark reachable with F6

#### Scenario: Timeout from the consumer
- **WHEN** a toast is added with `{ timeout: 5000 }`
- **THEN** React Aria closes it after 5 seconds, and a toast added without `timeout` stays until closed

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
