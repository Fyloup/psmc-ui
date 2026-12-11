# Spec Delta

## MODIFIED Requirements

### Requirement: Stories cover every reference state
Each component SHALL have stories covering every variant, size and state shown in its `design/psmc/components/<Name>/preview.html` (for example default, hover, focus, disabled, pending, invalid, selected, indeterminate, open, expanded, drop target, sorted, range). Hover and focus SHALL be produced by real interaction in the story, not by faking state attributes.

#### Scenario: Button states
- **WHEN** the Button stories are listed
- **THEN** stories exist for each variant in default, hover, focus, disabled and pending, and for sizes sm, md and lg

#### Scenario: Hover produced by interaction
- **WHEN** a hover story finishes loading
- **THEN** React Aria has set `data-hovered` on the component because a pointer hover was performed

#### Scenario: Toast stories without timers
- **WHEN** the Toast stories are captured
- **THEN** their toasts are added without a `timeout`, so the screenshot never depends on a timer

#### Scenario: Drop target story
- **WHEN** the DropZone drop-target story finishes loading
- **THEN** React Aria has set `data-drop-target` because a drag over the zone was performed

#### Scenario: Calendar stories with a fixed date
- **WHEN** the Calendar, DatePicker and DateRangePicker stories are captured
- **THEN** they show a fixed month and mark "today" through a fixed date, so the screenshot never depends on the day it runs
