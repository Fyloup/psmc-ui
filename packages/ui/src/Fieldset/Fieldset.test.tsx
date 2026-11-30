import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInThemes,
} from "../../test/helpers.tsx";
import { TextField } from "../TextField/TextField.tsx";
import { Fieldset } from "./Fieldset.tsx";

describe("Fieldset", () => {
  it("renders a native fieldset whose legend names the group", () => {
    const { container } = render(
      <Fieldset legend="Address">
        <TextField label="Street" />
      </Fieldset>,
    );
    const group = screen.getByRole("group", { name: "Address" });
    expect(group.tagName).toBe("FIELDSET");
    expect(group).toHaveClass("psmc-ui-fieldset");
    expect(container.querySelector("legend")).toHaveClass(
      "psmc-ui-fieldset__legend",
    );
    expect(container.querySelector("legend")).toHaveTextContent("Address");
  });

  it("groups the fields inside it", () => {
    render(
      <Fieldset legend="Address">
        <TextField label="Street" />
        <TextField label="City" />
        <TextField label="Postal code" />
      </Fieldset>,
    );
    const group = screen.getByRole("group", { name: "Address" });
    expect(group.querySelectorAll("input")).toHaveLength(3);
  });

  it("lets the fields inside be reached in order by keyboard", async () => {
    render(
      <Fieldset legend="Address">
        <TextField label="Street" />
        <TextField label="City" />
      </Fieldset>,
    );
    await keyboard.tab();
    expect(screen.getByRole("textbox", { name: "Street" })).toHaveFocus();
    await keyboard.tab();
    expect(screen.getByRole("textbox", { name: "City" })).toHaveFocus();
  });

  it("forwards the ref to the fieldset element", () => {
    const ref = createRef<HTMLFieldSetElement>();
    render(
      <Fieldset ref={ref} legend="Address">
        <TextField label="Street" />
      </Fieldset>,
    );
    expect(ref.current).toBeInstanceOf(HTMLFieldSetElement);
  });

  it("keeps a consumer class next to the PSMC class", () => {
    render(
      <Fieldset legend="Address" className="billing">
        <TextField label="Street" />
      </Fieldset>,
    );
    expect(screen.getByRole("group", { name: "Address" })).toHaveClass(
      "psmc-ui-fieldset",
      "billing",
    );
  });

  it("passes axe", async () => {
    const { container } = render(
      <Fieldset legend="Address">
        <TextField label="Street" />
        <TextField label="City" />
      </Fieldset>,
    );
    await expectNoAxeViolations(container);
  });

  it("renders in both themes", () => {
    renderInThemes(
      <Fieldset legend="Address">
        <TextField label="Street" />
      </Fieldset>,
      (theme) => {
        expect(document.documentElement).toHaveAttribute("data-theme", theme);
        expect(
          screen.getByRole("group", { name: "Address" }),
        ).toBeInTheDocument();
      },
    );
  });
});
