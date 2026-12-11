import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { IconButton } from "../IconButton/IconButton.tsx";
import { Tree, TreeItem } from "./Tree.tsx";

// The row that holds a title. React Aria gives each tree row role "row" and its title is the text inside it.
function rowOf(title: string): HTMLElement {
  const row = screen.getByText(title).closest<HTMLElement>('[role="row"]');
  if (!row) throw new Error(`no row for ${title}`);
  return row;
}

function Files(props: {
  selectionMode?: "none" | "single";
  expanded?: boolean;
}) {
  return (
    <Tree
      aria-label="Project files"
      selectionMode={props.selectionMode ?? "none"}
      defaultExpandedKeys={
        props.expanded ? ["project", "components"] : undefined
      }
    >
      <TreeItem id="project" textValue="project" title="project">
        <TreeItem id="components" textValue="components" title="components">
          <TreeItem
            id="button"
            textValue="Button"
            title="Button"
            actions={
              <IconButton
                variant="tertiary"
                size="sm"
                label="More actions for Button"
              >
                …
              </IconButton>
            }
          />
        </TreeItem>
        <TreeItem id="readme" textValue="README.md" title="README.md" />
      </TreeItem>
    </Tree>
  );
}

describe("Tree", () => {
  it("renders the rows with titles, and a chevron only on parent rows", () => {
    render(<Files expanded />);
    const project = rowOf("project");
    expect(project).toHaveClass("psmc-ui-tree-item");
    expect(
      project.querySelector(".psmc-ui-tree-item__title"),
    ).toHaveTextContent("project");
    expect(project.querySelector(".psmc-ui-tree-item__chevron")).not.toBeNull();
    expect(
      rowOf("README.md").querySelector(".psmc-ui-tree-item__chevron"),
    ).toBeNull();
  });

  it("expands with the right arrow and collapses with the left arrow", async () => {
    render(<Files />);
    rowOf("project").focus();
    const project = rowOf("project");
    expect(project).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("components")).toBeNull();
    await keyboard.press("{ArrowRight}");
    expect(project).toHaveAttribute("aria-expanded", "true");
    expect(project).toHaveAttribute("data-expanded", "true");
    expect(screen.getByText("components")).toBeInTheDocument();
    await keyboard.press("{ArrowLeft}");
    expect(project).toHaveAttribute("aria-expanded", "false");
  });

  it("indents each child one level deeper", async () => {
    render(<Files expanded />);
    const project = rowOf("project");
    const components = rowOf("components");
    const button = rowOf("Button");
    expect(project.style.getPropertyValue("--psmc-ui-tree-level")).toBe("0");
    expect(components.style.getPropertyValue("--psmc-ui-tree-level")).toBe("1");
    expect(button.style.getPropertyValue("--psmc-ui-tree-level")).toBe("2");
    expect(components).toHaveAttribute("aria-level", "2");
  });

  it("selects one row and sets aria-selected", async () => {
    render(<Files expanded selectionMode="single" />);
    await userEvent.click(rowOf("README.md"));
    expect(rowOf("README.md")).toHaveAttribute("aria-selected", "true");
    await userEvent.click(rowOf("components"));
    expect(rowOf("components")).toHaveAttribute("aria-selected", "true");
    expect(rowOf("README.md")).toHaveAttribute("aria-selected", "false");
  });

  it("reaches the row actions with the keyboard", async () => {
    render(<Files expanded />);
    rowOf("Button").focus();
    await keyboard.press("{ArrowRight}");
    const action = screen.getByRole("button", {
      name: "More actions for Button",
    });
    expect(action).toHaveFocus();
    // Hidden actions are clipped, not removed: the button keeps its place in the arrow and tab order.
    expect(action.closest(".psmc-ui-tree-item__actions")).not.toHaveAttribute(
      "hidden",
    );
    expect(action).not.toHaveAttribute("disabled");
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(theme, <Files expanded />);
    expect(screen.getByText("README.md")).toBeInTheDocument();
    resetTheme();
  });

  it.each(THEMES)(
    "has no axe violations under data-theme=%s",
    async (theme) => {
      const { container } = renderInTheme(
        theme,
        <Files expanded selectionMode="single" />,
      );
      await expectNoAxeViolations(container);
      resetTheme();
    },
  );
});
