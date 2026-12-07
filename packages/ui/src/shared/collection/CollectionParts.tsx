import { Check } from "@fyloup/psmc-icons";
import type { ReactNode } from "react";
import { Header } from "react-aria-components";

// Shared parts of every list of options: Select, ListBox, ComboBox and Menu (design.md P1). The option
// rules live in option.css. These parts add the check and the section heading that React Aria does not
// style. They are internal and not exported from the root entry.

// The check of a selected option. It is always rendered and shown by CSS on the selected state
// (data-selected), so the label does not move when the selection changes.
export function OptionCheck() {
  return <Check aria-hidden="true" className="psmc-ui-option__check" />;
}

// The overline heading of a section, rendered as React Aria's Header so the section is named after it.
export function SectionHeader(props: { children: ReactNode }) {
  return (
    <Header className="psmc-ui-list-section__title">{props.children}</Header>
  );
}
