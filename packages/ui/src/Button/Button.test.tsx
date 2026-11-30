import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, expectTypeOf, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { Button, type ButtonProps } from "./Button.tsx";

describe("Button", () => {
  it("renders the primary medium variant by default", () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveClass(
      "psmc-ui-button",
      "psmc-ui-button--primary",
      "psmc-ui-button--md",
    );
  });

  it("calls onPress when Enter is pressed on the focused button", async () => {
    const onPress = vi.fn();
    render(<Button onPress={onPress}>Save</Button>);
    await keyboard.tab();
    await keyboard.press("{Enter}");
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("does not press and is marked when isDisabled", async () => {
    const onPress = vi.fn();
    render(
      <Button isDisabled onPress={onPress}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveAttribute("data-disabled");
    await keyboard.tab();
    expect(button).not.toHaveFocus();
    expect(onPress).not.toHaveBeenCalled();
  });

  it("keeps focus and blocks presses while isPending, with a labelled spinner inside the button", async () => {
    const onPress = vi.fn();
    render(
      <Button isPending pendingLabel="Loading" onPress={onPress}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: /Save/ });
    expect(button).toHaveAttribute("data-pending");
    // The spinner is a progressbar labelled with pendingLabel, and React Aria composes it into the name.
    expect(button).toHaveAccessibleName("Save Loading");
    expect(button).toContainElement(
      screen.getByRole("progressbar", { name: "Loading" }),
    );
    await keyboard.tab();
    expect(button).toHaveFocus();
    await keyboard.press("{Enter}");
    expect(onPress).not.toHaveBeenCalled();
  });

  it("composes the pending name from the label and the spinner for a text button", () => {
    render(<Button isPending>Save changes</Button>);
    expect(screen.getByRole("button")).toHaveAccessibleName(
      "Save changes Loading",
    );
  });

  it("names a text button from its label when it is not pending", () => {
    render(<Button>Save changes</Button>);
    expect(screen.getByRole("button")).toHaveAccessibleName("Save changes");
  });

  it("keeps a consumer aria-label as the name, without the label span", () => {
    render(<Button aria-label="Save">Save changes</Button>);
    expect(screen.getByRole("button")).toHaveAccessibleName("Save");
  });

  it("forwards the ref to the button element", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Save</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it("applies a render-prop className and keeps the PSMC classes", () => {
    render(
      <Button
        className={({ isPressed }) => (isPressed ? "is-custom" : "custom")}
      >
        Save
      </Button>,
    );
    const button = screen.getByRole("button");
    expect(button).toHaveClass("psmc-ui-button", "custom");
  });

  it("renders the start and end icons", () => {
    render(
      <Button
        startIcon={<span data-testid="start" />}
        endIcon={<span data-testid="end" />}
      >
        Save
      </Button>,
    );
    expect(screen.getByTestId("start")).toBeInTheDocument();
    expect(screen.getByTestId("end")).toBeInTheDocument();
  });

  it("types only React Aria behaviour props (no onClick, disabled or loading)", () => {
    expectTypeOf<ButtonProps>().toHaveProperty("onPress");
    expectTypeOf<ButtonProps>().toHaveProperty("isPending");
    expectTypeOf<ButtonProps>().toHaveProperty("isDisabled");
    // @ts-expect-error onClick is React Aria onPress
    const a = <Button onClick={() => undefined}>Save</Button>;
    // @ts-expect-error disabled is React Aria isDisabled
    const b = <Button disabled>Save</Button>;
    // @ts-expect-error loading is React Aria isPending
    const c = <Button loading>Save</Button>;
    expect([a, b, c]).toHaveLength(3);
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(theme, <Button>Save</Button>);
    expect(screen.getByRole("button")).toBeInTheDocument();
    resetTheme();
  });

  it("has no axe violations for each variant", async () => {
    const { container } = render(
      <>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="tertiary">Tertiary</Button>
      </>,
    );
    await expectNoAxeViolations(container);
  });
});
