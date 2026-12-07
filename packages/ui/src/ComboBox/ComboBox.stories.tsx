import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { ComboBox, ComboBoxItem } from "./ComboBox.tsx";

const meta = {
  title: "Choice/ComboBox",
  component: ComboBox,
  args: {
    label: "City",
    placeholder: "Type a city",
    children: [
      <ComboBoxItem key="paris" id="paris">
        Paris
      </ComboBoxItem>,
      <ComboBoxItem key="parma" id="parma">
        Parma
      </ComboBoxItem>,
      <ComboBoxItem key="lyon" id="lyon">
        Lyon
      </ComboBoxItem>,
    ],
  },
} satisfies Meta<typeof ComboBox>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). The hover story marks the input with
// data-pointer-target so the visual suite places a real pointer over the control.
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const input = within(canvasElement).getByRole("combobox");
  input.setAttribute("data-pointer-target", "");
  return userEvent.hover(input);
}
function focus() {
  return userEvent.tab();
}
export const Default: Story = {};

export const Hover: Story = {
  tags: ["pointer-hover"],
  play: hover,
};

export const Focus: Story = {
  play: focus,
};

// The list is open with the typed text marked: the consumer wraps the matching part of each label in mark.
// textValue is set because the label is not plain text, and React Aria filters on it.
const PLACES = [
  { id: "paris", before: "", match: "Par", after: "is", value: "Paris" },
  { id: "parma", before: "", match: "Par", after: "ma", value: "Parma" },
  {
    id: "parmaribo",
    before: "",
    match: "Par",
    after: "amaribo",
    value: "Paramaribo",
  },
  {
    id: "pardoux",
    before: "Saint-",
    match: "Par",
    after: "doux",
    value: "Saint-Pardoux",
  },
];

export const OpenWithMatch: Story = {
  render: (args) => (
    <ComboBox {...args}>
      {PLACES.map((place) => (
        <ComboBoxItem key={place.id} id={place.id} textValue={place.value}>
          {place.before}
          <mark>{place.match}</mark>
          {place.after}
        </ComboBoxItem>
      ))}
    </ComboBox>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.type(within(canvasElement).getByRole("combobox"), "Par");
    await within(canvasElement.ownerDocument.body).findByRole("option", {
      name: /Paris/,
    });
  },
};

// No option matches. The empty message shows because allowsEmptyCollection is set.
export const Empty: Story = {
  args: {
    allowsEmptyCollection: true,
    emptyMessage: "No results for “Kotlin”",
  },
  play: async ({ canvasElement }) => {
    await userEvent.type(within(canvasElement).getByRole("combobox"), "Kotlin");
    await within(canvasElement.ownerDocument.body).findByText(
      "No results for “Kotlin”",
    );
  },
};

export const Invalid: Story = {
  args: { isInvalid: true, errorMessage: "Choose a city." },
};

export const Disabled: Story = {
  args: { isDisabled: true, defaultInputValue: "Lyon" },
};

// The reference preview: the open list with the marked matches. The play types the query, as a user does.
export const Reference: Story = {
  parameters: { grid: true },
  args: { label: "City" },
  render: (args) => (
    <ComboBox {...args}>
      {PLACES.map((place) => (
        <ComboBoxItem key={place.id} id={place.id} textValue={place.value}>
          {place.before}
          <mark>{place.match}</mark>
          {place.after}
        </ComboBoxItem>
      ))}
    </ComboBox>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.type(within(canvasElement).getByRole("combobox"), "Par");
    await within(canvasElement.ownerDocument.body).findByRole("option", {
      name: /Paris/,
    });
  },
};
