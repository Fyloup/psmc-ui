import { Search } from "@<owner>/psmc-icons";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { Button, Form } from "react-aria-components";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInThemes,
  THEMES,
} from "../../test/helpers.tsx";
import { TextArea, TextField } from "./TextField.tsx";

describe("TextField", () => {
  it("names the input from its label and links the description", () => {
    render(
      <TextField
        label="Email"
        description="We reply within a day."
        placeholder="name@company.com"
      />,
    );
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toHaveAccessibleDescription("We reply within a day.");
    expect(input).toHaveAttribute("placeholder", "name@company.com");
    expect(screen.getByText("We reply within a day.")).toHaveClass(
      "psmc-ui-field__description",
    );
  });

  it("renders the label in the uppercase label style and the control box around the input", () => {
    const { container } = render(<TextField label="Email" />);
    expect(container.querySelector(".psmc-ui-field__label")).toHaveTextContent(
      "Email",
    );
    expect(container.querySelector(".psmc-ui-field-control")).toContainElement(
      screen.getByRole("textbox"),
    );
  });

  it("appends (optional) to the label and renders no asterisk for a required field", () => {
    const { rerender } = render(<TextField label="Company" isOptional />);
    expect(screen.getByLabelText("Company (optional)")).toBeInTheDocument();
    rerender(<TextField label="Email" isRequired />);
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toBeRequired();
    expect(screen.queryByText("*")).toBeNull();
  });

  it("adds the psmc-ui class and keeps a consumer class", () => {
    const { container } = render(
      <TextField label="Email" className="hero-field" />,
    );
    const root = container.querySelector(".psmc-ui-text-field");
    expect(root).toHaveClass("hero-field");
  });

  it("renders the prefix and the suffix inside the control box", () => {
    const { container } = render(
      <TextField
        label="Search"
        prefix={<Search aria-hidden="true" />}
        suffix={<span>Go</span>}
      />,
    );
    const control = container.querySelector(".psmc-ui-text-field__control");
    expect(control).toContainElement(
      container.querySelector(".psmc-ui-text-field__adornment svg"),
    );
    expect(control).toHaveTextContent("Go");
    expect(control).toContainElement(screen.getByRole("textbox"));
  });

  it("takes keyboard focus and types into the input", async () => {
    const onChange = vi.fn();
    render(<TextField label="Name" onChange={onChange} />);
    await keyboard.tab();
    const input = screen.getByRole("textbox", { name: "Name" });
    expect(input).toHaveFocus();
    await userEvent.type(input, "Ada");
    expect(onChange).toHaveBeenLastCalledWith("Ada");
  });

  it("shows the focus ring only for keyboard focus on the control box", async () => {
    const { container } = render(<TextField label="Name" />);
    const control = container.querySelector(".psmc-ui-field-control");
    await keyboard.tab();
    expect(control).toHaveAttribute("data-focus-within");
    expect(control).toHaveAttribute("data-focus-visible");
  });

  it("marks the control on hover", async () => {
    const { container } = render(<TextField label="Name" />);
    await userEvent.hover(screen.getByRole("textbox"));
    expect(container.querySelector(".psmc-ui-field-control")).toHaveAttribute(
      "data-hovered",
    );
  });

  it("is disabled: not focusable and marked on the box", async () => {
    const { container } = render(
      <TextField label="Company" isDisabled defaultValue="Acme" />,
    );
    const input = screen.getByRole("textbox", { name: "Company" });
    expect(input).toBeDisabled();
    expect(container.querySelector(".psmc-ui-field-control")).toHaveAttribute(
      "data-disabled",
    );
    await keyboard.tab();
    expect(input).not.toHaveFocus();
  });

  it("is read-only: the value cannot change but the field stays focusable", async () => {
    render(<TextField label="Reference" isReadOnly defaultValue="PSMC-1" />);
    const input = screen.getByRole("textbox", { name: "Reference" });
    expect(input).toHaveAttribute("readonly");
    await keyboard.tab();
    expect(input).toHaveFocus();
    await userEvent.type(input, "x");
    expect(input).toHaveValue("PSMC-1");
  });

  it("shows the error message, marks the input invalid and links the message", () => {
    const { container } = render(
      <TextField
        label="Phone"
        isInvalid
        defaultValue="06 12 34"
        errorMessage="Enter a 10-digit phone number."
      />,
    );
    const input = screen.getByRole("textbox", { name: "Phone" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Enter a 10-digit phone number.");
    expect(container.querySelector(".psmc-ui-field-control")).toHaveAttribute(
      "data-invalid",
    );
    expect(screen.getByText("Enter a 10-digit phone number.")).toHaveClass(
      "psmc-ui-field__error",
    );
  });

  it("validates inside a React Aria Form: a failed submit focuses the field and shows the PSMC error", async () => {
    const onSubmit = vi.fn();
    render(
      <Form onSubmit={onSubmit}>
        <TextField
          label="Email"
          name="email"
          isRequired
          errorMessage="Enter your email address."
        />
        <Button type="submit">Send</Button>
      </Form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    const input = screen.getByRole("textbox", { name: "Email" });
    await waitFor(() => expect(input).toHaveFocus());
    expect(onSubmit).not.toHaveBeenCalled();
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Enter your email address.")).toHaveClass(
      "psmc-ui-field__error",
    );
  });

  it("shows server errors from Form validationErrors in the PSMC error style", () => {
    render(
      <Form validationErrors={{ email: "Address already used" }}>
        <TextField label="Email" name="email" />
      </Form>,
    );
    expect(screen.getByText("Address already used")).toHaveClass(
      "psmc-ui-field__error",
    );
    expect(screen.getByRole("textbox", { name: "Email" })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("forwards the ref to the root element", () => {
    const ref = createRef<HTMLDivElement>();
    render(<TextField ref={ref} label="Name" />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass("psmc-ui-text-field");
  });

  it("passes axe in the default and invalid states", async () => {
    const { container, unmount } = render(
      <TextField label="Email" description="Work address." />,
    );
    await expectNoAxeViolations(container);
    unmount();
    const invalid = render(
      <TextField label="Email" isInvalid errorMessage="Required." />,
    );
    await expectNoAxeViolations(invalid.container);
  });

  it("renders in both themes", () => {
    renderInThemes(<TextField label="Email" />, (theme) => {
      expect(document.documentElement).toHaveAttribute("data-theme", theme);
      expect(
        screen.getByRole("textbox", { name: "Email" }),
      ).toBeInTheDocument();
    });
    expect(THEMES).toEqual(["light", "dark"]);
  });
});

describe("TextArea", () => {
  it("renders a textarea with the field anatomy and the textarea class", () => {
    const { container } = render(
      <TextArea label="Message" description="Max. 500 characters." rows={4} />,
    );
    const area = screen.getByRole("textbox", { name: "Message" });
    expect(area.tagName).toBe("TEXTAREA");
    expect(area).toHaveClass("psmc-ui-field-control", "psmc-ui-text-area");
    expect(area).toHaveAttribute("rows", "4");
    expect(area).toHaveAccessibleDescription("Max. 500 characters.");
    expect(container.querySelector(".psmc-ui-text-field")).toContainElement(
      area,
    );
  });

  it("takes keyboard focus and marks it focus-visible", async () => {
    render(<TextArea label="Message" />);
    await keyboard.tab();
    const area = screen.getByRole("textbox", { name: "Message" });
    expect(area).toHaveFocus();
    expect(area).toHaveAttribute("data-focus-visible");
  });

  it("is disabled and not focusable", async () => {
    render(<TextArea label="Message" isDisabled defaultValue="Closed" />);
    const area = screen.getByRole("textbox", { name: "Message" });
    expect(area).toBeDisabled();
    await keyboard.tab();
    expect(area).not.toHaveFocus();
  });

  it("shows the error and marks the textarea invalid", () => {
    render(
      <TextArea
        label="Message"
        isInvalid
        defaultValue="Hi"
        errorMessage="Enter at least 20 characters."
      />,
    );
    const area = screen.getByRole("textbox", { name: "Message" });
    expect(area).toHaveAttribute("data-invalid");
    expect(area).toHaveAccessibleDescription("Enter at least 20 characters.");
  });

  it("validates inside a Form and passes axe", async () => {
    const { container } = render(
      <Form>
        <TextArea label="Message" isRequired />
      </Form>,
    );
    await expectNoAxeViolations(container);
  });
});
