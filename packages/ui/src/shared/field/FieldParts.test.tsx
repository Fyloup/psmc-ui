import { render, screen } from "@testing-library/react";
import {
  Button as AriaButton,
  TextField as AriaTextField,
  Input,
} from "react-aria-components";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../../test/helpers.tsx";
import { FieldDescription, FieldError, FieldLabel } from "./FieldParts.tsx";

describe("field parts", () => {
  it("renders (optional) in lowercase regular weight after the label text", () => {
    render(
      <AriaTextField>
        <FieldLabel isOptional>Company</FieldLabel>
        <Input />
      </AriaTextField>,
    );
    const input = screen.getByLabelText("Company (optional)");
    expect(input).not.toHaveAttribute("required");
    const label = screen.getByText("Company").closest("label");
    expect(label).toHaveTextContent("Company (optional)");
    expect(label?.querySelector(".psmc-ui-field__optional")).toHaveTextContent(
      "(optional)",
    );
  });

  it("renders no asterisk for a required field and marks the input required", () => {
    render(
      <AriaTextField isRequired>
        <FieldLabel>Email</FieldLabel>
        <Input />
      </AriaTextField>,
    );
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toBeRequired();
    expect(
      document.querySelector(".psmc-ui-field__label"),
    ).not.toHaveTextContent("*");
    expect(screen.queryByText("*")).toBeNull();
  });

  it("links the description to the input", () => {
    render(
      <AriaTextField>
        <FieldLabel>Email</FieldLabel>
        <Input />
        <FieldDescription>We reply within a day.</FieldDescription>
      </AriaTextField>,
    );
    expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
      "We reply within a day.",
    );
    expect(screen.getByText("We reply within a day.")).toHaveClass(
      "psmc-ui-field__description",
    );
  });

  it("shows a string message with the error icon when the field is invalid", () => {
    const { container } = render(
      <AriaTextField isInvalid>
        <FieldLabel>Phone</FieldLabel>
        <Input />
        <FieldError message="Enter a 10-digit phone number." />
      </AriaTextField>,
    );
    const error = screen.getByText("Enter a 10-digit phone number.");
    expect(error.closest(".psmc-ui-field__error")).not.toBeNull();
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
      "Enter a 10-digit phone number.",
    );
    const icon = container.querySelector(".psmc-ui-field__error-icon");
    expect(icon).toHaveAttribute("aria-hidden", "true");
  });

  it("renders no error element while the field is valid", () => {
    const { container } = render(
      <AriaTextField>
        <FieldLabel>Email</FieldLabel>
        <Input />
        <FieldError message="Not shown" />
      </AriaTextField>,
    );
    expect(container.querySelector(".psmc-ui-field__error")).toBeNull();
  });

  it("is reachable by keyboard and passes axe when invalid", async () => {
    const { container } = render(
      <AriaTextField isInvalid>
        <FieldLabel isOptional>Company</FieldLabel>
        <Input />
        <FieldError message="Required." />
      </AriaTextField>,
    );
    await keyboard.tab();
    expect(screen.getByRole("textbox")).toHaveFocus();
    await expectNoAxeViolations(container);
  });

  it("is styled in both themes", () => {
    for (const theme of THEMES) {
      renderInTheme(
        theme,
        <AriaTextField>
          <FieldLabel>Email</FieldLabel>
          <Input />
        </AriaTextField>,
      );
      expect(document.documentElement).toHaveAttribute("data-theme", theme);
      resetTheme();
    }
  });
});

describe("field button", () => {
  it("applies the field button class to a React Aria Button inside a field control", () => {
    const { container } = render(
      <AriaTextField aria-label="Search">
        <div className="psmc-ui-field-control">
          <Input />
          <AriaButton className="psmc-ui-field-button" aria-label="Clear">
            <span>x</span>
          </AriaButton>
        </div>
      </AriaTextField>,
    );
    const button = screen.getByRole("button", { name: "Clear" });
    expect(button).toHaveClass("psmc-ui-field-button");
    expect(container.querySelector(".psmc-ui-field-control")).toContainElement(
      button,
    );
  });
});
