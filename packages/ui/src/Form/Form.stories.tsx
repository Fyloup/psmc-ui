import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { TextField } from "../TextField/TextField.tsx";
import { Form } from "./Form.tsx";

const meta = {
  title: "Forms/Form",
  component: Form,
  args: {
    variant: "card",
    title: "Contact",
    actions: (
      <>
        <Button variant="primary" type="submit">
          Send message
        </Button>
        <Button variant="tertiary" type="button">
          Cancel
        </Button>
      </>
    ),
    children: (
      <>
        <TextField label="Name" name="name" defaultValue="Jeanne Martin" />
        <TextField label="Email" name="email" placeholder="name@company.com" />
        <TextField label="Company" name="company" isOptional />
      </>
    ),
  },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Card: Story = {
  args: { intro: "We reply within a working day." },
};

export const Plain: Story = {
  args: { variant: "plain", title: undefined },
};

// The email error comes from React Aria validationErrors, as a server would return it. The field shows
// it in the PSMC error style.
export const ServerError: Story = {
  args: {
    validationErrors: { email: "Address already used" },
    children: (
      <>
        <TextField label="Name" name="name" defaultValue="Jeanne Martin" />
        <TextField
          label="Email"
          name="email"
          defaultValue="jeanne@company.com"
        />
      </>
    ),
  },
};

// The reference preview's Form. Its top-of-form error summary is not built: React Aria provides no
// summary, and psmc-ui adds no validation behaviour (design.md D9). The summary block is the known gap.
export const Reference: Story = {
  parameters: {
    grid: true,
    docs: {
      description: {
        story:
          "Reproduces the Form preview without its error summary block (design.md D9). The summary is a known gap: React Aria has no summary primitive, and psmc-ui adds no validation behaviour.",
      },
    },
  },
  args: {
    validationErrors: {
      email: "Enter a valid email address, like name@company.com.",
    },
    children: (
      <>
        <TextField label="Name" name="name" defaultValue="Jeanne Martin" />
        <TextField label="Email" name="email" defaultValue="jeanne@" />
        <TextField label="Company" name="company" isOptional />
      </>
    ),
  },
};
