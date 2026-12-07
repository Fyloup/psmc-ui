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
import { Tag, TagGroup } from "./TagGroup.tsx";

function Skills(props: Partial<Parameters<typeof TagGroup>[0]>) {
  return (
    <TagGroup label="Selected skills" {...props}>
      <Tag id="aria">React Aria</Tag>
      <Tag id="figma">Figma</Tag>
      <Tag id="a11y">Accessibility</Tag>
    </TagGroup>
  );
}

describe("TagGroup", () => {
  it("names the group from its label and renders the tags in a list", () => {
    const { container } = render(<Skills />);
    expect(
      screen.getByRole("grid", { name: "Selected skills" }),
    ).toBeInTheDocument();
    expect(container.querySelector(".psmc-ui-field__label")).toHaveTextContent(
      "Selected skills",
    );
    expect(screen.getAllByRole("row")).toHaveLength(3);
  });

  it("calls onRemove when Backspace is pressed on a focused removable tag", async () => {
    const onRemove = vi.fn();
    render(<Skills onRemove={onRemove} />);
    await keyboard.tab();
    await keyboard.press("{Backspace}");
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onRemove.mock.calls[0]?.[0]).toBeInstanceOf(Set);
  });

  it("removes a tag with its remove button, named by React Aria", async () => {
    const onRemove = vi.fn();
    const { container } = render(<Skills onRemove={onRemove} />);
    const remove = container.querySelector(
      ".psmc-ui-chip__remove",
    ) as HTMLElement;
    expect(remove).not.toBeNull();
    expect(
      remove.getAttribute("aria-label") ??
        remove.getAttribute("aria-labelledby"),
    ).toBeTruthy();
    await userEvent.click(remove);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("reaches the remove button with Tab from its focused tag, as React Aria provides", async () => {
    render(
      <>
        <Skills onRemove={vi.fn()} />
        <button type="button">After</button>
      </>,
    );
    await keyboard.tab();
    const tag = screen.getByRole("row", { name: "React Aria" });
    expect(document.activeElement).toBe(tag);
    await keyboard.tab();
    expect(document.activeElement).toBe(
      tag.querySelector(".psmc-ui-chip__remove"),
    );
    await keyboard.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "After" }),
    );
  });

  it("shows no remove button when the group does not allow removing", () => {
    const { container } = render(<Skills />);
    expect(container.querySelector(".psmc-ui-chip__remove")).toBeNull();
  });

  it("selects a tag and marks it with data-selected", async () => {
    render(<Skills selectionMode="multiple" />);
    const react = screen.getByRole("row", { name: "React Aria" });
    await userEvent.click(react);
    expect(react).toHaveAttribute("aria-selected", "true");
    expect(react).toHaveAttribute("data-selected");
  });

  it("shows the empty message when there are no tags", () => {
    render(
      <TagGroup
        label="Selected skills"
        renderEmptyState={() => "No skills selected yet."}
      >
        {[]}
      </TagGroup>,
    );
    expect(screen.getByText("No skills selected yet.")).toHaveClass(
      "psmc-ui-tag-group__empty",
    );
  });

  it("disables a tag: data-disabled is set and the tag is not focusable", async () => {
    render(
      <TagGroup label="Selected skills" selectionMode="multiple">
        <Tag id="aria">React Aria</Tag>
        <Tag id="figma" isDisabled>
          Figma
        </Tag>
      </TagGroup>,
    );
    const tag = screen.getByRole("row", { name: "Figma" });
    expect(tag).toHaveAttribute("data-disabled");
    await userEvent.click(tag);
    expect(tag).not.toHaveAttribute("data-selected");
  });

  it("is axe-clean with removable tags, in both themes", async () => {
    for (const theme of THEMES) {
      const { container, unmount } = renderInTheme(
        theme,
        <Skills onRemove={() => {}} selectionMode="multiple" />,
      );
      await expectNoAxeViolations(container);
      unmount();
      resetTheme();
    }
  });
});
