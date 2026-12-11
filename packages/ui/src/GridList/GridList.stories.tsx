import {
  Download,
  Ellipsis,
  File,
  Folder,
  LayoutGrid,
} from "@fyloup/psmc-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { useState } from "react";
import type { Selection } from "react-aria-components";
import { userEvent, waitFor, within } from "storybook/test";
import { IconButton } from "../IconButton/IconButton.tsx";
import { useDragAndDrop } from "../index.ts";
import { DropIndicator, GridList, GridListItem } from "./GridList.tsx";

const meta = {
  title: "Collections/GridList",
  component: GridList,
  args: { "aria-label": "Files" },
} satisfies Meta<typeof GridList>;

export default meta;
type Story = StoryObj<typeof meta>;

interface FileRow {
  id: string;
  name: string;
  meta: string;
}

const FILES: FileRow[] = [
  { id: "cv", name: "cv-philippe-2026.pdf", meta: "PDF · 240 KB · Today" },
  {
    id: "case",
    name: "portfolio-case-study.pdf",
    meta: "PDF · 3.1 MB · 12 Nov",
  },
  {
    id: "tokens",
    name: "design-system-tokens.json",
    meta: "JSON · 8 KB · 26 Nov",
  },
];

function fileActions(file: FileRow) {
  return (
    <>
      <IconButton variant="tertiary" size="sm" label={`Download ${file.name}`}>
        <Download aria-hidden="true" />
      </IconButton>
      <IconButton
        variant="tertiary"
        size="sm"
        label={`More actions for ${file.name}`}
      >
        <Ellipsis aria-hidden="true" />
      </IconButton>
    </>
  );
}

function renderFile(file: FileRow) {
  return (
    <GridListItem
      id={file.id}
      textValue={file.name}
      media={<File aria-hidden="true" />}
      title={file.name}
      description={file.meta}
      actions={fileActions(file)}
    />
  );
}

interface ProjectCard {
  id: string;
  name: string;
  meta: string;
  icon: ReactNode;
}

// The cards of the reference preview's grid layout.
const PROJECTS: ProjectCard[] = [
  {
    id: "design",
    name: "Design system",
    meta: "PSMC · 26 Nov",
    icon: <LayoutGrid aria-hidden="true" />,
  },
  {
    id: "hr",
    name: "HR portal",
    meta: "Acme · 12 Nov",
    icon: <Folder aria-hidden="true" />,
  },
  {
    id: "mobile",
    name: "Mobile app",
    meta: "Globex · 3 Nov",
    icon: <File aria-hidden="true" />,
  },
  {
    id: "case",
    name: "Case study",
    meta: "PDF · 3.1 MB",
    icon: <File aria-hidden="true" />,
  },
];

function renderProject(project: ProjectCard) {
  return (
    <GridListItem
      id={project.id}
      textValue={project.name}
      media={project.icon}
      title={project.name}
      description={project.meta}
      actions={
        <IconButton
          variant="tertiary"
          size="sm"
          label={`More actions for ${project.name}`}
        >
          <Ellipsis aria-hidden="true" />
        </IconButton>
      }
    />
  );
}

function ProjectGrid(props: {
  selectionMode?: "none" | "multiple";
  selectedKeys?: string[];
  width?: string;
}) {
  return (
    <div style={{ maxWidth: props.width ?? "65rem" }}>
      <GridList
        aria-label="Projects"
        layout="grid"
        items={PROJECTS}
        selectionMode={props.selectionMode ?? "none"}
        defaultSelectedKeys={props.selectedKeys}
      >
        {renderProject}
      </GridList>
    </div>
  );
}

function FileList(props: {
  rows?: FileRow[];
  selectionMode?: "none" | "multiple";
  selectedKeys?: string[];
  layout?: "stack" | "grid";
  emptyMessage?: string;
}) {
  const [selected, setSelected] = useState<Selection>(
    new Set(props.selectedKeys ?? []),
  );
  return (
    <GridList
      aria-label="Files"
      items={props.rows ?? FILES}
      selectionMode={props.selectionMode ?? "none"}
      selectedKeys={props.selectedKeys ? selected : undefined}
      onSelectionChange={setSelected}
      layout={props.layout}
      renderEmptyState={
        props.emptyMessage ? () => props.emptyMessage : undefined
      }
    >
      {renderFile}
    </GridList>
  );
}

export const Default: Story = {
  render: () => <FileList />,
};

export const Selected: Story = {
  render: () => (
    <FileList selectionMode="multiple" selectedKeys={["cv", "tokens"]} />
  ),
};

