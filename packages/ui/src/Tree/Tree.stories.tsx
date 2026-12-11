import { File, Folder } from "@fyloup/psmc-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { Selection } from "react-aria-components";
import { userEvent, waitFor, within } from "storybook/test";
import { IconButton } from "../IconButton/IconButton.tsx";
import { Tree, TreeItem } from "./Tree.tsx";

const meta = {
  title: "Collections/Tree",
  component: Tree,
  args: { "aria-label": "Project files" },
} satisfies Meta<typeof Tree>;

export default meta;
type Story = StoryObj<typeof meta>;

function actions(name: string) {
  return (
    <IconButton variant="tertiary" size="sm" label={`More actions for ${name}`}>
      <span aria-hidden="true">…</span>
    </IconButton>
  );
}

// The tree of the reference preview: the project, its components (Button is a third level), the bundle files and
// the assets. The expanded keys match the preview.
function ProjectTree(props: {
  withActions?: boolean;
  selectionMode?: "none" | "single";
  selectedKeys?: string[];
  defaultExpandedKeys?: string[];
}) {
  const rowActions = (name: string) =>
    props.withActions ? actions(name) : undefined;
  const [selected, setSelected] = useState<Selection>(
    new Set(props.selectedKeys ?? []),
  );
  return (
    <Tree
      aria-label="Project files"
      selectionMode={props.selectionMode ?? "none"}
      selectedKeys={props.selectedKeys ? selected : undefined}
      onSelectionChange={setSelected}
      defaultExpandedKeys={
        props.defaultExpandedKeys ?? ["project", "components"]
      }
    >
      <TreeItem
        id="project"
        textValue="project"
        title="project"
        icon={<Folder aria-hidden="true" />}
      >
        <TreeItem
          id="components"
          textValue="components"
          title="components"
          icon={<Folder aria-hidden="true" />}
        >
          <TreeItem
            id="button"
            textValue="Button"
            title="Button"
            icon={<Folder aria-hidden="true" />}
            actions={rowActions("Button")}
          >
            <TreeItem
              id="button-tsx"
              textValue="Button.tsx"
              title="Button.tsx"
              icon={<File aria-hidden="true" />}
            />
          </TreeItem>
          <TreeItem
            id="bundle-css"
            textValue="bundle.css"
            title="bundle.css"
            icon={<File aria-hidden="true" />}
            actions={rowActions("bundle.css")}
          />
          <TreeItem
            id="bundle-js"
            textValue="bundle.js"
            title="bundle.js"
            icon={<File aria-hidden="true" />}
          />
        </TreeItem>
        <TreeItem
          id="assets"
          textValue="assets"
          title="assets"
          icon={<Folder aria-hidden="true" />}
        >
          <TreeItem
            id="logo"
            textValue="logo.svg"
            title="logo.svg"
            icon={<File aria-hidden="true" />}
          />
        </TreeItem>
        <TreeItem
          id="readme"
          textValue="README.md"
          title="README.md"
          icon={<File aria-hidden="true" />}
        />
        <TreeItem
          id="tokens"
          textValue="tokens.json"
          title="tokens.json"
          icon={<File aria-hidden="true" />}
        />
      </TreeItem>
    </Tree>
  );
}

export const Default: Story = {
  render: () => <ProjectTree />,
};

// The row actions, shown on the rows that carry them (the reference preview has none).
export const WithActions: Story = {
  render: () => <ProjectTree selectionMode="single" withActions />,
};

export const Collapsed: Story = {
  render: () => <ProjectTree defaultExpandedKeys={[]} />,
};

export const Selected: Story = {
  render: () => (
    <ProjectTree selectionMode="single" selectedKeys={["bundle-css"]} />
  ),
};

// React Aria tracks hover only on selectable rows, so the hover story is selectable. The hovered row is bundle.css,
// which carries row actions, so the actions show.
export const Hover: Story = {
  tags: ["pointer-hover"],
  render: () => <ProjectTree selectionMode="single" withActions />,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const row = await waitFor(
      () =>
        within(canvasElement)
          .getByText("bundle.css")
          .closest('[role="row"]') as HTMLElement,
    );
    row.setAttribute("data-pointer-target", "");
    await userEvent.hover(row);
  },
};

// Keyboard focus on bundle.css: the row and its actions show, and Tab order reaches the actions.
export const Focus: Story = {
  render: () => <ProjectTree selectionMode="single" withActions />,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => within(canvasElement).getByText("bundle.css"));
    // Tab reaches the first row (project); bundle.css is three rows below it. Nothing is selected.
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}");
  },
};

// Static layout of the reference preview, in a 320px column on a surface-raised panel.
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div
      style={{
        width: "20rem",
        padding: "var(--psmc-ui-space-2)",
        background: "var(--psmc-ui-surface-raised)",
        borderRadius: "var(--psmc-ui-radius-lg)",
      }}
    >
      <ProjectTree selectionMode="single" selectedKeys={["bundle-css"]} />
    </div>
  ),
};
