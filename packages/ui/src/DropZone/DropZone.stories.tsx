import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent } from "storybook/test";
import { Button } from "../Button/Button.tsx";
import { DropZone, FileTrigger } from "./index.ts";

const meta = {
  title: "Forms/DropZone",
  component: DropZone,
  args: {
    title: "Drop your CV here",
    description: "PDF or DOCX, up to 10 MB.",
    children: (
      <FileTrigger acceptedFileTypes={["application/pdf"]} onSelect={() => {}}>
        <Button variant="secondary" size="sm">
          Choose file
        </Button>
      </FileTrigger>
    ),
    "aria-label": "CV upload",
  },
} satisfies Meta<typeof DropZone>;

export default meta;
type Story = StoryObj<typeof meta>;

// Real drag events: a DataTransfer holding a file is dragged over the zone, so React Aria sets
// data-drop-target. The events reach React through the DOM, as a browser drag would.
function dragFileOver(zone: HTMLElement) {
  const dataTransfer = new DataTransfer();
  dataTransfer.items.add(
    new File(["cv"], "cv-2026.pdf", { type: "application/pdf" }),
  );
  zone.dispatchEvent(
    new DragEvent("dragenter", {
      bubbles: true,
      cancelable: true,
      dataTransfer,
    }),
  );
  zone.dispatchEvent(
    new DragEvent("dragover", {
      bubbles: true,
      cancelable: true,
      dataTransfer,
    }),
  );
}
function dropTarget({ canvasElement }: { canvasElement: HTMLElement }) {
  const zone = canvasElement.querySelector<HTMLElement>(".psmc-ui-dropzone");
  if (zone) dragFileOver(zone);
}
function focus() {
  return userEvent.tab();
}

export const Default: Story = {};

// The zone is a drop target while a file is dragged over it (data-drop-target).
export const DropTarget: Story = {
  play: dropTarget,
};

// Tab reaches the Choose file button inside the zone, and the zone shows the focus ring.
export const Focus: Story = {
  play: focus,
};

export const Disabled: Story = {
  args: { isDisabled: true },
};

// The reference preview: a zone at rest and a zone with a file over it.
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-cols">
      <DropZone
        title="Drop your CV here"
        description="PDF or DOCX, up to 10 MB."
        aria-label="CV upload"
      >
        <FileTrigger
          acceptedFileTypes={["application/pdf"]}
          onSelect={() => {}}
        >
          <Button variant="secondary" size="sm">
            Choose file
          </Button>
        </FileTrigger>
      </DropZone>
      <DropZone
        title="Release to upload"
        description="cv-2026.pdf"
        aria-label="CV upload target"
      />
    </div>
  ),
  play: ({ canvasElement }) => {
    const zones =
      canvasElement.querySelectorAll<HTMLElement>(".psmc-ui-dropzone");
    const target = zones[1];
    if (target) dragFileOver(target);
  },
};
