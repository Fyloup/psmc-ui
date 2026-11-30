import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { Button } from "../Button/Button.tsx";
import { DialogTrigger } from "../Popover/index.ts";
import { Dialog, Modal, type ModalSize } from "./index.ts";

const meta = {
  title: "Overlays/Modal",
  component: Modal,
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

// The modal opens from its trigger. The open state is produced by a click in the play function, and
// the scrim and card are portalled to document.body, so the full-page screenshot includes them.
function openModal({ canvasElement }: { canvasElement: HTMLElement }) {
  return userEvent.click(within(canvasElement).getByRole("button"));
}

function DeleteProject(props: {
  size?: ModalSize;
  isOpen?: boolean;
  alert?: boolean;
}) {
  return (
    <DialogTrigger isOpen={props.isOpen}>
      <Button variant="secondary">Delete project</Button>
      <Modal size={props.size}>
        <Dialog
          title="Delete this project?"
          role={props.alert ? "alertdialog" : undefined}
          actions={
            <>
              <Button variant="secondary" slot="close">
                Cancel
              </Button>
              <Button variant="primary">Delete project</Button>
            </>
          }
        >
          “HR portal” and its 24 files will be removed for everyone. This can’t
          be undone.
        </Dialog>
      </Modal>
    </DialogTrigger>
  );
}

export const Default: Story = {
  render: () => <DeleteProject />,
};

export const Open: Story = {
  render: () => <DeleteProject />,
  play: openModal,
};

export const OpenMd: Story = {
  render: () => <DeleteProject size="md" />,
  play: openModal,
};

// An alert dialog has no close button and is not dismissable (React Aria's default, isDismissable unset).
export const Alert: Story = {
  render: () => <DeleteProject alert />,
  play: openModal,
};

// The reference preview shows the card open on its scrim. isOpen holds it open.
export const Reference: Story = {
  render: () => <DeleteProject isOpen />,
};
