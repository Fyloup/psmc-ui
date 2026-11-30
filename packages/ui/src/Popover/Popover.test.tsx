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
import { Dialog } from "../Modal/index.ts";
import { DialogTrigger, Popover } from "./index.ts";

function Example() {
  return (
    <DialogTrigger>
      <Button variant="secondary">Availability</Button>
      <Popover>
        <Dialog title="Available from January 2027">
          Open to freelance missions of 3 to 6 months.
        </Dialog>
      </Popover>
    </DialogTrigger>
  );
}

describe("Popover", () => {
  it("opens from its trigger with Enter and names the dialog from its title", async () => {
    render(<Example />);
    await keyboard.tab();
    await keyboard.press("{Enter}");
    const dialog = await screen.findByRole("dialog", {
      name: "Available from January 2027",
    });
    expect(dialog.closest(".psmc-ui-popover")).not.toBeNull();
    expect(dialog).toHaveClass("psmc-ui-dialog");
  });

  it("closes on an outside click and returns focus to the trigger", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Availability" });
    await userEvent.click(trigger);
    expect(
      await screen.findByRole("dialog", {
        name: "Available from January 2027",
      }),
    ).toBeInTheDocument();
    await userEvent.click(document.body);
    expect(
      screen.queryByRole("dialog", { name: "Available from January 2027" }),
    ).toBeNull();
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Availability" });
    await keyboard.tab();
    await keyboard.press("{Enter}");
    await screen.findByRole("dialog");
    await keyboard.press("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("has no close button, because a popover is not a modal", async () => {
    render(<Example />);
    await keyboard.tab();
    await keyboard.press("{Enter}");
    await screen.findByRole("dialog");
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  });

  it.each(THEMES)("renders under data-theme=%s", async (theme) => {
    renderInTheme(theme, <Example />);
    await keyboard.tab();
    await keyboard.press("{Enter}");
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    resetTheme();
  });

  it("has no axe violations when open", async () => {
    const { container } = render(<Example />);
    await keyboard.tab();
    await keyboard.press("{Enter}");
    await screen.findByRole("dialog");
    await expectNoAxeViolations(document.body);
    await expectNoAxeViolations(container);
  });
});
