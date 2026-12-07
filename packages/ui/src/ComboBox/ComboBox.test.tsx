import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Form } from "react-aria-components";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { ComboBox, ComboBoxItem } from "./ComboBox.tsx";

function Cities(props: Partial<Parameters<typeof ComboBox>[0]>) {
  return (
    <ComboBox label="City" placeholder="Type a city" {...props}>
      <ComboBoxItem id="paris">Paris</ComboBoxItem>
      <ComboBoxItem id="parma">Parma</ComboBoxItem>
      <ComboBoxItem id="lyon">Lyon</ComboBoxItem>
    </ComboBox>
  );
}

describe("ComboBox", () => {
  it("filters the options as the user types", async () => {
    render(<Cities />);
    await userEvent.type(screen.getByRole("combobox", { name: "City" }), "par");
    expect(
      await screen.findByRole("option", { name: "Paris" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Parma" })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: "Lyon" })).toBeNull();
  });

  it("selects an option with the arrow keys and Enter", async () => {
    const onSelectionChange = vi.fn();
    render(<Cities onSelectionChange={onSelectionChange} />);
    const input = screen.getByRole("combobox", { name: "City" });
    await userEvent.type(input, "par");
    await screen.findByRole("option", { name: "Paris" });
    await keyboard.press("{ArrowDown}");
    await keyboard.press("{ArrowDown}");
    await keyboard.press("{Enter}");
    expect(onSelectionChange).toHaveBeenLastCalledWith("parma");
    expect(input).toHaveValue("Parma");
  });

  it("shows the empty message only when allowsEmptyCollection is set", async () => {
    const { unmount } = render(
      <Cities allowsEmptyCollection emptyMessage="No results for “zzz”" />,
    );
    await userEvent.type(screen.getByRole("combobox", { name: "City" }), "zzz");
    expect(await screen.findByText("No results for “zzz”")).toHaveClass(
      "psmc-ui-combo-box__empty",
    );
    unmount();
    render(<Cities emptyMessage="No results" />);
    await userEvent.type(screen.getByRole("combobox", { name: "City" }), "zzz");
    await waitFor(() => expect(screen.queryByText("No results")).toBeNull());
  });

  it("validates as a required field inside a Form", async () => {
    const onSubmit = vi.fn();
    render(
      <Form onSubmit={onSubmit}>
        <Cities isRequired name="city" />
        <button type="submit">Save</button>
      </Form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByRole("combobox", { name: "City" })).toBeRequired();
  });

  it("marks the open control, and shows the error text when invalid", async () => {
    const { container } = render(
      <Cities isInvalid errorMessage="Choose a city." />,
    );
    expect(screen.getByRole("combobox", { name: "City" })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(screen.getByText("Choose a city.")).toHaveClass(
      "psmc-ui-field__error",
    );
    expect(container.querySelector(".psmc-ui-field-control")).toHaveAttribute(
      "data-invalid",
    );
  });

  it("is disabled: the input and the chevron button are disabled", () => {
    render(<Cities isDisabled />);
    expect(screen.getByRole("combobox", { name: "City" })).toBeDisabled();
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("is axe-clean with the list open, in both themes", async () => {
    for (const theme of THEMES) {
      const { container, unmount } = renderInTheme(theme, <Cities />);
      await userEvent.click(screen.getByRole("button"));
      await screen.findByRole("listbox");
      await expectNoAxeViolations(container);
      unmount();
      resetTheme();
    }
  });
});
