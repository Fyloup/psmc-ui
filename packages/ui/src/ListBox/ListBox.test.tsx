import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { ListBox, ListBoxItem, ListBoxSection } from "./ListBox.tsx";

function Plans(props: {
  selectionMode?: "single" | "multiple";
  onSelectionChange?: (keys: unknown) => void;
  defaultSelectedKeys?: string[];
}) {
  return (
    <ListBox aria-label="Plan" {...props}>
      <ListBoxSection title="Plan">
        <ListBoxItem id="starter" description="1 project, community support">
          Starter
        </ListBoxItem>
        <ListBoxItem id="studio" description="10 projects, email support">
          Studio
        </ListBoxItem>
        <ListBoxItem id="agency" description="Unlimited projects">
          Agency
        </ListBoxItem>
      </ListBoxSection>
      <ListBoxItem id="enterprise" isDisabled>
        Enterprise
      </ListBoxItem>
    </ListBox>
  );
}

describe("ListBox", () => {
  it("selects one option in single mode and shows the check on the selected option", async () => {
    const { container } = render(<Plans selectionMode="single" />);
    const studio = screen.getByRole("option", { name: /Studio/ });
    await userEvent.click(studio);
    expect(studio).toHaveAttribute("aria-selected", "true");
    expect(studio).toHaveAttribute("data-selected");
    expect(studio.querySelector(".psmc-ui-option__check")).not.toBeNull();
    expect(screen.getByRole("option", { name: /Agency/ })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    expect(container.querySelectorAll(".psmc-ui-option__check")).toHaveLength(
      4,
    );
  });

  it("keeps several options selected in multiple mode", async () => {
    const onSelectionChange = vi.fn();
    render(
      <Plans selectionMode="multiple" onSelectionChange={onSelectionChange} />,
    );
    await userEvent.click(screen.getByRole("option", { name: /Starter/ }));
    await userEvent.click(screen.getByRole("option", { name: /Agency/ }));
    expect(screen.getByRole("option", { name: /Starter/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("option", { name: /Agency/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(onSelectionChange).toHaveBeenCalledTimes(2);
  });

  it("moves between options with the arrow keys and selects with Enter", async () => {
    render(<Plans selectionMode="single" />);
    await keyboard.tab();
    expect(screen.getByRole("option", { name: /Starter/ })).toHaveFocus();
    await keyboard.press("{ArrowDown}");
    expect(screen.getByRole("option", { name: /Studio/ })).toHaveFocus();
    await keyboard.press("{Enter}");
    expect(screen.getByRole("option", { name: /Studio/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("names each option by its label and describes it with the description line", () => {
    render(<Plans selectionMode="single" />);
    expect(
      screen.getByRole("option", { name: /Studio/ }),
    ).toHaveAccessibleDescription("10 projects, email support");
    expect(
      screen
        .getByRole("option", { name: /Studio/ })
        .querySelector(".psmc-ui-option__description"),
    ).toHaveTextContent("10 projects, email support");
  });

  it("does not select a disabled option", async () => {
    render(<Plans selectionMode="single" />);
    const enterprise = screen.getByRole("option", { name: "Enterprise" });
    expect(enterprise).toHaveAttribute("data-disabled");
    await userEvent.click(enterprise);
    expect(enterprise).toHaveAttribute("aria-selected", "false");
  });

  it("names each section after its title", () => {
    const { container } = render(<Plans selectionMode="single" />);
    expect(screen.getByRole("group", { name: "Plan" })).toHaveClass(
      "psmc-ui-list-section",
    );
    expect(
      container.querySelector(".psmc-ui-list-section__title"),
    ).toHaveTextContent("Plan");
  });

  it("is axe-clean with sections and descriptions, in both themes", async () => {
    for (const theme of THEMES) {
      const { container, unmount } = renderInTheme(
        theme,
        <Plans selectionMode="single" defaultSelectedKeys={["studio"]} />,
      );
      await expectNoAxeViolations(container);
      unmount();
      resetTheme();
    }
  });
});
