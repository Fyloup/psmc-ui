import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { SortDescriptor } from "react-aria-components";
import { userEvent, waitFor, within } from "storybook/test";
import { StatusBadge } from "../StatusBadge/StatusBadge.tsx";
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

const meta = {
  title: "Collections/Table",
  component: Table,
  args: { "aria-label": "Projects" },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

interface Project {
  id: string;
  name: string;
  client: string;
  status: "success" | "warning" | "danger" | "info";
  statusLabel: string;
  budget: number;
  delivered: string;
}

const PROJECTS: Project[] = [
  {
    id: "design",
    name: "Design system",
    client: "PSMC",
    status: "success",
    statusLabel: "Live",
    budget: 18000,
    delivered: "26/11/2026",
  },
  {
    id: "hr",
    name: "HR portal",
    client: "Acme",
    status: "warning",
    statusLabel: "At risk",
    budget: 42500,
    delivered: "",
  },
  {
    id: "mobile",
    name: "Mobile app",
    client: "Globex",
    status: "info",
    statusLabel: "In review",
    budget: 9800,
    delivered: "",
  },
  {
    id: "legacy",
    name: "Legacy migration",
    client: "Initech",
    status: "danger",
    statusLabel: "Blocked",
    budget: 61200,
    delivered: "",
  },
];

const EURO = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

function renderProjectRow(project: Project) {
  return (
    <Row key={project.id} id={project.id}>
      <Cell>{project.name}</Cell>
      <Cell tone="muted">{project.client}</Cell>
      <Cell>
        <StatusBadge status={project.status}>{project.statusLabel}</StatusBadge>
      </Cell>
      <Cell align="end">{EURO.format(project.budget)}</Cell>
      <Cell align="end">{project.delivered || "—"}</Cell>
    </Row>
  );
}

// The consumer sorts the rows on onSortChange (design.md P3): psmc-ui does not sort data.
function sortProjects(items: Project[], descriptor: SortDescriptor) {
  const direction = descriptor.direction === "ascending" ? 1 : -1;
  return [...items].sort((a, b) => {
    if (descriptor.column === "budget")
      return (a.budget - b.budget) * direction;
    return a.name.localeCompare(b.name) * direction;
  });
}

function ProjectsTable(props: {
  sorted?: boolean;
  selectedKeys?: string[];
  rows?: Project[];
  loading?: boolean;
  emptyMessage?: string;
  resizable?: boolean;
  selectionMode?: "none" | "multiple";
}) {
  const [sort, setSort] = useState<SortDescriptor>({
    column: "name",
    direction: "ascending",
  });
  const rows = props.rows ?? PROJECTS;
  const items = props.sorted ? sortProjects(rows, sort) : rows;
  const table = (
    <Table
      aria-label="Projects"
      selectionMode={props.selectionMode ?? "none"}
      selectedKeys={props.selectedKeys}
      sortDescriptor={props.sorted ? sort : undefined}
      onSortChange={setSort}
    >
      <TableHeader>
        <Column id="name" isRowHeader allowsSorting={props.sorted}>
          {props.resizable ? (
            <>
              Project
              <ColumnResizer aria-label="Resize project" />
            </>
          ) : (
            "Project"
          )}
        </Column>
        <Column id="client">Client</Column>
        <Column id="status">Status</Column>
        <Column id="budget" align="end" allowsSorting={props.sorted}>
          Budget
        </Column>
        <Column id="delivered" align="end">
          Delivered
        </Column>
      </TableHeader>
      {props.loading ? (
        <TableBody>
          {items.map(renderProjectRow)}
          <TableLoadMoreItem isLoading>{null}</TableLoadMoreItem>
        </TableBody>
      ) : (
        <TableBody
          items={items}
          renderEmptyState={
            props.emptyMessage ? () => props.emptyMessage : undefined
          }
        >
          {renderProjectRow}
        </TableBody>
      )}
    </Table>
  );
  return props.resizable ? (
    <ResizableTableContainer>{table}</ResizableTableContainer>
  ) : (
    table
  );
}

export const Default: Story = {
  render: () => <ProjectsTable />,
};

export const Sorted: Story = {
  render: () => <ProjectsTable sorted />,
};

export const Selected: Story = {
  render: () => (
    <ProjectsTable selectionMode="multiple" selectedKeys={["design", "hr"]} />
  ),
};

export const PartialSelection: Story = {
  render: () => (
    <ProjectsTable selectionMode="multiple" selectedKeys={["hr"]} />
  ),
};

// React Aria only tracks hover on rows that can be selected, pressed or dragged, so the hover and focus stories
// use selection (the reference rows have checkboxes).
export const Hover: Story = {
  tags: ["pointer-hover"],
  render: () => <ProjectsTable selectionMode="multiple" />,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // React Aria builds the rows after the first render, so wait for the row before it is marked.
    const cell = await waitFor(() =>
      within(canvasElement).getByText("HR portal"),
    );
    const row = cell.closest("tr") as HTMLElement;
    row.querySelector("td")?.setAttribute("data-pointer-target", "");
    await userEvent.hover(row);
  },
};

// Keyboard focus: Tab into the table, then move down to the last row.
export const Focus: Story = {
  render: () => <ProjectsTable selectionMode="multiple" />,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => within(canvasElement).getByText("Legacy migration"));
    // Tab focuses the first row; the focus ring is drawn on the fourth row. Nothing is selected.
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}");
  },
};

export const Resizable: Story = {
  render: () => <ProjectsTable resizable />,
};

export const Empty: Story = {
  render: () => <ProjectsTable rows={[]} emptyMessage="No projects yet" />,
};

export const Loading: Story = {
  render: () => <ProjectsTable loading />,
};

// Static layout of the reference preview: sorted by project, the first row selected, the header indeterminate.
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <Table
      aria-label="Projects"
      selectionMode="multiple"
      selectedKeys={["design"]}
      sortDescriptor={{ column: "name", direction: "ascending" }}
      onSortChange={() => {}}
    >
      <TableHeader>
        <Column id="name" isRowHeader allowsSorting>
          Project
        </Column>
        <Column id="client">Client</Column>
        <Column id="status">Status</Column>
        <Column id="budget" align="end" allowsSorting>
          Budget
        </Column>
        <Column id="delivered" align="end">
          Delivered
        </Column>
      </TableHeader>
      <TableBody items={PROJECTS}>{renderProjectRow}</TableBody>
    </Table>
  ),
};
