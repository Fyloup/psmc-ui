import { ArrowUp, AtSign, Download, Save } from "@<owner>/psmc-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { IconButton } from "./IconButton.tsx";

const meta = {
  title: "Actions/IconButton",
  component: IconButton,
  args: { label: "Email", children: <AtSign aria-hidden="true" /> },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). Keyboard focus opens the PSMC
// tooltip at once, so the focus stories show the label tooltip as well. Hover stories are tagged
// pointer-hover (a real pointer is placed over the button by the visual suite) and tooltip-open (the
// suite waits for the label tooltip, which React Aria opens after its 1.5s hover delay).
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  return userEvent.hover(within(canvasElement).getByRole("button"));
}
function focus() {
  return userEvent.tab();
}

export const Primary: Story = {
  args: {
    variant: "primary",
    label: "Download",
    children: <Download aria-hidden="true" />,
  },
};
export const Secondary: Story = {
  args: {
    variant: "secondary",
    label: "Email",
    children: <AtSign aria-hidden="true" />,
  },
};
export const Tertiary: Story = {
  args: {
    variant: "tertiary",
    label: "Back to top",
    children: <ArrowUp aria-hidden="true" />,
  },
};

export const PrimaryHover: Story = {
  args: {
    variant: "primary",
    label: "Download",
    children: <Download aria-hidden="true" />,
  },
  tags: ["pointer-hover", "tooltip-open"],
  play: hover,
};
export const SecondaryHover: Story = {
  args: {
    variant: "secondary",
    label: "Email",
    children: <AtSign aria-hidden="true" />,
  },
  tags: ["pointer-hover", "tooltip-open"],
  play: hover,
};
export const TertiaryHover: Story = {
  args: {
    variant: "tertiary",
    label: "Back to top",
    children: <ArrowUp aria-hidden="true" />,
  },
  tags: ["pointer-hover", "tooltip-open"],
  play: hover,
};

export const PrimaryFocus: Story = {
  args: {
    variant: "primary",
    label: "Download",
    children: <Download aria-hidden="true" />,
  },
  play: focus,
};
export const SecondaryFocus: Story = {
  args: {
    variant: "secondary",
    label: "Email",
    children: <AtSign aria-hidden="true" />,
  },
  play: focus,
};
export const TertiaryFocus: Story = {
  args: {
    variant: "tertiary",
    label: "Back to top",
    children: <ArrowUp aria-hidden="true" />,
  },
  play: focus,
};

export const PrimaryDisabled: Story = {
  args: {
    variant: "primary",
    label: "Download",
    isDisabled: true,
    children: <Download aria-hidden="true" />,
  },
};
export const SecondaryDisabled: Story = {
  args: {
    variant: "secondary",
    label: "Email",
    isDisabled: true,
    children: <AtSign aria-hidden="true" />,
  },
};
export const TertiaryDisabled: Story = {
  args: {
    variant: "tertiary",
    label: "Back to top",
    isDisabled: true,
    children: <ArrowUp aria-hidden="true" />,
  },
};

export const PrimaryPending: Story = {
  args: {
    variant: "primary",
    label: "Save",
    isPending: true,
    children: <Save aria-hidden="true" />,
  },
};
export const SecondaryPending: Story = {
  args: {
    variant: "secondary",
    label: "Save",
    isPending: true,
    children: <Save aria-hidden="true" />,
  },
};
export const TertiaryPending: Story = {
  args: {
    variant: "tertiary",
    label: "Save",
    isPending: true,
    children: <Save aria-hidden="true" />,
  },
};

export const SizeSm: Story = {
  args: {
    size: "sm",
    label: "Back to top",
    children: <ArrowUp aria-hidden="true" />,
  },
};
export const SizeMd: Story = {
  args: {
    size: "md",
    label: "Back to top",
    children: <ArrowUp aria-hidden="true" />,
  },
};
export const SizeLg: Story = {
  args: {
    size: "lg",
    label: "Back to top",
    children: <ArrowUp aria-hidden="true" />,
  },
};

// Static layout of the reference preview: the variants as rows, the states as columns, then the sizes.
// Hover and focus columns are the dedicated stories above (design.md D11).
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-stack">
      <div className="psmc-ui-story-grid">
        <span />
        <span>Default</span>
        <span>Disabled</span>
        <span>Loading</span>
        <span>Primary</span>
        <IconButton variant="primary" label="Primary Default">
          <Download aria-hidden="true" />
        </IconButton>
        <IconButton variant="primary" label="Primary Disabled" isDisabled>
          <Download aria-hidden="true" />
        </IconButton>
        <IconButton variant="primary" label="Primary Loading" isPending>
          <Download aria-hidden="true" />
        </IconButton>
        <span>Secondary</span>
        <IconButton variant="secondary" label="Secondary Default">
          <AtSign aria-hidden="true" />
        </IconButton>
        <IconButton variant="secondary" label="Secondary Disabled" isDisabled>
          <AtSign aria-hidden="true" />
        </IconButton>
        <IconButton variant="secondary" label="Secondary Loading" isPending>
          <AtSign aria-hidden="true" />
        </IconButton>
        <span>Tertiary</span>
        <IconButton variant="tertiary" label="Tertiary Default">
          <ArrowUp aria-hidden="true" />
        </IconButton>
        <IconButton variant="tertiary" label="Tertiary Disabled" isDisabled>
          <ArrowUp aria-hidden="true" />
        </IconButton>
        <IconButton variant="tertiary" label="Tertiary Loading" isPending>
          <ArrowUp aria-hidden="true" />
        </IconButton>
      </div>
      <div className="psmc-ui-story-grid">
        <span>Sizes</span>
        <div className="psmc-ui-story-row">
          <IconButton size="sm" label="Back to top, small">
            <ArrowUp aria-hidden="true" />
          </IconButton>
          <IconButton size="md" label="Back to top, medium">
            <ArrowUp aria-hidden="true" />
          </IconButton>
          <IconButton size="lg" label="Back to top, large">
            <ArrowUp aria-hidden="true" />
          </IconButton>
        </div>
      </div>
    </div>
  ),
};
