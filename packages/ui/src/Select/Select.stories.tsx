import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { Select, SelectItem, SelectSection } from "./Select.tsx";

const meta = {
  title: "Choice/Select",
  component: Select,
  args: {
    label: "Country",
    placeholder: "Select a country",
    children: [
      <SelectItem key="belgium" id="belgium">
        Belgium
      </SelectItem>,
      <SelectItem key="france" id="france">
        France
      </SelectItem>,
      <SelectItem key="germany" id="germany">
        Germany
      </SelectItem>,
      <SelectItem key="switzerland" id="switzerland">
        Switzerland
      </SelectItem>,
    ],
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). The hover play marks the trigger
// with data-pointer-target so the visual suite places a real pointer over it. The open state is a
// click on the trigger, and the list is portalled, so the full-page screenshot includes it.
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const trigger = within(canvasElement).getByRole("button");
  trigger.setAttribute("data-pointer-target", "");
  return userEvent.hover(trigger);
}
function focus() {
  return userEvent.tab();
}
function open({ canvasElement }: { canvasElement: HTMLElement }) {
  return userEvent.click(within(canvasElement).getByRole("button"));
}

export const Placeholder: Story = {};

export const Filled: Story = {
  args: { defaultSelectedKey: "france" },
};

export const Hover: Story = {
  tags: ["pointer-hover"],
  play: hover,
};

export const Focus: Story = {
  play: focus,
};

// The list opens from the trigger. The selected option (France) shows the brand-strong check.
export const Open: Story = {
  args: { defaultSelectedKey: "france" },
  play: open,
};

// A long list: 15 options open in a surface capped at listbox-max-height (320px), which scrolls
// (choice spec, "Long list scrolls").
const COUNTRIES = [
  "Austria",
  "Belgium",
  "Croatia",
  "Denmark",
  "Estonia",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "Ireland",
  "Italy",
  "Netherlands",
  "Portugal",
  "Spain",
  "Sweden",
];

export const LongList: Story = {
  args: {
    children: COUNTRIES.map((country) => (
      <SelectItem key={country} id={country.toLowerCase()}>
        {country}
      </SelectItem>
    )),
  },
  play: open,
};

export const Invalid: Story = {
  args: {
    label: "Language",
    placeholder: "Select a language",
    isInvalid: true,
    errorMessage: "Choose a language.",
  },
};

export const Disabled: Story = {
  args: { isDisabled: true, defaultSelectedKey: "france" },
};

// Options in two sections. Each section has an uppercase heading and a rule above the next section.
export const Sections: Story = {
  args: {
    defaultSelectedKey: "france",
    children: [
      <SelectSection key="europe" title="Europe">
        <SelectItem id="belgium">Belgium</SelectItem>
        <SelectItem id="france">France</SelectItem>
        <SelectItem id="germany">Germany</SelectItem>
      </SelectSection>,
      <SelectSection key="asia" title="Asia">
        <SelectItem id="japan">Japan</SelectItem>
        <SelectItem id="korea">South Korea</SelectItem>
        <SelectItem id="other" isDisabled>
          Other (unavailable)
        </SelectItem>
      </SelectSection>,
    ],
  },
  play: open,
};

// The reference preview shows a closed select with a value, a select open with the list, and an invalid
// select with its error. The middle select is opened by a pointer click in the play function, so no
// keyboard focus ring is drawn (focus-visible is false after a click).
function openSecondSelect({ canvasElement }: { canvasElement: HTMLElement }) {
  return userEvent.click(
    within(canvasElement).getAllByRole("button")[1] as HTMLElement,
  );
}

export const Reference: Story = {
  parameters: { grid: true },
  play: openSecondSelect,
  render: () => (
    <div className="psmc-ui-story-cols">
      <Select
        label="Country"
        placeholder="Select a country"
        defaultSelectedKey="france"
      >
        <SelectItem id="belgium">Belgium</SelectItem>
        <SelectItem id="france">France</SelectItem>
      </Select>
      <Select
        label="Country"
        placeholder="Select a country"
        defaultSelectedKey="belgium"
      >
        <SelectSection title="Europe">
          <SelectItem id="belgium">Belgium</SelectItem>
          <SelectItem id="france">France</SelectItem>
          <SelectItem id="germany">Germany</SelectItem>
          <SelectItem id="switzerland">Switzerland</SelectItem>
        </SelectSection>
        <SelectItem id="other" isDisabled>
          Other (unavailable)
        </SelectItem>
      </Select>
      <Select
        label="Language"
        placeholder="Select a language"
        isInvalid
        errorMessage="Choose a language."
      >
        <SelectItem id="french">French</SelectItem>
      </Select>
    </div>
  ),
};
