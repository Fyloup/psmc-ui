import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { type ReactNode, useState } from "react";
import type { SortDescriptor } from "react-aria-components";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import {
  Cell,
  Column,
  ColumnResizer,
  ResizableTableContainer,
  Row,
  Table,
  TableBody,
  TableHeader,
  TableLoadMoreItem,
} from "./Table.tsx";

const PROJECTS = [
  { id: "design", name: "Design system", budget: "18 000 €" },
  { id: "hr", name: "HR portal", budget: "42 500 €" },
  { id: "mobile", name: "Mobile app", budget: "9 800 €" },
];

function ProjectTable(props: {
  sortable?: boolean;
  selectionMode?: "none" | "multiple";
  selectedKeys?: string[];
  onSortChange?: (value: SortDescriptor) => void;
  renderEmptyState?: () => ReactNode;
  rows?: typeof PROJECTS;
}) {
  const [sort, setSort] = useState<SortDescriptor>({
    column: "name",
    direction: "ascending",
  });
  return (
    <Table
      aria-label="Projects"
      selectionMode={props.selectionMode ?? "none"}
      selectedKeys={props.selectedKeys}
      sortDescriptor={props.sortable ? sort : undefined}
      onSortChange={(value) => {
        setSort(value);
        props.onSortChange?.(value);
      }}
    >
      <TableHeader>
        <Column id="name" isRowHeader allowsSorting={props.sortable}>
          Project
        </Column>
        <Column id="budget" align="end" allowsSorting={props.sortable}>
          Budget
        </Column>
      </TableHeader>
      <TableBody
        items={props.rows ?? PROJECTS}
        renderEmptyState={props.renderEmptyState}
      >
        {(item) => (
          <Row id={item.id}>
            <Cell>{item.name}</Cell>
            <Cell align="end" tone="muted">
              {item.budget}
            </Cell>
          </Row>
        )}
      </TableBody>
    </Table>
  );
}

describe("Table", () => {
  it("renders the headers and rows with the psmc-ui classes", () => {
    render(<ProjectTable />);
    expect(screen.getByRole("columnheader", { name: "Project" })).toHaveClass(
      "psmc-ui-column",
    );
    expect(screen.getByText("HR portal")).toHaveClass("psmc-ui-cell");
    expect(screen.getByText("42 500 €")).toHaveClass("psmc-ui-cell--end");
    expect(screen.getByText("42 500 €")).toHaveClass("psmc-ui-cell--muted");
  });

  it("moves focus to the cell below with the down arrow", async () => {
    render(<ProjectTable />);
    await userEvent.click(screen.getByText("Design system"));
    expect(screen.getByText("Design system").closest("td")).toHaveFocus();
    await keyboard.press("{ArrowDown}");
    expect(screen.getByText("HR portal").closest("td")).toHaveFocus();
  });

  it("calls onSortChange and sets aria-sort when a sortable header is pressed", async () => {
    const onSortChange = vi.fn();
    render(<ProjectTable sortable onSortChange={onSortChange} />);
    const header = screen.getByRole("columnheader", { name: "Budget" });
    await userEvent.click(header);
    expect(onSortChange).toHaveBeenCalledWith({
      column: "budget",
      direction: "ascending",
    });
    expect(header).toHaveAttribute("aria-sort", "ascending");
    expect(header).toHaveClass("psmc-ui-column--sorted");
    expect(header.querySelector(".psmc-ui-column__sort")).not.toBeNull();
  });

  it("shows the psmc-ui checkbox selection column and an indeterminate header on partial selection", () => {
    render(<ProjectTable selectionMode="multiple" selectedKeys={["hr"]} />);
    const checkboxes = screen.getAllByRole("checkbox");
    // Header checkbox plus one per row.
    expect(checkboxes).toHaveLength(4);
    expect(checkboxes[0]).toHaveProperty("indeterminate", true);
    expect(checkboxes[0]!.closest(".psmc-ui-checkbox")).not.toBeNull();
    expect(checkboxes[2]).toBeChecked();
    expect(screen.getByText("HR portal").closest("tr")).toHaveAttribute(
      "data-selected",
      "true",
    );
  });

  it("styles the empty state with renderEmptyState", () => {
    render(
      <ProjectTable rows={[]} renderEmptyState={() => "No projects yet"} />,
    );
    const message = screen.getByText("No projects yet");
    expect(message.closest(".psmc-ui-table-empty")).not.toBeNull();
  });

  it("resizes a column with the keyboard", async () => {
    render(
      <ResizableTableContainer>
        <Table aria-label="Resizable">
          <TableHeader>
            <Column id="name" isRowHeader defaultWidth={160} minWidth={80}>
              Project
              <ColumnResizer aria-label="Resize project" />
            </Column>
          </TableHeader>
          <TableBody>
            <Row id="a">
              <Cell>Design system</Cell>
            </Row>
          </TableBody>
        </Table>
      </ResizableTableContainer>,
    );
    // The resizer is a range input. jsdom does not move it with arrow keys, so the step is set as the browser
    // sets it on ArrowRight (a change event on the input). The arrow key itself is checked in the browser.
    const handle = screen.getByRole("slider", { name: /Resize project/ });
    const header = screen.getByRole("columnheader", { name: /Project/ });
    handle.focus();
    expect(handle).toHaveFocus();
    expect(header.style.width).toBe("160px");
    fireEvent.change(handle, { target: { value: "170" } });
    expect(header.style.width).toBe("170px");
  });

  it("shows a loading row with an indeterminate progress bar", () => {
    // React Aria observes the load-more sentinel, which jsdom does not provide.
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    render(
      <Table aria-label="Loading">
        <TableHeader>
          <Column id="name" isRowHeader>
            Project
          </Column>
        </TableHeader>
        <TableBody>
          <Row id="a">
            <Cell>Design system</Cell>
          </Row>
          <TableLoadMoreItem isLoading>{null}</TableLoadMoreItem>
        </TableBody>
      </Table>,
    );
    const loading = document.querySelector(".psmc-ui-table-load-more");
    expect(loading).not.toBeNull();
    expect(
      within(loading as HTMLElement).getByRole("progressbar"),
    ).toBeInTheDocument();
    vi.unstubAllGlobals();
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(theme, <ProjectTable />);
    expect(screen.getByText("HR portal")).toBeInTheDocument();
    resetTheme();
  });

  it.each(THEMES)(
    "has no axe violations under data-theme=%s",
    async (theme) => {
      const { container } = renderInTheme(
        theme,
        <ProjectTable
          sortable
          selectionMode="multiple"
          selectedKeys={["hr"]}
        />,
      );
      await expectNoAxeViolations(container);
      resetTheme();
    },
  );
});
