import "@testing-library/jest-dom/vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { App } from "./App.tsx";

beforeEach(() => {
  document.documentElement.setAttribute("data-theme", "light");
});

describe("example app", () => {
  it("submits the form and shows the values", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(
      screen.getByRole("textbox", { name: /name/i }),
      "Ada Lovelace",
    );
    await user.click(screen.getByRole("button", { name: /topic/i }));
    await user.click(
      await screen.findByRole("option", { name: "Engineering" }),
    );
    await user.click(
      screen.getByRole("checkbox", { name: "Send me product updates" }),
    );
    await user.click(screen.getByRole("button", { name: "Request access" }));

    const status = await screen.findByRole("status");
    expect(status).toHaveTextContent("name Ada Lovelace");
    expect(status).toHaveTextContent("topic Engineering");
    expect(status).toHaveTextContent("product updates on");
  });

  it("blocks the submit and focuses the first invalid field when required fields are empty", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Request access" }));

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /name/i })).toHaveFocus();
  });

  it("closes the modal with Escape", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "About this form" }));
    expect(
      await screen.findByRole("dialog", { name: "About this form" }),
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  it("flips data-theme on <html> with the Dark theme switch", async () => {
    const user = userEvent.setup();
    render(<App />);
    const toggle = screen.getByRole("switch", { name: "Dark theme" });

    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    await user.click(toggle);
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    await user.click(toggle);
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
  });
});
