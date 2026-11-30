import { ArrowRight, Info } from "@<owner>/psmc-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { Button } from "../Button/Button.tsx";
import { Dialog } from "../Modal/index.ts";
import { DialogTrigger, Popover } from "./index.ts";

const meta = {
  title: "Overlays/Popover",
  component: Popover,
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

// The popover opens from its trigger. The open state is produced by a click in the play function, and
// the overlay is portalled to document.body, so the full-page screenshot includes it (design.md D11).
function openPopover({ canvasElement }: { canvasElement: HTMLElement }) {
  return userEvent.click(within(canvasElement).getByRole("button"));
}

function Availability(props: {
  isOpen?: boolean;
  placement?: "bottom" | "bottom start";
}) {
  return (
    <DialogTrigger isOpen={props.isOpen}>
      <Button variant="secondary" startIcon={<Info aria-hidden="true" />}>
        Availability
      </Button>
      <Popover placement={props.placement}>
        <Dialog
          title="Available from January 2027"
          actions={
            <Button
              variant="tertiary"
              size="sm"
              endIcon={<ArrowRight aria-hidden="true" />}
            >
              Book a call
            </Button>
          }
        >
          Open to freelance missions of 3 to 6 months, remote or in Paris.
        </Dialog>
      </Popover>
    </DialogTrigger>
  );
}

export const Default: Story = {
  render: () => <Availability />,
};

export const Open: Story = {
  render: () => <Availability />,
  play: openPopover,
};

// The reference preview shows the popover open beside its trigger. isOpen holds it open, as the
// static state of the preview.
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-row psmc-ui-story-room-top">
      <Availability isOpen placement="bottom start" />
    </div>
  ),
};

// The trigger sits on the bottom edge of the viewport, so there is no room below and React Aria
// flips the popover above it. tests/visual/overlays.spec.ts checks the flip and the gap.
export const Flip: Story = {
  render: () => (
    <div style={{ position: "fixed", bottom: 0, left: 0 }}>
      <Availability />
    </div>
  ),
};
