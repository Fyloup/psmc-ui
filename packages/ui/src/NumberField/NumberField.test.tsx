import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { I18nProvider } from "react-aria-components";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { NumberField } from "./NumberField.tsx";

describe("NumberField", () => {
  it("steps the value with the arrow keys", async () => {
    const onChange = vi.fn();
    render(<NumberField label="Guests" defaultValue={4} onChange={onChange} />);
    const input = screen.getByRole("textbox", { name: "Guests" });
    await keyboard.tab();
    expect(input).toHaveFocus();
    await keyboard.press("{ArrowUp}");
    expect(input).toHaveValue("5");
    await keyboard.press("{ArrowDown}{ArrowDown}");
    expect(input).toHaveValue("3");
    expect(onChange).toHaveBeenLastCalledWith(3);
  });

  it("steps with the Plus and Minus field buttons", async () => {
    render(<NumberField label="Guests" defaultValue={4} />);
    const input = screen.getByRole("textbox", { name: "Guests" });
    await userEvent.click(screen.getByRole("button", { name: /^Increase/ }));
    expect(input).toHaveValue("5");
    await userEvent.click(screen.getByRole("button", { name: /^Decrease/ }));
    expect(input).toHaveValue("4");
  });

  it("formats the currency with formatOptions through the I18nProvider locale (fr-FR)", () => {
    render(
      <I18nProvider locale="fr-FR">
        <NumberField
          label="Budget"
          defaultValue={12500}
          formatOptions={{ style: "currency", currency: "EUR" }}
        />
      </I18nProvider>,
    );
    const input = screen.getByRole("textbox", { name: "Budget" });
    // fr-FR groups thousands with a narrow no-break space and puts the euro sign after the number.
    expect(
      input.getAttribute("value") ?? (input as HTMLInputElement).value,
    ).toMatch(/^12\s500,00\s€$/);
  });

  it("disables the increment button at maxValue and styles it as line-strong", () => {
    const { container } = render(
      <NumberField label="Rooms" defaultValue={5} maxValue={5} />,
    );
    const increase = screen.getByRole("button", { name: /^Increase/ });
    expect(increase).toBeDisabled();
    expect(increase).toHaveAttribute("data-disabled");
    expect(increase).toHaveClass("psmc-ui-field-button");
    expect(container.querySelector(".psmc-ui-field-divider")).not.toBeNull();
  });

  it("disables the decrement button at minValue", () => {
    render(<NumberField label="Discount" defaultValue={0} minValue={0} />);
    expect(screen.getByRole("button", { name: /^Decrease/ })).toBeDisabled();
  });

  it("links the description and marks the field invalid with its error", () => {
    const { container } = render(
      <NumberField
        label="Guests"
        defaultValue={40}
        isInvalid
        errorMessage="Enter at most 20 guests."
        description="Adults and children."
      />,
    );
    const input = screen.getByRole("textbox", { name: "Guests" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription(
      "Adults and children. Enter at most 20 guests.",
    );
    expect(container.querySelector(".psmc-ui-field-control")).toHaveAttribute(
      "data-invalid",
    );
  });

  it("is disabled: the input and both buttons are disabled", () => {
    render(<NumberField label="Guests" defaultValue={4} isDisabled />);
    expect(screen.getByRole("textbox", { name: "Guests" })).toBeDisabled();
    expect(screen.getByRole("button", { name: /^Increase/ })).toBeDisabled();
    expect(screen.getByRole("button", { name: /^Decrease/ })).toBeDisabled();
  });

  it("is axe-clean in both themes", async () => {
    for (const theme of THEMES) {
      const { container, unmount } = renderInTheme(
        theme,
        <NumberField label="Guests" defaultValue={4} />,
      );
      await expectNoAxeViolations(container);
      unmount();
      resetTheme();
    }
  });
});
