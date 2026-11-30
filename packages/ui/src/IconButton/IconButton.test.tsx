import { AtSign, X } from "@<owner>/psmc-icons";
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
import { IconButton, type IconButtonProps } from "./index.ts";

describe("IconButton", () => {
  it("is named by its label and renders the secondary medium variant by default", () => {
    render(
      <IconButton label="Email">
        <AtSign />
      </IconButton>,
    );
    const button = screen.getByRole("button", { name: "Email" });
    expect(button).toHaveClass(
      "psmc-ui-icon-button",
      "psmc-ui-icon-button--secondary",
      "psmc-ui-icon-button--md",
    );
  });

  it("hides the icon from assistive technology", () => {
    const { container } = render(
      <IconButton label="Email">
        <AtSign />
      </IconButton>,
    );
    const icon = container.querySelector(".psmc-ui-icon-button__icon");
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelector("svg")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("has no title attribute, and shows its label in the PSMC tooltip on keyboard focus", async () => {
    render(
      <IconButton label="Email">
        <AtSign />
      </IconButton>,
    );
    const button = screen.getByRole("button", { name: "Email" });
    expect(button).not.toHaveAttribute("title");
    await keyboard.tab();
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip).toHaveTextContent("Email");
    expect(tooltip).toHaveClass("psmc-ui-tooltip");
    expect(button).toHaveAccessibleDescription("Email");
  });

  it("calls onPress when Enter is pressed on the focused button", async () => {
    const onPress = vi.fn();
    render(
      <IconButton label="Email" onPress={onPress}>
        <AtSign />
      </IconButton>,
    );
    await keyboard.tab();
    await keyboard.press("{Enter}");
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("does not press and is not focusable when isDisabled", async () => {
    const onPress = vi.fn();
    render(
      <IconButton label="Email" isDisabled onPress={onPress}>
        <AtSign />
      </IconButton>,
    );
    const button = screen.getByRole("button", { name: "Email" });
    expect(button).toHaveAttribute("data-disabled");
    await keyboard.tab();
    expect(button).not.toHaveFocus();
    expect(onPress).not.toHaveBeenCalled();
  });

  it('composes the pending name as "Save Loading", keeps focus and blocks presses', async () => {
    const onPress = vi.fn();
    render(
      <IconButton label="Save" isPending onPress={onPress}>
        <AtSign />
      </IconButton>,
    );
    const button = screen.getByRole("button", { name: "Save Loading" });
    expect(button).toHaveAttribute("data-pending");
    expect(button).toContainElement(
      screen.getByRole("progressbar", { name: "Loading" }),
    );
    await keyboard.tab();
    expect(button).toHaveFocus();
    await keyboard.press("{Enter}");
    expect(onPress).not.toHaveBeenCalled();
  });

  it("applies the variant and size classes", () => {
    render(
      <IconButton label="Close" variant="tertiary" size="sm">
        <X />
      </IconButton>,
    );
    expect(screen.getByRole("button", { name: "Close" })).toHaveClass(
      "psmc-ui-icon-button--tertiary",
      "psmc-ui-icon-button--sm",
    );
  });

  it("forwards the ref to the button element", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <IconButton label="Email" ref={ref}>
        <AtSign />
      </IconButton>,
    );
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it("types label as required and rejects the Button-only and prototype props", () => {
    expectTypeOf<IconButtonProps>().toHaveProperty("label");
    // @ts-expect-error label is required
    const missing = <IconButton>{<AtSign />}</IconButton>;
    // @ts-expect-error loading is React Aria isPending
    const loading = <IconButton label="Save" loading />;
    // @ts-expect-error disabled is React Aria isDisabled
    const disabled = <IconButton label="Save" disabled />;
    expect([missing, loading, disabled]).toHaveLength(3);
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(
      theme,
      <IconButton label="Email">
        <AtSign />
      </IconButton>,
    );
    expect(screen.getByRole("button", { name: "Email" })).toBeInTheDocument();
    resetTheme();
  });

  it("has no axe violations for each variant", async () => {
    const { container } = render(
      <>
        <IconButton label="Primary">
          <AtSign />
        </IconButton>
        <IconButton label="Secondary" variant="secondary">
          <AtSign />
        </IconButton>
        <IconButton label="Tertiary" variant="tertiary">
          <AtSign />
        </IconButton>
      </>,
    );
    await expectNoAxeViolations(container);
  });
});
