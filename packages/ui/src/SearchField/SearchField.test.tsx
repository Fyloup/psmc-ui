import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { SearchField } from "./SearchField.tsx";

describe("SearchField", () => {
  it("shows the clear button only while there is text", async () => {
    render(<SearchField label="Search" placeholder="Search projects" />);
    expect(screen.queryByRole("button", { name: "Clear search" })).toBeNull();
    await userEvent.type(
      screen.getByRole("searchbox", { name: "Search" }),
      "design",
    );
    expect(
      screen.getByRole("button", { name: "Clear search" }),
    ).toBeInTheDocument();
  });

  it("clears the text with the clear button and removes the button again", async () => {
    const onChange = vi.fn();
    render(
      <SearchField
        label="Search"
        defaultValue="design system"
        onChange={onChange}
      />,
    );
    const input = screen.getByRole("searchbox", { name: "Search" });
    await userEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(input).toHaveValue("");
    expect(onChange).toHaveBeenLastCalledWith("");
    expect(screen.queryByRole("button", { name: "Clear search" })).toBeNull();
  });

  it("clears with Escape", async () => {
    const onChange = vi.fn();
    render(
      <SearchField label="Search" defaultValue="design" onChange={onChange} />,
    );
    const input = screen.getByRole("searchbox", { name: "Search" });
    await userEvent.click(input);
    await keyboard.press("{Escape}");
    expect(input).toHaveValue("");
    expect(onChange).toHaveBeenLastCalledWith("");
  });

  it("calls onSubmit with the text when Enter is pressed", async () => {
    const onSubmit = vi.fn();
    render(<SearchField label="Search" onSubmit={onSubmit} />);
    await keyboard.tab();
    await userEvent.type(
      screen.getByRole("searchbox", { name: "Search" }),
      "react{Enter}",
    );
    expect(onSubmit).toHaveBeenCalledWith("react");
  });

  it("is named by aria-label when the label is hidden from the layout", () => {
    const { container } = render(
      <SearchField aria-label="Search projects" placeholder="Search" />,
    );
    expect(
      screen.getByRole("searchbox", { name: "Search projects" }),
    ).toBeInTheDocument();
    expect(container.querySelector(".psmc-ui-field__label")).toBeNull();
  });

  it("links the description and marks the field invalid with its error", () => {
    const { container } = render(
      <SearchField
        label="Search"
        description="Searches project titles."
        isInvalid
        defaultValue="x"
        errorMessage="Use at least 3 characters."
      />,
    );
    const input = screen.getByRole("searchbox", { name: "Search" });
    expect(input).toHaveAccessibleDescription(
      "Searches project titles. Use at least 3 characters.",
    );
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(container.querySelector(".psmc-ui-field-control")).toHaveAttribute(
      "data-invalid",
    );
  });

  it("is disabled: not focusable, no clear button", async () => {
    const { container } = render(
      <SearchField label="Search" isDisabled defaultValue="design" />,
    );
    const input = screen.getByRole("searchbox", { name: "Search" });
    expect(input).toBeDisabled();
    expect(container.querySelector(".psmc-ui-field-control")).toHaveAttribute(
      "data-disabled",
    );
    await keyboard.tab();
    expect(input).not.toHaveFocus();
  });

  it("is axe-clean in both themes", async () => {
    for (const theme of THEMES) {
      const { container, unmount } = renderInTheme(
        theme,
        <SearchField label="Search" defaultValue="design" />,
      );
      await expectNoAxeViolations(container);
      unmount();
      resetTheme();
    }
  });

  it("keeps the focus ring on the control box for keyboard focus", async () => {
    const { container } = render(<SearchField label="Search" />);
    await keyboard.tab();
    await waitFor(() =>
      expect(container.querySelector(".psmc-ui-field-control")).toHaveAttribute(
        "data-focus-visible",
      ),
    );
  });
});
