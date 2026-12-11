# dates Specification

## Purpose

Provides the PSMC date and time components (DateField, TimeField, DatePicker, DateRangePicker, Calendar and RangeCalendar): React Aria date components with the PSMC field and calendar styling applied, and React Aria's locale-aware segments, date values and keyboard behaviour left unchanged.

## Requirements

### Requirement: DateField and TimeField
`DateField` and `TimeField` SHALL wrap their React Aria counterparts with the props unchanged and share the TextField anatomy and states (label, description, error, 44px control). Segments SHALL use tabular numerals, in the order the locale gives, separated by `ink-subtle` literals.

#### Scenario: Locale order
- **WHEN** a DateField is rendered in the `fr-FR` locale and then in `en-US`
- **THEN** the segments read day, month, year in `fr-FR` and month, day, year in `en-US`, as React Aria provides

### Requirement: Date segment states
An empty segment SHALL show its placeholder in `ink-subtle`. A focused segment SHALL be `brand-soft` with `brand-strong` text and `radius-xs` corners, padded by `date-segment-padding-y` and `date-segment-padding-x`.

#### Scenario: Typing a date
- **WHEN** the day segment has focus and the user types "2" then "7"
- **THEN** the day becomes 27 and focus moves to the next segment, as React Aria provides

### Requirement: Date validation styling
When React Aria reports the value invalid (`minValue`, `maxValue`, `isDateUnavailable` or `isInvalid`), the control SHALL show the `danger` border and the error message, as TextField does. psmc-ui SHALL NOT add its own date validation.

#### Scenario: Out of range
- **WHEN** a DateField with `maxValue` set to 1 December 2026 holds 31 December 2026
- **THEN** the control has the `danger` border and the error message is shown

### Requirement: DatePicker
`DatePicker` SHALL wrap React Aria `DatePicker` with its props unchanged: a DateField control ending with the shared 36px field button showing a `Calendar` icon, and a Calendar in a popover with the floating-surface styling and `space-4` padding, aligned to the start of the field. The control border SHALL be `brand-strong` while the popover is open.

#### Scenario: Keyboard entry still works
- **WHEN** a DatePicker is used without opening the popover and the user types a full date in the segments
- **THEN** the value is set, so the calendar is never the only way to enter a date

#### Scenario: Pick from the calendar
- **WHEN** the user presses the calendar button, then presses a day
- **THEN** the popover closes, the segments show that date and focus returns to the field, as React Aria provides

### Requirement: DateRangePicker
`DateRangePicker` SHALL wrap React Aria `DateRangePicker` with its props unchanged: one control holding the start and end segment groups separated by an `ink-subtle` "–" with `space-2` padding, the calendar field button, and a RangeCalendar in the popover.

#### Scenario: Range from the calendar
- **WHEN** the user opens the popover and presses two days
- **THEN** the start and end segments show those dates and the popover closes

### Requirement: Calendar
`Calendar` SHALL wrap React Aria `Calendar`, `CalendarGrid` and `CalendarCell` with the Calendar props unchanged, `calendar-width` wide: the month in `body` `ink` between previous and next tertiary sm `IconButton`s, weekday names in `overline` `ink-subtle` on a `calendar-weekday-height` row, and round `option-height` days in the `calendar-day` text style with tabular numerals.

#### Scenario: Next month
- **WHEN** the user presses the next button
- **THEN** the grid shows the following month and the heading names it, as React Aria provides

### Requirement: Calendar day states
A day SHALL be `ink`; hovered `brand-soft`; today ringed `border-strong` `brand-strong`; selected `brand` with `on-brand` text; keyboard-focused with the focus ring offset by `focus-ring-offset`; outside the month `ink-subtle`; and unavailable `ink-subtle` and struck through.

#### Scenario: Unavailable day
- **WHEN** a Calendar's `isDateUnavailable` returns true for weekends
- **THEN** weekend days are `ink-subtle` and struck through, and pressing one does not select it

### Requirement: RangeCalendar
`RangeCalendar` SHALL wrap React Aria `RangeCalendar` with its props unchanged. Days inside the selected range SHALL sit on a continuous `brand-soft` band, and the start and end days SHALL be `brand` with `on-brand` text, the band running only towards the inside of the range.

#### Scenario: Selected range
- **WHEN** a RangeCalendar has 10 to 14 November selected
- **THEN** 11, 12 and 13 sit on the `brand-soft` band and 10 and 14 are `brand` circles joined to it

### Requirement: Several months
With React Aria's `visibleDuration` of more than one month, Calendar and RangeCalendar SHALL render the months side by side with a `space-8` gap.

#### Scenario: Two months
- **WHEN** a RangeCalendar has `visibleDuration={{ months: 2 }}`
- **THEN** two month grids are shown side by side, `space-8` apart

### Requirement: Date values stay React Aria's
Date components SHALL take and return the `@internationalized/date` values React Aria uses. psmc-ui SHALL NOT accept strings or `Date` objects in their place and SHALL NOT re-export the date library.

#### Scenario: Default value
- **WHEN** an app passes `defaultValue={parseDate("2026-11-27")}` to a DatePicker
- **THEN** the field shows 27 November 2026 in the locale's format
