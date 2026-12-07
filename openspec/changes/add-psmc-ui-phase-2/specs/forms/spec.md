# Spec Delta

## ADDED Requirements

### Requirement: SearchField
`SearchField` SHALL wrap React Aria `SearchField` with its props unchanged and share the TextField anatomy and states (label, description, error, 44px control). The control SHALL start with an 18px `ink-subtle` `Search` icon and, while the field has text, end with a 36px round clear button showing an `ink-subtle` `X` icon with a `brand-soft` hover.

#### Scenario: Clear button only with text
- **WHEN** `<SearchField label="Search projects" />` is empty, then the user types "psmc"
- **THEN** no clear button is shown while it is empty, and after typing a clear button appears at the right of the control

#### Scenario: Escape clears
- **WHEN** the field contains "psmc" and the user presses Escape
- **THEN** the text is cleared, as React Aria provides

#### Scenario: Label visually hidden
- **WHEN** a SearchField is rendered without `label` and with `aria-label="Search projects"`
- **THEN** no label is shown and the input's accessible name is "Search projects"

### Requirement: NumberField
`NumberField` SHALL wrap React Aria `NumberField` with its props unchanged and share the TextField anatomy and states. The control SHALL show the value with tabular numerals and end with 36px decrement (`Minus`) and increment (`Plus`) buttons separated from the input by a `separator-vertical` high `line` divider. Its default width SHALL be `number-field-width`.

#### Scenario: Formatted value
- **WHEN** `<NumberField label="Budget" defaultValue={1250} formatOptions={{ style: "currency", currency: "EUR" }} />` is rendered in the `fr-FR` locale
- **THEN** the input shows the value formatted by React Aria, with no unit added to the label by psmc-ui

#### Scenario: Arrow keys step
- **WHEN** the input has focus and the user presses the up arrow
- **THEN** the value increases by one step, as React Aria provides

### Requirement: NumberField bounds
When the value reaches `minValue` or `maxValue`, the matching button SHALL be disabled by React Aria and styled `line-strong`.

#### Scenario: Maximum reached
- **WHEN** a NumberField with `maxValue={10}` holds 10
- **THEN** the increment button is disabled and its icon is `line-strong`

### Requirement: Slider
`Slider` SHALL wrap React Aria `Slider`, `SliderTrack`, `SliderThumb` and `SliderOutput` with the Slider props unchanged. It SHALL render an uppercase `label` on the left and the formatted value on the right (`body-sm`, tabular numerals), a `slider-track` rail in `line` with the filled part in `brand`, and `slider-thumb` round thumbs in `surface-raised` with a `slider-thumb-border` `brand` border. Its default width SHALL be `slider-width`.

#### Scenario: Keyboard change
- **WHEN** the thumb has focus and the user presses the right arrow
- **THEN** the value increases by one step and the output shows the new formatted value

#### Scenario: Range slider
- **WHEN** `<Slider label="Price" defaultValue={[20, 80]} />` is rendered
- **THEN** two thumbs are rendered and the `brand` fill spans between them

### Requirement: Slider states
A hovered thumb SHALL show a `slider-thumb-border-hover` border. A keyboard-focused thumb SHALL show the focus ring. A disabled Slider SHALL render its fill and thumb borders in `line-strong`.

#### Scenario: Disabled slider
- **WHEN** `<Slider label="Volume" isDisabled defaultValue={40} />` is rendered
- **THEN** the fill and the thumb border are `line-strong` and the thumb cannot be moved

### Requirement: DropZone
`DropZone` SHALL wrap React Aria `DropZone` with its props unchanged, up to `form-width` wide, with a `border-strong` dashed `line-strong` border, `radius-lg` and `space-8` by `space-6` padding. Its visual props `title` and `description` SHALL render a 24px `brand-strong` `Upload` icon, the title in `body` `ink` and the description in `caption` `ink-subtle`, followed by the children (normally a `FileTrigger` with a secondary sm `Button`).

#### Scenario: Drop target
- **WHEN** a file is dragged over the DropZone and React Aria sets `data-drop-target`
- **THEN** the border becomes solid `brand-strong` and the background `brand-soft`

#### Scenario: Keyboard alternative
- **WHEN** a DropZone with a FileTrigger child is reached with the Tab key
- **THEN** the "Choose file" button can be focused and opens the file picker, so dropping is never the only way to add a file

### Requirement: DropZone invalid styling
DropZone SHALL accept the visual props `isInvalid` and `errorMessage`. When `isInvalid` is set, the border SHALL be `danger` and `errorMessage` SHALL render below the zone in `caption` `danger` with the 16px alert icon, as the zone's accessible description unless the consumer passes its own `aria-describedby`. psmc-ui SHALL NOT validate files: the consumer decides when a file is invalid.

#### Scenario: Wrong file type
- **WHEN** the consumer rejects a dropped file and renders `<DropZone isInvalid errorMessage="Only PDF files are accepted.">`
- **THEN** the border is `danger`, the message is shown below the zone, and it is the zone's accessible description

### Requirement: FileTrigger
`FileTrigger` SHALL be React Aria `FileTrigger`, re-exported unchanged, so consumers can open the file picker from a psmc-ui `Button` without a DropZone.

#### Scenario: Button opens the picker
- **WHEN** `<FileTrigger onSelect={handle}><Button>Upload</Button></FileTrigger>` is rendered and the button is pressed
- **THEN** the native file picker opens and `onSelect` receives the chosen files
