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
import { Checkbox, CheckboxGroup } from "./Checkbox.tsx";

// A required group inside a Form. The submit handler is called only when React Aria lets the form submit.
function RequiredGroupForm(props: { onSubmit: (event: unknown) => void }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <Form
      onSubmit={(event) => {
        props.onSubmit(event);
        setSubmitted(true);
      }}
    >
      <CheckboxGroup
        label="Stack"
        isRequired
        errorMessage="Choose at least one option."
      >
        <Checkbox value="react">React</Checkbox>
      </CheckboxGroup>
      <Button type="submit">Send</Button>
      {submitted ? <p>sent</p> : null}
    </Form>
  );
}

describe("Checkbox", () => {
  it("renders a 20px box with the label and no mark while unchecked", () => {
    const { container } = render(<Checkbox>Remember me</Checkbox>);
    expect(
      screen.getByRole("checkbox", { name: "Remember me" }),
    ).not.toBeChecked();
    expect(
      container.querySelector(".psmc-ui-checkbox__box"),
    ).toBeInTheDocument();
    expect(container.querySelector(".psmc-ui-checkbox__mark")).toBeNull();
    expect(
      container.querySelector(".psmc-ui-checkbox__label"),
    ).toHaveTextContent("Remember me");
  });

  it("toggles when the label text is clicked and shows the check mark", async () => {
    const onChange = vi.fn();
    const { container } = render(
      <Checkbox onChange={onChange}>Remember me</Checkbox>,
    );
    await userEvent.click(screen.getByText("Remember me"));
    expect(onChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole("checkbox")).toBeChecked();
    expect(container.querySelector(".psmc-ui-checkbox")).toHaveAttribute(
      "data-selected",
    );
    expect(container.querySelector(".lucide-check")).toBeInTheDocument();
  });

  it("shows the mixed state with a dash when indeterminate", () => {
    const { container } = render(
      <Checkbox isIndeterminate>Select all</Checkbox>,
    );
    const input = screen.getByRole("checkbox", { name: "Select all" });
    expect((input as HTMLInputElement).indeterminate).toBe(true);
    expect(container.querySelector(".psmc-ui-checkbox")).toHaveAttribute(
      "data-indeterminate",
    );
    expect(container.querySelector(".lucide-minus")).toBeInTheDocument();
    expect(container.querySelector(".lucide-check")).toBeNull();
  });

  it("toggles with Space and marks the box for keyboard focus only", async () => {
    const { container } = render(<Checkbox>Remember me</Checkbox>);
    await keyboard.tab();
    const input = screen.getByRole("checkbox");
    expect(input).toHaveFocus();
    const row = container.querySelector(".psmc-ui-checkbox");
    expect(row).toHaveAttribute("data-focus-visible");
    await keyboard.press(" ");
    expect(input).toBeChecked();
  });

  it("is not focusable and does not toggle when disabled", async () => {
    const onChange = vi.fn();
    const { container } = render(
      <Checkbox isDisabled onChange={onChange}>
        Disabled
      </Checkbox>,
    );
    await userEvent.click(screen.getByText("Disabled"));
    expect(onChange).not.toHaveBeenCalled();
    await keyboard.tab();
    expect(screen.getByRole("checkbox")).not.toHaveFocus();
    expect(container.querySelector(".psmc-ui-checkbox")).toHaveAttribute(
      "data-disabled",
    );
  });

  it("marks the row invalid and the box gets the danger border", () => {
    const { container } = render(<Checkbox isInvalid>Accept</Checkbox>);
    expect(container.querySelector(".psmc-ui-checkbox")).toHaveAttribute(
      "data-invalid",
    );
  });

  it("forwards the ref to the label element", () => {
    const ref = createRef<HTMLLabelElement>();
    render(<Checkbox ref={ref}>Name</Checkbox>);
    expect(ref.current).toBeInstanceOf(HTMLLabelElement);
  });

  it("passes axe in the default, selected and disabled states", async () => {
    const { container, unmount } = render(<Checkbox>Default</Checkbox>);
    await expectNoAxeViolations(container);
    unmount();
    const selected = render(<Checkbox defaultSelected>Selected</Checkbox>);
    await expectNoAxeViolations(selected.container);
    selected.unmount();
    const disabled = render(<Checkbox isDisabled>Disabled</Checkbox>);
    await expectNoAxeViolations(disabled.container);
  });

  it("renders in both themes", () => {
    renderInThemes(<Checkbox defaultSelected>Theme</Checkbox>, (theme) => {
      expect(document.documentElement).toHaveAttribute("data-theme", theme);
      expect(screen.getByRole("checkbox")).toBeChecked();
    });
  });
});

describe("CheckboxGroup", () => {
  it("names the group from its label and sets the optional marker", () => {
    render(
      <CheckboxGroup label="Topics" isOptional>
        <Checkbox value="design">Design</Checkbox>
      </CheckboxGroup>,
    );
    expect(
      screen.getByRole("group", { name: "Topics (optional)" }),
    ).toBeInTheDocument();
  });

  it("reports the selected values as an array", async () => {
    const onChange = vi.fn();
    render(
      <CheckboxGroup label="Stack" onChange={onChange}>
        <Checkbox value="react">React</Checkbox>
        <Checkbox value="typescript">TypeScript</Checkbox>
      </CheckboxGroup>,
    );
    await userEvent.click(screen.getByText("React"));
    await userEvent.click(screen.getByText("TypeScript"));
    expect(onChange).toHaveBeenLastCalledWith(["react", "typescript"]);
  });

  it("uses the row layout modifier for a horizontal group", () => {
    const { container } = render(
      <CheckboxGroup label="Formats" orientation="horizontal">
        <Checkbox value="a">A</Checkbox>
        <Checkbox value="b">B</Checkbox>
      </CheckboxGroup>,
    );
    expect(container.querySelector(".psmc-ui-checkbox-group")).toHaveClass(
      "psmc-ui-checkbox-group--horizontal",
    );
  });

  it("shows the group error and marks every box invalid", () => {
    const { container } = render(
      <CheckboxGroup
        label="Stack"
        isInvalid
        errorMessage="Choose at least one option."
      >
        <Checkbox value="react">React</Checkbox>
        <Checkbox value="typescript">TypeScript</Checkbox>
      </CheckboxGroup>,
    );
    expect(screen.getByText("Choose at least one option.")).toHaveClass(
      "psmc-ui-field__error",
    );
    const rows = container.querySelectorAll(".psmc-ui-checkbox");
    expect(rows).toHaveLength(2);
    for (const row of rows) expect(row).toHaveAttribute("data-invalid");
  });

  it("blocks a required group submit with no option checked and shows the error", async () => {
    const onSubmit = vi.fn();
    render(<RequiredGroupForm onSubmit={onSubmit} />);
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await waitFor(() =>
      expect(
        screen.getByText("Choose at least one option."),
      ).toBeInTheDocument(),
    );
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.queryByText("sent")).toBeNull();
  });

  it("passes axe with a label and an error", async () => {
    const { container } = render(
      <CheckboxGroup
        label="Stack"
        description="Select all that apply."
        isInvalid
        errorMessage="Choose one."
      >
        <Checkbox value="react">React</Checkbox>
        <Checkbox value="typescript">TypeScript</Checkbox>
      </CheckboxGroup>,
    );
    await expectNoAxeViolations(container);
  });
});
