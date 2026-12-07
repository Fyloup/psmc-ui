import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import * as ui from "../index.ts";
import {
  type PsmcToastContent,
  UNSTABLE_Toast,
  UNSTABLE_ToastQueue,
  UNSTABLE_ToastRegion,
} from "./Toast.tsx";

function regionWith(queue: UNSTABLE_ToastQueue<PsmcToastContent>) {
  return <UNSTABLE_ToastRegion queue={queue} />;
}

afterEach(() => {
  vi.useRealTimers();
});

describe("Toast", () => {
  it("renders a toast added to the queue, named by its title", async () => {
    const queue = new UNSTABLE_ToastQueue<PsmcToastContent>();
    render(regionWith(queue));
    act(() => {
      queue.add({
        title: "Message sent",
        description: "I’ll reply within two working days.",
      });
    });
    expect(await screen.findByText("Message sent")).toHaveClass(
      "psmc-ui-toast__title",
    );
    expect(screen.getByText("I’ll reply within two working days.")).toHaveClass(
      "psmc-ui-toast__description",
    );
  });

  it("shows the toast in a region landmark that F6 reaches", async () => {
    const queue = new UNSTABLE_ToastQueue<PsmcToastContent>();
    render(
      <>
        <button type="button">Before</button>
        {regionWith(queue)}
      </>,
    );
    act(() => {
      queue.add({ title: "Message sent" });
    });
    const region = await screen.findByRole("region");
    expect(region).toHaveAccessibleName();
    expect(region).toContainElement(screen.getByText("Message sent"));
    screen.getByRole("button", { name: "Before" }).focus();
    await keyboard.press("{F6}");
    expect(region.contains(document.activeElement)).toBe(true);
  });

  it("removes the toast when its close button is pressed", async () => {
    const queue = new UNSTABLE_ToastQueue<PsmcToastContent>();
    render(regionWith(queue));
    act(() => {
      queue.add({ title: "Project archived" });
    });
    await userEvent.click(
      await screen.findByRole("button", { name: "Dismiss" }),
    );
    expect(screen.queryByText("Project archived")).toBeNull();
  });

  it("calls the action's onPress when the action is pressed", async () => {
    const onPress = vi.fn();
    const queue = new UNSTABLE_ToastQueue<PsmcToastContent>();
    render(regionWith(queue));
    act(() => {
      queue.add({
        title: "Project archived",
        action: { label: "Undo", onPress },
      });
    });
    await userEvent.click(await screen.findByRole("button", { name: "Undo" }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("reaches the action with the keyboard and calls onPress with Enter", async () => {
    const onPress = vi.fn();
    const queue = new UNSTABLE_ToastQueue<PsmcToastContent>();
    render(regionWith(queue));
    act(() => {
      queue.add({
        title: "Project archived",
        action: { label: "Undo", onPress },
      });
    });
    await screen.findByText("Project archived");
    // The region is a tab stop of its own, so the action is the second one.
    await keyboard.tab();
    await keyboard.tab();
    expect(screen.getByRole("button", { name: "Undo" })).toHaveFocus();
    await keyboard.press("{Enter}");
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("closes a toast with a timeout, and keeps a toast without one", () => {
    vi.useFakeTimers();
    const queue = new UNSTABLE_ToastQueue<PsmcToastContent>();
    render(regionWith(queue));
    act(() => {
      queue.add({ title: "Saved" }, { timeout: 5000 });
      queue.add({ title: "Upload failed", status: "danger" });
    });
    expect(screen.getByText("Saved")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.queryByText("Saved")).toBeNull();
    act(() => {
      vi.advanceTimersByTime(60_000);
    });
    expect(screen.getByText("Upload failed")).toBeInTheDocument();
  });

  it("passes maxVisibleToasts to the queue, so only that many toasts are visible", async () => {
    const queue = new UNSTABLE_ToastQueue<PsmcToastContent>({
      maxVisibleToasts: 2,
    });
    render(regionWith(queue));
    act(() => {
      queue.add({ title: "First" });
      queue.add({ title: "Second" });
      queue.add({ title: "Third" });
    });
    await screen.findByText("Third");
    expect(document.querySelectorAll(".psmc-ui-toast")).toHaveLength(2);
    expect(screen.queryByText("First")).toBeNull();
  });

  it("shows the danger icon, and no status colour on the card", async () => {
    const queue = new UNSTABLE_ToastQueue<PsmcToastContent>();
    render(regionWith(queue));
    act(() => {
      queue.add({ title: "Upload failed", status: "danger" });
    });
    await screen.findByText("Upload failed");
    const toast = document.querySelector(".psmc-ui-toast");
    expect(toast?.querySelector(".psmc-ui-toast__icon--danger")).not.toBeNull();
    expect(toast).not.toHaveClass("psmc-ui-toast--danger");
    expect(toast).toHaveClass("psmc-ui-toast");
  });

  it("exports the Toast parts only under their UNSTABLE_ names", () => {
    expect("UNSTABLE_ToastRegion" in ui).toBe(true);
    expect("UNSTABLE_Toast" in ui).toBe(true);
    expect("UNSTABLE_ToastQueue" in ui).toBe(true);
    expect("ToastRegion" in ui).toBe(false);
    expect("Toast" in ui).toBe(false);
    expect("ToastQueue" in ui).toBe(false);
    // Type level: the content type is the one the queue holds.
    const content: PsmcToastContent = { title: "Saved", status: "success" };
    expect(content.title).toBe("Saved");
    expect(UNSTABLE_Toast).toBeDefined();
  });

  it("is axe-clean with a toast shown, in both themes", async () => {
    for (const theme of THEMES) {
      const queue = new UNSTABLE_ToastQueue<PsmcToastContent>();
      const { container, unmount } = renderInTheme(theme, regionWith(queue));
      act(() => {
        queue.add({
          title: "Message sent",
          description: "I’ll reply within two working days.",
        });
      });
      await screen.findByText("Message sent");
      await expectNoAxeViolations(container);
      unmount();
      resetTheme();
    }
  });
});
