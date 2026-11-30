import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInThemes,
} from "../../test/helpers.tsx";
import { Switch } from "./Switch.tsx";

// A switch whose value a parent state holds (a controlled switch).
function ControlledSwitch() {
  const [on, setOn] = useState(false);
  return (
    <Switch isSelected={on} onChange={setOn}>
      Weekly digest
    </Switch>
  );
}

describe("Switch", () => {
  it("is announced as a switch with its label as the name", () => {
    render(<Switch>Email notifications</Switch>);
    const toggle = screen.getByRole("switch", { name: "Email notifications" });
    expect(toggle).not.toBeChecked();
  });

  it("toggles when pressed and reports the on state", async () => {
    const onChange = vi.fn();
    const { container } = render(
      <Switch onChange={onChange}>Email notifications</Switch>,
    );
    await userEvent.click(screen.getByText("Email notifications"));
    expect(onChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole("switch")).toBeChecked();
    expect(container.querySelector(".psmc-ui-switch")).toHaveAttribute(
      "data-selected",
    );
  });

  it("toggles with the Space key on the focused switch", async () => {
    render(<Switch>Email notifications</Switch>);
    await keyboard.tab();
    const toggle = screen.getByRole("switch");
    expect(toggle).toHaveFocus();
    await keyboard.press(" ");
    expect(toggle).toBeChecked();
    await keyboard.press(" ");
    expect(toggle).not.toBeChecked();
  });

  it("does not toggle and is not focusable when disabled", async () => {
    const onChange = vi.fn();
    const { container } = render(
      <Switch isDisabled onChange={onChange}>
        Disabled
      </Switch>,
    );
    await userEvent.click(screen.getByText("Disabled"));
    expect(onChange).not.toHaveBeenCalled();
    await keyboard.tab();
    expect(screen.getByRole("switch")).not.toHaveFocus();
    expect(container.querySelector(".psmc-ui-switch")).toHaveAttribute(
      "data-disabled",
    );
  });

  it("starts on when defaultSelected is set", () => {
    render(<Switch defaultSelected>On</Switch>);
    expect(screen.getByRole("switch")).toBeChecked();
  });

  it("forwards the ref to the label element", () => {
    const ref = createRef<HTMLLabelElement>();
    render(<Switch ref={ref}>Name</Switch>);
    expect(ref.current).toBeInstanceOf(HTMLLabelElement);
  });

  it("keeps the controlled value in a parent state", async () => {
    render(<ControlledSwitch />);
    await userEvent.click(screen.getByText("Weekly digest"));
    expect(screen.getByRole("switch")).toBeChecked();
  });

  it("passes axe in the off, on and disabled states", async () => {
    const off = render(<Switch>Off</Switch>);
    await expectNoAxeViolations(off.container);
    off.unmount();
    const on = render(<Switch defaultSelected>On</Switch>);
    await expectNoAxeViolations(on.container);
    on.unmount();
    const disabled = render(<Switch isDisabled>Disabled</Switch>);
    await expectNoAxeViolations(disabled.container);
  });

  it("renders in both themes", () => {
    renderInThemes(<Switch defaultSelected>Theme</Switch>, (theme) => {
      expect(document.documentElement).toHaveAttribute("data-theme", theme);
      expect(screen.getByRole("switch")).toBeChecked();
    });
  });
});