// Hover needs a row that can be selected, pressed or dragged: React Aria tracks no hover otherwise.
export const Hover: Story = {
  tags: ["pointer-hover"],
  render: () => <FileList selectionMode="multiple" />,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const row = await waitFor(
      () =>
        within(canvasElement)
          .getByText("portfolio-case-study.pdf")
          .closest('[role="row"]') as HTMLElement,
    );
    row.setAttribute("data-pointer-target", "");
    await userEvent.hover(row);
  },
};

// Keyboard focus: Tab into the list, then move down to the third row. Nothing is selected.
export const Focus: Story = {
  render: () => <FileList selectionMode="multiple" />,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() =>
      within(canvasElement).getByText("design-system-tokens.json"),
    );
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
  },
};

// The grid layout: compact cards in columns of at least grid-item-min-width, space-4 apart. Two cards to a row
// at 40rem, so the down arrow skips a column (the grid layout is two-dimensional).
export const GridLayout: Story = {
  render: () => <ProjectGrid width="40rem" />,
};

export const GridSelected: Story = {
  render: () => (
    <ProjectGrid selectionMode="multiple" selectedKeys={["design", "mobile"]} />
  ),
};

export const GridHover: Story = {
  tags: ["pointer-hover"],
  render: () => <ProjectGrid selectionMode="multiple" />,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const card = await waitFor(
      () =>
        within(canvasElement)
          .getByText("HR portal")
          .closest('[role="row"]') as HTMLElement,
    );
    card.setAttribute("data-pointer-target", "");
    await userEvent.hover(card);
  },
};

// Keyboard focus in the grid layout: Tab into the list, then move right to the third card. The ring sits outside
// the card.
export const GridFocus: Story = {
  render: () => <ProjectGrid selectionMode="multiple" />,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => within(canvasElement).getByText("Mobile app"));
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
  },
};

// A drag in the grid layout: the visual suite drags the first card over the start edge of the second, and the
// vertical line is drawn in the gap before it.
export const GridDrag: Story = {
  tags: ["drag-indicator"],
  render: function GridDragStory() {
    const [items, setItems] = useState(PROJECTS);
    const { dragAndDropHooks } = useDragAndDrop({
      getItems: (keys) =>
        [...keys].map((key) => ({ "text/plain": String(key) })),
      renderDropIndicator: (target) => <DropIndicator target={target} />,
      onReorder(event) {
        setItems((current) => {
          const moved = current.filter((card) => event.keys.has(card.id));
          const rest = current.filter((card) => !event.keys.has(card.id));
          const index = rest.findIndex((card) => card.id === event.target.key);
          const at = event.target.dropPosition === "after" ? index + 1 : index;
          return [...rest.slice(0, at), ...moved, ...rest.slice(at)];
        });
      },
    });
    return (
      <div style={{ maxWidth: "65rem" }}>
        <GridList
          aria-label="Projects"
          layout="grid"
          items={items}
          dragAndDropHooks={dragAndDropHooks}
        >
          {renderProject}
        </GridList>
      </div>
    );
  },
};

export const Empty: Story = {
  render: () => <FileList rows={[]} emptyMessage="No files yet" />,
};

// The insertion line of a drag. The visual suite drags the first row over the top edge of the second with the
// pointer (tests/visual/stories.spec.ts, the drag-indicator tag), because React Aria reads a real drag only.
export const Drag: Story = {
  tags: ["drag-indicator"],
  render: function DragStory() {
    const [items, setItems] = useState(FILES);
    const { dragAndDropHooks } = useDragAndDrop({
      getItems: (keys) =>
        [...keys].map((key) => ({ "text/plain": String(key) })),
      renderDropIndicator: (target) => <DropIndicator target={target} />,
      onReorder(event) {
        setItems((current) => {
          const moved = current.filter((row) => event.keys.has(row.id));
          const rest = current.filter((row) => !event.keys.has(row.id));
          const index = rest.findIndex((row) => row.id === event.target.key);
          const at = event.target.dropPosition === "after" ? index + 1 : index;
          return [...rest.slice(0, at), ...moved, ...rest.slice(at)];
        });
      },
    });
    return (
      <GridList
        aria-label="Files"
        items={items}
        dragAndDropHooks={dragAndDropHooks}
      >
        {renderFile}
      </GridList>
    );
  },
};

// Static layout of the reference preview: the stack layout with the first row selected, then the grid layout
// with the first card selected.
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <div style={{ width: "32.5rem" }}>
        <GridList
          aria-label="Files"
          items={FILES}
          selectionMode="multiple"
          selectedKeys={["cv"]}
        >
          {renderFile}
        </GridList>
      </div>
      <ProjectGrid selectionMode="multiple" selectedKeys={["design"]} />
    </div>
  ),
};
