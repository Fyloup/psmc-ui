import { ArrowRight, Download } from "@<owner>/psmc-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { Button } from "./Button.tsx";

const meta = {
  title: "Actions/Button",
  component: Button,
  args: { children: "Save changes" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction, so React Aria sets data-hovered and
// data-focus-visible (design.md D11). Disabled and pending use the props directly.
// Stories tagged pointer-hover get a real pointer position from the visual suite after play, because
// Chrome re-evaluates hover at the last pointer position once fonts or layout settle (tests/visual).
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  return userEvent.hover(within(canvasElement).getByRole("button"));
}
function focus() {
  return userEvent.tab();
}

// The preview keeps the arrow-right end icon on secondary and tertiary in every state. The spinner
// replaces only the start icon while pending (preview.html, Button).
export const Primary: Story = { args: { variant: "primary" } };
export const Secondary: Story = {
  args: { variant: "secondary", endIcon: <ArrowRight aria-hidden="true" /> },
};
export const Tertiary: Story = {
  args: {
    variant: "tertiary",
    children: "Read more",
    endIcon: <ArrowRight aria-hidden="true" />,
  },
};

export const PrimaryHover: Story = {
  args: { variant: "primary" },
  tags: ["pointer-hover"],
  play: hover,
};
export const SecondaryHover: Story = {
  args: { variant: "secondary", endIcon: <ArrowRight aria-hidden="true" /> },
  tags: ["pointer-hover"],
  play: hover,
};
export const TertiaryHover: Story = {
  args: {
    variant: "tertiary",
    children: "Read more",
    endIcon: <ArrowRight aria-hidden="true" />,
  },
  tags: ["pointer-hover"],
  play: hover,
};

export const PrimaryFocus: Story = {
  args: { variant: "primary" },
  play: focus,
};
export const SecondaryFocus: Story = {
  args: { variant: "secondary", endIcon: <ArrowRight aria-hidden="true" /> },
  play: focus,
};
export const TertiaryFocus: Story = {
  args: {
    variant: "tertiary",
    children: "Read more",
    endIcon: <ArrowRight aria-hidden="true" />,
  },
  play: focus,
};

export const PrimaryDisabled: Story = {
  args: { variant: "primary", isDisabled: true },
};
export const SecondaryDisabled: Story = {
  args: {
    variant: "secondary",
    isDisabled: true,
    endIcon: <ArrowRight aria-hidden="true" />,
  },
};
export const TertiaryDisabled: Story = {
  args: {
    variant: "tertiary",
    isDisabled: true,
    children: "Read more",
    endIcon: <ArrowRight aria-hidden="true" />,
  },
};

export const PrimaryPending: Story = {
  args: { variant: "primary", isPending: true, pendingLabel: "Loading" },
};
export const SecondaryPending: Story = {
  args: {
    variant: "secondary",
    isPending: true,
    pendingLabel: "Loading",
    endIcon: <ArrowRight aria-hidden="true" />,
  },
};
export const TertiaryPending: Story = {
  args: {
    variant: "tertiary",
    isPending: true,
    pendingLabel: "Loading",
    children: "Read more",
    endIcon: <ArrowRight aria-hidden="true" />,
  },
};

export const SizeSm: Story = { args: { variant: "primary", size: "sm" } };
export const SizeMd: Story = { args: { variant: "primary", size: "md" } };
export const SizeLg: Story = { args: { variant: "primary", size: "lg" } };

export const WithIcons: Story = {
  args: {
    variant: "primary",
    children: "Download CV",
    startIcon: <Download aria-hidden="true" />,
  },
};

// Static layout of the reference preview. Hover and focus cells are the dedicated stories above,
// because a static story cannot show an interaction state without faking it (design.md D11).
// Row and column labels are styled by the .psmc-ui-story-grid > span rule in the Storybook preview.css.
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
        <Button startIcon={<Download aria-hidden="true" />}>Primary</Button>
        <Button isDisabled startIcon={<Download aria-hidden="true" />}>
          Primary
        </Button>
        <Button isPending startIcon={<Download aria-hidden="true" />}>
          Primary
        </Button>
        <span>Secondary</span>
        <Button variant="secondary" endIcon={<ArrowRight aria-hidden="true" />}>
          Secondary
        </Button>
        <Button
          variant="secondary"
          isDisabled
          endIcon={<ArrowRight aria-hidden="true" />}
        >
          Secondary
        </Button>
        <Button
          variant="secondary"
          isPending
          endIcon={<ArrowRight aria-hidden="true" />}
        >
          Secondary
        </Button>
        <span>Tertiary</span>
        <Button variant="tertiary" endIcon={<ArrowRight aria-hidden="true" />}>
          Tertiary
        </Button>
        <Button
          variant="tertiary"
          isDisabled
          endIcon={<ArrowRight aria-hidden="true" />}
        >
          Tertiary
        </Button>
        <Button
          variant="tertiary"
          isPending
          endIcon={<ArrowRight aria-hidden="true" />}
        >
          Tertiary
        </Button>
      </div>
      <div className="psmc-ui-story-grid">
        <span>Sizes</span>
        <div className="psmc-ui-story-row">
          <Button size="sm" startIcon={<Download aria-hidden="true" />}>
            Small 36
          </Button>
          <Button size="md" startIcon={<Download aria-hidden="true" />}>
            Medium 44
          </Button>
          <Button size="lg" startIcon={<Download aria-hidden="true" />}>
            Large 52
          </Button>
        </div>
      </div>
    </div>
  ),
};
