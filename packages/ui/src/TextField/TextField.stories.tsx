import { Check, Search } from "@<owner>/psmc-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { TextArea, TextField } from "./TextField.tsx";

const meta = {
  title: "Forms/TextField",
  component: TextField,
  args: { label: "Email", placeholder: "name@company.com" },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). Hover stories are tagged
// pointer-hover, and the play marks the hovered input with data-pointer-target so the visual suite
// places a real pointer over the same element.
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const input = within(canvasElement).getByRole("textbox");
  input.setAttribute("data-pointer-target", "");
  return userEvent.hover(input);
}
function focus() {
  return userEvent.tab();
}

export const Default: Story = {
  args: { defaultValue: "jeanne@company.com" },
};

export const Hover: Story = {
  args: { defaultValue: "jeanne@company.com" },
  tags: ["pointer-hover"],
  play: hover,
};

export const Focus: Story = {
  args: { defaultValue: "jeanne@company.com" },
  play: focus,
};

export const Optional: Story = {
  args: { label: "Website", isOptional: true, placeholder: "psmc.dev" },
};

export const Required: Story = {
  args: { label: "Email", isRequired: true },
};

export const WithDescription: Story = {
  args: {
    label: "Name",
    description: "As it appears on your CV.",
    defaultValue: "Philippe Sirvente-Maroto",
  },
};

export const Invalid: Story = {
  args: {
    label: "Phone",
    isInvalid: true,
    defaultValue: "06 12 34",
    errorMessage: "Enter a 10-digit phone number.",
  },
};

export const Disabled: Story = {
  args: { label: "Company", isDisabled: true, defaultValue: "Acme" },
};

export const ReadOnly: Story = {
  args: { label: "Reference", isReadOnly: true, defaultValue: "PSMC-2026-014" },
};

export const Prefix: Story = {
  args: {
    label: "Search",
    placeholder: "Search",
    prefix: <Search aria-hidden="true" />,
  },
};

export const Suffix: Story = {
  args: {
    label: "Status",
    defaultValue: "Ready",
    suffix: <Check aria-hidden="true" />,
  },
};

export const TextAreaDefault: Story = {
  name: "TextArea / Default",
  render: (args) => <TextArea {...args} />,
  args: {
    label: "Message",
    placeholder:
      "Two or three sentences about the project, its scope and timing.",
    description: "Max. 500 characters.",
  },
};

export const TextAreaHover: Story = {
  name: "TextArea / Hover",
  render: (args) => <TextArea {...args} />,
  args: {
    label: "Message",
    placeholder:
      "Two or three sentences about the project, its scope and timing.",
  },
  tags: ["pointer-hover"],
  play: hover,
};

export const TextAreaFocus: Story = {
  name: "TextArea / Focus",
  render: (args) => <TextArea {...args} />,
  args: {
    label: "Message",
    placeholder:
      "Two or three sentences about the project, its scope and timing.",
  },
  play: focus,
};

export const TextAreaInvalid: Story = {
  name: "TextArea / Invalid",
  render: (args) => <TextArea {...args} />,
  args: {
    label: "Message",
    isInvalid: true,
    errorMessage: "Enter at least 20 characters.",
    defaultValue: "Hello",
  },
};

export const TextAreaDisabled: Story = {
  name: "TextArea / Disabled",
  render: (args) => <TextArea {...args} />,
  args: { label: "Message", isDisabled: true, defaultValue: "Closed" },
};

// Static layout of the reference preview: the six fields in two columns (reference .psmc-cols).
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-cols">
      <TextField
        label="Name"
        description="As it appears on your CV."
        defaultValue="Philippe Sirvente-Maroto"
      />
      <TextField label="Email" placeholder="name@company.com" />
      <TextField label="Website" isOptional defaultValue="psmc.dev" />
      <TextField
        label="Phone"
        isInvalid
        defaultValue="06 12 34"
        errorMessage="Enter a 10-digit phone number."
      />
      <TextField label="Company" isDisabled defaultValue="Acme" />
      <TextArea
        label="Message"
        placeholder="Two or three sentences about the project, its scope and timing."
        description="Max. 500 characters."
      />
    </div>
  ),
};
