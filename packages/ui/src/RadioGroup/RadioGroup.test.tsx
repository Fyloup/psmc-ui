import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { Button, Form } from "react-aria-components";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInThemes,
} from "../../test/helpers.tsx";
import { Radio, RadioGroup } from "./RadioGroup.tsx";

function Options() {
  return (
    <>
      <Radio value="full-time">Full time</Radio>
      <Radio value="freelance">Freelance</Radio>
      <Radio value="part-time">Part time</Radio>
    </>
  );
}

// A required group inside a Form. The submit handler runs only when React Aria lets the form submit.
function RequiredGroupForm(props: { onSubmit: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <Form
      onSubmit={() => {
        props.onSubmit();
        setSubmitted(true);
      }}
    >
      <RadioGroup label="Contract" isRequired errorMessage="Choose a contract.">
        <Radio value="full-time">Full time</Radio>
        <Radio value="freelance">Freelance</Radio>
      </RadioGroup>
      <Button type="submit">Send</Button>
      {submitted ? <p>sent</p> : null}
    </Form>
  );
}

describe("RadioGroup", () => {
  it("names the group from its label and sets the optional marker", () => {
    render(
      <RadioGroup label="Referral" isOptional>
        <Radio value="yes">Yes</Radio>
      </RadioGroup>,
    );
    expect(
      screen.getByRole("radiogroup", { name: "Referral (optional)" }),
    ).toBeInTheDocument();
  });

  it("selects an option when its label is clicked and reports the value", async () => {
    const onChange = vi.fn();
    render(
      <RadioGroup label="Contract" onChange={onChange}>
        <Options />
      </RadioGroup>,
    );
    await userEvent.click(screen.getByText("Freelance"));
    expect(onChange).toHaveBeenLastCalledWith("freelance");
    expect(screen.getByRole("radio", { name: "Freelance" })).toBeChecked();
    expect(screen.getByText("Freelance").closest("label")).toHaveAttribute(
      "data-selected",
    );
  });

  it("moves the selection and focus with the arrow keys", async () => {
    render(
      <RadioGroup label="Contract" defaultValue="full-time">
        <Options />
      </RadioGroup>,
    );
    await keyboard.tab();
    expect(screen.getByRole("radio", { name: "Full time" })).toHaveFocus();
    await keyboard.press("{ArrowDown}");
    const next = screen.getByRole("radio", { name: "Freelance" });
    expect(next).toBeChecked();
    expect(next).toHaveFocus();
  });

  it("marks the focused option as focus-visible for keyboard focus", async () => {
    const { container } = render(
      <RadioGroup label="Contract">
        <Options />
      </RadioGroup>,
    );
    await keyboard.tab();
    expect(
      container.querySelector(".psmc-ui-radio[data-focus-visible]"),
    ).not.toBeNull();
  });

  it("does not select a disabled option", async () => {
    const onChange = vi.fn();
    render(
      <RadioGroup label="Contract" onChange={onChange}>
        <Radio value="closed" isDisabled>
          Internship (closed)
        </Radio>
        <Radio value="open">Open</Radio>
      </RadioGroup>,
    );
    await userEvent.click(screen.getByText("Internship (closed)"));
    expect(onChange).not.toHaveBeenCalled();
    expect(
      screen.getByRole("radio", { name: "Internship (closed)" }),
    ).toBeDisabled();
  });

  it("lays out a horizontal group in one row", () => {
    const { container } = render(
      <RadioGroup label="Availability" orientation="horizontal">
        <Options />
      </RadioGroup>,
    );
    expect(container.querySelector(".psmc-ui-radio-group")).toHaveAttribute(
      "data-orientation",
      "horizontal",
    );
  });

  it("shows the error and marks every option invalid", () => {
    const { container } = render(
      <RadioGroup
        label="Availability"
        isInvalid
        errorMessage="Choose an availability."
      >
        <Options />
      </RadioGroup>,
    );
    expect(screen.getByText("Choose an availability.")).toHaveClass(
      "psmc-ui-field__error",
    );
    const rows = container.querySelectorAll(".psmc-ui-radio");
    expect(rows).toHaveLength(3);
    for (const row of rows) expect(row).toHaveAttribute("data-invalid");
  });

  it("blocks a required group submit with no option selected and shows the error", async () => {
    const onSubmit = vi.fn();
    render(<RequiredGroupForm onSubmit={onSubmit} />);
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await waitFor(() =>
      expect(screen.getByText("Choose a contract.")).toBeInTheDocument(),
    );
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.queryByText("sent")).toBeNull();
  });

  it("forwards the ref to the radio label element", () => {
    const ref = createRef<HTMLLabelElement>();
    render(
      <RadioGroup label="Contract">
        <Radio ref={ref} value="a">
          A
        </Radio>
      </RadioGroup>,
    );
    expect(ref.current).toBeInstanceOf(HTMLLabelElement);
  });

  it("passes axe with a label, a description and an error", async () => {
    const { container } = render(
      <RadioGroup
        label="Availability"
        description="Pick one."
        isInvalid
        errorMessage="Choose an availability."
      >
        <Options />
      </RadioGroup>,
    );
    await expectNoAxeViolations(container);
  });

  it("renders in both themes", () => {
    renderInThemes(
      <RadioGroup label="Contract" defaultValue="freelance">
        <Options />
      </RadioGroup>,
      (theme) => {
        expect(document.documentElement).toHaveAttribute("data-theme", theme);
        expect(screen.getByRole("radio", { name: "Freelance" })).toBeChecked();
      },
    );
  });
});
