import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { userEvent, within } from "storybook/test";
import {
  type PsmcToastContent,
  UNSTABLE_ToastQueue,
  UNSTABLE_ToastRegion,
} from "./Toast.tsx";

// The toasts are added without a timeout, so no screenshot depends on a timer (quality-gates spec). The region is
// placed in the story flow by a story-only rule (preview.css), and the toasts are queued when the story mounts.
function ToastStage({ toasts = [] }: { toasts?: PsmcToastContent[] }) {
  const [queue] = useState(
    () => new UNSTABLE_ToastQueue<PsmcToastContent>({ maxVisibleToasts: 3 }),
  );
  useEffect(() => {
    for (const toast of toasts) {
      queue.add(toast);
    }
  }, [queue, toasts]);
  return <UNSTABLE_ToastRegion queue={queue} />;
}

const meta = {
  title: "Status/Toast",
  component: ToastStage,
  args: { toasts: [] },
} satisfies Meta<typeof ToastStage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {
  args: {
    toasts: [
      {
        title: "Project published",
        description: "The page is live on the web.",
      },
    ],
  },
};

export const Success: Story = {
  args: {
    toasts: [
      {
        title: "Message sent",
        description: "I’ll reply within two working days.",
        status: "success",
      },
    ],
  },
};

export const Danger: Story = {
  args: {
    toasts: [
      {
        title: "Upload failed",
        description: "cv-2026.pdf is larger than 10 MB.",
        status: "danger",
      },
    ],
  },
};

// One action at most, as a tertiary button under the text.
export const WithAction: Story = {
  args: {
    toasts: [
      {
        title: "Project archived",
        action: { label: "Undo", onPress: () => {} },
      },
    ],
  },
};

// The reference preview: a success, an action and a danger toast, stacked. The queue shows the newest toast first,
// so the toasts are added from the bottom of the stack to the top.
export const Reference: Story = {
  parameters: { grid: true },
  args: {
    toasts: [
      {
        title: "Upload failed",
        description: "cv-2026.pdf is larger than 10 MB.",
        status: "danger",
      },
      {
        title: "Project archived",
        action: { label: "Undo", onPress: () => {} },
      },
      {
        title: "Message sent",
        description: "I’ll reply within two working days.",
        status: "success",
      },
    ],
  },
};

// Keyboard focus reaches the action of the toast.
export const Focus: Story = {
  args: {
    toasts: [
      {
        title: "Project archived",
        action: { label: "Undo", onPress: () => {} },
      },
    ],
  },
  play: async ({ canvasElement }) => {
    await within(canvasElement.ownerDocument.body).findByRole("button", {
      name: "Undo",
    });
    await userEvent.tab();
  },
};
