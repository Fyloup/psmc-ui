import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, type FormEvent } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInThemes,
} from "../../test/helpers.tsx";
import { Button } from "../Button/Button.tsx";
import { TextField } from "../TextField/TextField.tsx";
import { Form } from "./Form.tsx";

describe("Form", () => {
  it("renders the title as an h3 with the intro under it", () => {
    render(
      <Form title="Contact" intro="We reply within a working day.">
        <TextField label="Name" />
      </Form>,
    );
    expect(
      screen.getByRole("heading", { level: 3, name: "Contact" }),
    ).toHaveClass("psmc-ui-form__title");
    expect(screen.getByText("We reply within a working day.")).toHaveClass(
      "psmc-ui-form__intro",
    );
  });

  it("uses the card variant class for the card and none for plain", () => {
    const { container, unmount } = render(
      <Form variant="card">
        <TextField label="Name" />
      </Form>,
    );
    expect(container.querySelector("form")).toHaveClass(
      "psmc-ui-form",
      "psmc-ui-form--card",
    );
    unmount();
    const plain = render(
      <Form>
        <TextField label="Name" />
      </Form>,
    );
    expect(plain.container.querySelector("form")).toHaveClass(
      "psmc-ui-form--plain",
    );
    expect(plain.container.querySelector("form")).not.toHaveClass(
      "psmc-ui-form--card",
    );
  });

  it("places the actions after the fields in an actions row", () => {
    const { container } = render(
      <Form
        actions={
          <>
            <Button variant="primary" type="submit">
              Send message
            </Button>
            <Button variant="tertiary" type="button">
              Cancel
            </Button>
          </>
        }
      >
        <TextField label="Name" />
      </Form>,
    );
    const actions = container.querySelector(".psmc-ui-form__actions");
    expect(actions).toContainElement(
      screen.getByRole("button", { name: "Send message" }),
    );
    expect(actions).toContainElement(
      screen.getByRole("button", { name: "Cancel" }),
    );
    expect(container.querySelector(".psmc-ui-form")?.lastElementChild).toBe(
      actions,
    );
  });

  it("forwards the ref and the React Aria form props unchanged", async () => {
    const ref = createRef<HTMLFormElement>();
    const onSubmit = vi.fn((event: FormEvent<HTMLFormElement>) =>
      event.preventDefault(),
    );
    render(
      <Form
        ref={ref}
        onSubmit={onSubmit}
        validationBehavior="aria"
        aria-label="Contact form"
      >
        <TextField label="Name" name="name" defaultValue="Ada" />
        <Button type="submit">Send</Button>
      </Form>,
    );
    expect(ref.current).toBeInstanceOf(HTMLFormElement);
    expect(screen.getByRole("form", { name: "Contact form" })).toBe(
      ref.current,
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("submits the values with the keyboard on the submit button", async () => {
    const values: string[] = [];
    render(
      <Form
        onSubmit={(event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
          values.push(String(new FormData(event.currentTarget).get("name")));
        }}
      >
        <TextField label="Name" name="name" />
        <Button type="submit">Send</Button>
      </Form>,
    );
    await keyboard.tab();
    await userEvent.type(screen.getByRole("textbox", { name: "Name" }), "Ada");
    await keyboard.tab();
    expect(screen.getByRole("button", { name: "Send" })).toHaveFocus();
    await keyboard.press("{Enter}");
    expect(values).toEqual(["Ada"]);
  });

  it("blocks a submit with an invalid required field, focuses it and shows the PSMC error", async () => {
    const onSubmit = vi.fn();
    render(
      <Form onSubmit={onSubmit}>
        <TextField
          label="Email"
          name="email"
          isRequired
          errorMessage="Enter a valid email address."
        />
        <Button type="submit">Send</Button>
      </Form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    const input = screen.getByRole("textbox", { name: "Email" });
    await waitFor(() => expect(input).toHaveFocus());
    expect(onSubmit).not.toHaveBeenCalled();
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Enter a valid email address.")).toHaveClass(
      "psmc-ui-field__error",
    );
  });

  it("shows validationErrors on the matching fields in the PSMC error style", () => {
    render(
      <Form validationErrors={{ email: "Address already used" }}>
        <TextField label="Name" name="name" />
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
    expect(screen.getByRole("textbox", { name: "Name" })).not.toHaveAttribute(
      "aria-invalid",
    );
  });

  it("adds no error summary block of its own", async () => {
    const { container } = render(
      <Form>
        <TextField label="Email" name="email" isRequired />
        <Button type="submit">Send</Button>
      </Form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(container.querySelector(".psmc-ui-form__errors")).toBeNull();
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("passes axe with a title, fields and actions", async () => {
    const { container } = render(
      <Form
        variant="card"
        title="Contact"
        intro="We reply within a working day."
        actions={<Button type="submit">Send message</Button>}
      >
        <TextField label="Name" name="name" />
        <TextField label="Company" name="company" isOptional />
      </Form>,
    );
    await expectNoAxeViolations(container);
  });

  it("renders in both themes", () => {
    renderInThemes(
      <Form variant="card" title="Contact">
        <TextField label="Name" />
      </Form>,
      (theme) => {
        expect(document.documentElement).toHaveAttribute("data-theme", theme);
        expect(
          screen.getByRole("heading", { name: "Contact" }),
        ).toBeInTheDocument();
      },
    );
  });
});
