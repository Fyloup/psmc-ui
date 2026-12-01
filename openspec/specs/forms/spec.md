# forms Specification

## Purpose

Provides the PSMC form components (TextField with TextArea, Checkbox with CheckboxGroup, RadioGroup, Switch and Form), styled as the reference READMEs describe, with validation behaviour from React Aria.

## Requirements

### Requirement: TextField anatomy
`TextField` SHALL wrap React Aria `TextField` and render, with `space-2` gaps: an uppercase `label` in `ink-subtle`, a 44px control with 16px `body` text in `ink` and `ink-subtle` placeholder, an optional `description` in `caption` `ink-subtle`, and an `errorMessage` in `caption` `danger` preceded by a 16px `alert` icon.

#### Scenario: Label and description linked
- **WHEN** `<TextField label="Email" description="We reply within a day." />` is rendered
- **THEN** the input's accessible name is "Email" and its accessible description is the description text

### Requirement: Optional marker instead of asterisk
Form controls with a label SHALL accept a boolean `isOptional` that appends "(optional)" to the label in non-uppercase regular weight. Required fields SHALL NOT show an asterisk.

#### Scenario: Optional field
- **WHEN** `<TextField label="Company" isOptional />` is rendered
- **THEN** the label reads "COMPANY (optional)" with "(optional)" in lowercase

#### Scenario: Required field
- **WHEN** `<TextField label="Email" isRequired />` is rendered
- **THEN** no asterisk is rendered and the input is marked required

### Requirement: TextField states
TextField SHALL show: hover with an `ink-subtle` border; focus with a `brand-strong` border plus the focus ring; invalid with a `danger` border and the error message; disabled with a transparent background, `line` border and `ink-subtle` text; read-only like default without a text cursor.

#### Scenario: Validation error
- **WHEN** a required TextField is submitted empty inside a `Form`
- **THEN** the control gets a `danger` border, `aria-invalid="true"`, and the error message is shown and linked as description

#### Scenario: Disabled field
- **WHEN** `<TextField label="Name" isDisabled />` is rendered
- **THEN** the control has a transparent background and a `line` border, and cannot be focused

### Requirement: TextField adornments
TextField SHALL accept `prefix` and `suffix` elements rendered inside the control: icons at 18px in `ink-subtle`, or an embedded button, grouped with React Aria `Group` so hover and focus apply to the whole control.

#### Scenario: Prefix icon
- **WHEN** `<TextField label="Search" prefix={<Search />} />` is rendered
- **THEN** an 18px `ink-subtle` icon appears inside the control before the text

### Requirement: TextArea
`TextArea` SHALL be a multi-line TextField with the same anatomy and states, a minimum height of 112px and vertical-only resizing.

#### Scenario: Resizable vertically
- **WHEN** `<TextArea label="Message" />` is rendered
- **THEN** the control is at least 112px high and its computed `resize` is `vertical`

### Requirement: Checkbox
`Checkbox` SHALL wrap React Aria `Checkbox` and render a 20px box with a 1.5px `line-strong` border, `radius-xs`, and a `body-sm` `ink` label on the right. The whole row is clickable and at least 32px high. Checked fills the box with `brand` and an `on-brand` check.

#### Scenario: Toggle by label
- **WHEN** the label text of an unchecked Checkbox is clicked
- **THEN** the checkbox becomes checked and shows a `brand` box with an `on-brand` check

### Requirement: Checkbox indeterminate and states
With `isIndeterminate`, the box SHALL fill with `brand` and show a dash. Hover SHALL set an `ink-subtle` border, invalid a `danger` border, and disabled a `line` border with `ink-subtle` text (checked and disabled: `line` fill with an `ink-muted` mark). The focus ring SHALL surround the box.

#### Scenario: Indeterminate
- **WHEN** `<Checkbox isIndeterminate>Select all</Checkbox>` is rendered
- **THEN** the box shows a `brand` fill with a dash and the input reports the mixed state

#### Scenario: Keyboard focus on the box
- **WHEN** a Checkbox receives keyboard focus
- **THEN** the focus ring surrounds the 20px box, not the whole row

### Requirement: CheckboxGroup
`CheckboxGroup` SHALL wrap React Aria `CheckboxGroup` with an uppercase group label, checkboxes stacked with `space-1` gaps or in a row, and `description` and `errorMessage` like TextField.

#### Scenario: Group validation
- **WHEN** a required CheckboxGroup is submitted with no option checked
- **THEN** the group error message is shown and every box gets a `danger` border

### Requirement: RadioGroup
`RadioGroup` and `Radio` SHALL wrap their React Aria counterparts. Radios are 20px circles with a `line-strong` border. The selected radio has a `brand` border and a 10px `brand` dot. Options stack with `space-1` gaps, or sit in a row with `space-6` gaps when `orientation="horizontal"`. States follow Checkbox.

#### Scenario: Arrow keys change selection
- **WHEN** a radio in a RadioGroup has focus and the user presses the down arrow
- **THEN** the next radio becomes selected and focused

#### Scenario: Horizontal layout
- **WHEN** `<RadioGroup orientation="horizontal">` is rendered
- **THEN** the options sit in one row separated by `space-6`

### Requirement: Switch
`Switch` SHALL wrap React Aria `Switch` and render a 44×24px pill track with a `body-sm` `ink` label on the right. Off: `surface-raised` track, `line-strong` border, `ink-subtle` thumb. On: `brand` track and `on-brand` thumb on the right. Hover sets an `ink-subtle` border. Disabled uses a `line` border and `line-strong` thumb.

#### Scenario: Toggle on
- **WHEN** an off Switch is pressed
- **THEN** it reports the on state, the track turns `brand` and the thumb moves right

#### Scenario: Thumb motion and reduced motion
- **WHEN** a Switch is toggled while `prefers-reduced-motion: reduce` is active
- **THEN** the thumb changes position without a transition

### Requirement: Form layout
`Form` SHALL wrap React Aria `Form`. It SHALL stack fields with `space-6` gaps, optionally on a `surface-raised` card (`space-10` padding, `radius-lg`), with fields at most 440px wide, an optional `heading`-style title and `body` `ink-muted` intro, and actions at the bottom left.

#### Scenario: Card form with title
- **WHEN** `<Form title="Contact" variant="card">` is rendered with fields and actions
- **THEN** the title uses the `heading` style, fields are separated by `space-6` and the actions sit bottom left

### Requirement: Form validation is React Aria's
Form SHALL expose React Aria `FormProps` unchanged (`validationBehavior`, `validationErrors`, `onSubmit`, …) and SHALL add no validation, error collection or focus management of its own. Errors appear on each field through React Aria `FieldError`, styled as in TextField.

#### Scenario: Failed submit
- **WHEN** a Form with an invalid Email field is submitted
- **THEN** React Aria blocks the submission, marks the field invalid and focuses it, and the field shows its PSMC-styled error message

#### Scenario: Server errors
- **WHEN** `validationErrors={{ email: "Address already used" }}` is passed to Form
- **THEN** the Email field shows that message in the PSMC error style, as React Aria delivers it

### Requirement: Fieldset grouping
psmc-ui SHALL provide a `Fieldset` that groups related fields under an uppercase group label, rendered as a native `fieldset` with a `legend`.

#### Scenario: Grouped fields
- **WHEN** `<Fieldset legend="Address">` wraps three TextFields
- **THEN** assistive technology announces the "Address" group when entering it
