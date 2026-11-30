import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { Switch } from "./Switch.tsx";

const meta = {
  title: "Forms/Switch",
  component: Switch,
  args: { children: "Email notifications" },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). The hover play marks the row with
// data-pointer-target so the visual suite places a real pointer over the same label.
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const row = within(canvasElement).getByText("Hover").closest("label");
  row?.setAttribute("data-pointer-target", "");
  return userEvent.hover(row as HTMLElement);
}
function focus() {
  return userEvent.tab();
}

export const Off: Story = {};

export const On: Story = {
  args: { defaultSelected: true },
};

export const Hover: Story = {
  args: { children: "Hover" },
  tags: ["pointer-hover"],
  play: hover,
};

export const Focus: Story = {
  args: { children: "Focus", defaultSelected: true },
  play: focus,
};

export const Disabled: Story = {
  args: { children: "Disabled", isDisabled: true },
};

export const DisabledOn: Story = {
  args: { children: "Disabled on", isDisabled: true, defaultSelected: true },
};

// Static layout of the reference preview: the settings as a column (hover and focus are the dedicated
// stories above, design.md D11).
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-list">
      <Switch defaultSelected>Email notifications</Switch>
      <Switch>Weekly digest</Switch>
      <Switch isDisabled>Disabled</Switch>
      <Switch isDisabled defaultSelected>
        Disabled on
      </Switch>
    </div>
  ),
};
