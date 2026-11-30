import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { Button } from "../Button/Button.tsx";
import { DialogTrigger } from "../Popover/index.ts";
import { Dialog, Modal } from "./index.ts";

function Example({
  role,
  isDismissable,
  size,
}: {
  role?: "dialog" | "alertdialog";
  isDismissable?: boolean;
  size?: "sm" | "md";
}) {
  return (
    <DialogTrigger>
      <Button variant="secondary">Delete project</Button>
      <Modal isDismissable={isDismissable} size={size}>
        <Dialog
          role={role}
          title="Delete project"
          actions={
            <>
              <Button variant="secondary" slot="close">
                Cancel
              </Button>
              <Button variant="primary">Delete project</Button>
            </>
          }
        >
          The project and its files will be removed for everyone.
        </Dialog>
      </Modal>
    </DialogTrigger>
  );
}

async function open() {
  await keyboard.tab();
  await keyboard.press("{Enter}");
  return screen.findByRole("dialog", { name: "Delete project" });
}

describe("Modal", () => {
  it("opens from its trigger, names the dialog from its title and shows the card sizes", async () => {
    render(<Example />);
    const dialog = await open();
    expect(dialog.closest(".psmc-ui-modal")).toHaveClass("psmc-ui-modal--sm");
    expect(dialog).toHaveClass("psmc-ui-dialog");
  });

  it("renders the md size class", async () => {
    render(<Example size="md" />);
    await open();
    expect(document.querySelector(".psmc-ui-modal")).toHaveClass(
      "psmc-ui-modal--md",
    );
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Delete project" });
    await open();
    await keyboard.press("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("traps focus: tabbing past the last element wraps to the first in the dialog", async () => {
    render(<Example />);
    await open();
    const close = screen.getByRole("button", { name: "Close" });
    const actions = screen.getAllByRole("button").filter((b) => b !== close);
    const last = actions[actions.length - 1]!;
    last.focus();
    expect(last).toHaveFocus();
    await keyboard.tab();
    expect(close).toHaveFocus();
    await keyboard.shiftTab();
    expect(last).toHaveFocus();
  });

  it("closes from the close button and returns focus to the trigger", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Delete project" });
    await open();
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("closes on an outside click only when dismissable", async () => {
    const { unmount } = render(<Example isDismissable />);
    await open();
    const overlay = document.querySelector(".psmc-ui-modal-overlay");
    await userEvent.click(overlay!);
    expect(screen.queryByRole("dialog")).toBeNull();
    unmount();
  });

  // Alert dialogs are not dismissable: isDismissable stays unset, which is React Aria's default.
  it("alertdialog has no close button and stays open on an outside click", async () => {
    render(<Example role="alertdialog" />);
    await keyboard.tab();
    await keyboard.press("{Enter}");
    const dialog = await screen.findByRole("alertdialog", {
      name: "Delete project",
    });
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
    await userEvent.click(document.querySelector(".psmc-ui-modal-overlay")!);
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  });

  it.each(THEMES)("renders under data-theme=%s", async (theme) => {
    renderInTheme(theme, <Example />);
    await open();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    resetTheme();
  });

  it("has no axe violations when open", async () => {
    render(<Example />);
    await open();
    await expectNoAxeViolations(document.body);
  });
});
