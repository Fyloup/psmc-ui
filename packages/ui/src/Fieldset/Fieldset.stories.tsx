import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextField } from "../TextField/TextField.tsx";
import { Fieldset } from "./Fieldset.tsx";

const meta = {
  title: "Forms/Fieldset",
  component: Fieldset,
  args: {
    legend: "Address",
    children: (
      <>
        <TextField label="Street" name="street" />
        <TextField label="City" name="city" />
        <TextField label="Postal code" name="postal" />
      </>
    ),
  },
} satisfies Meta<typeof Fieldset>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
