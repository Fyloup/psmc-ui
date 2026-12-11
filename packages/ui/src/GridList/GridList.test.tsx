import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { type ReactNode, useState } from "react";
import type { Selection } from "react-aria-components";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { useDragAndDrop } from "../index.ts";
import { GridList, GridListItem } from "./GridList.tsx";

const FILES = [
  { id: "cv", name: "cv-2026.pdf", meta: "PDF · 240 KB" },
  { id: "case", name: "portfolio.pdf", meta: "PDF · 3.1 MB" },
  { id: "tokens", name: "tokens.json", meta: "JSON · 8 KB" },
];

function FileList(props: {
  selectionMode?: "none" | "multiple";
  layout?: "stack" | "grid";
  onAction?: (key: string) => void;
  selectedKeys?: string[];
  onSelectionChange?: (keys: Selection) => void;
  rows?: typeof FILES;
  renderEmptyState?: () => ReactNode;
}) {
  return (
    <GridList
      aria-label="Files"
      selectionMode={props.selectionMode ?? "none"}
      layout={props.layout}
      selectedKeys={props.selectedKeys}
      onSelectionChange={props.onSelectionChange}
      renderEmptyState={props.renderEmptyState}
      items={props.rows ?? FILES}
    >
      {(file) => (
        <GridListItem
          id={file.id}
          textValue={file.name}
          title={file.name}
          description={file.meta}
          media={<span>PDF</span>}
          actions={
            <button type="button" aria-label={`Download ${file.name}`}>
              Download
            </button>
          }
        />
      )}
    </GridList>
  );
}

function Reorderable(props: {
  onMove: (keys: string[], target: string, position: string) => void;
}) {
  const [items, setItems] = useState(FILES);
  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) => {
      return [...keys].map((key) => ({ "text/plain": String(key) }));
    },
    onReorder(event) {
      props.onMove(
        [...event.keys].map(String),
        String(event.target.key),
        event.target.dropPosition,
      );
      setItems((current) => current);
    },
  });
  return (
    <GridList
      aria-label="Reorder"
      items={items}
      dragAndDropHooks={dragAndDropHooks}
    >
      {(file) => (
        <GridListItem id={file.id} textValue={file.name} title={file.name} />
      )}
    </GridList>
  );
}

describe("GridList", () => {
  it("renders each row with its title, description, media and actions", () => {
    render(<FileList />);
    const row = screen.getByRole("row", { name: /cv-2026.pdf/ });
    expect(row).toHaveClass("psmc-ui-grid-list-item");
    expect(
      row.querySelector(".psmc-ui-grid-list-item__title"),
    ).toHaveTextContent("cv-2026.pdf");
    expect(
      row.querySelector(".psmc-ui-grid-list-item__description"),
    ).toHaveTextContent("PDF · 240 KB");
    expect(row.querySelector(".psmc-ui-grid-list-item__media")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(
      screen.getByRole("button", { name: "Download cv-2026.pdf" }),
    ).toBeInTheDocument();
  });

  it("moves focus between rows with the arrow keys", async () => {
    render(<FileList />);
    await userEvent.click(screen.getByText("cv-2026.pdf"));
    await keyboard.press("{ArrowDown}");
    expect(screen.getByRole("row", { name: /portfolio.pdf/ })).toHaveFocus();
  });

  it("moves focus into the row actions with the right arrow", async () => {
    render(<FileList />);
    await userEvent.click(screen.getByText("cv-2026.pdf"));
    await keyboard.press("{ArrowRight}");
    expect(
      screen.getByRole("button", { name: "Download cv-2026.pdf" }),
    ).toHaveFocus();
  });

  it("selects a row with its checkbox and with the space bar", async () => {
    const onSelectionChange = vi.fn();
    render(
      <FileList
        selectionMode="multiple"
        onSelectionChange={onSelectionChange}
      />,
    );
    const checkbox = screen.getAllByRole("checkbox")[1]!;
    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(screen.getByRole("row", { name: /portfolio.pdf/ })).toHaveAttribute(
      "data-selected",
      "true",
    );
    const tokens = screen.getByRole("row", { name: /tokens.json/ });
    tokens.focus();
    await keyboard.press(" ");
    expect(tokens).toHaveAttribute("data-selected", "true");
    expect(onSelectionChange).toHaveBeenCalled();
  });

  it("moves in two dimensions in the grid layout", async () => {
    render(<FileList layout="grid" />);
    await userEvent.click(screen.getByText("cv-2026.pdf"));
    await keyboard.press("{ArrowRight}");
    expect(screen.getByRole("row", { name: /portfolio.pdf/ })).toHaveFocus();
  });

  it("renders grid cards with the media on top and the title and actions in the foot", () => {
    render(<FileList layout="grid" selectionMode="multiple" />);
    const card = screen.getByRole("row", { name: /cv-2026.pdf/ });
    expect(card).toHaveClass("psmc-ui-grid-list-item--grid");
    const cell = card.querySelector(':scope > [role="gridcell"]');
    const parts = [...(cell?.children ?? [])].map((el) => el.className);
    expect(parts[0]).toContain("psmc-ui-checkbox");
    expect(parts[1]).toContain("psmc-ui-grid-list-item__media");
    expect(parts[2]).toContain("psmc-ui-grid-list-item__foot");
    const foot = cell?.children[2];
    expect(
      foot?.querySelector(".psmc-ui-grid-list-item__title"),
    ).toHaveTextContent("cv-2026.pdf");
    expect(
      foot?.querySelector(".psmc-ui-grid-list-item__actions"),
    ).not.toBeNull();
  });

  it("styles the empty state", () => {
    render(<FileList rows={[]} renderEmptyState={() => "No files yet"} />);
    expect(
      screen.getByText("No files yet").closest(".psmc-ui-grid-list-empty"),
    ).not.toBeNull();
  });

  it("reorders with useDragAndDrop and calls onReorder on drop", async () => {
    const onReorder = vi.fn();
    render(<Reorderable onMove={onReorder} />);
    const [first, second] = [
      screen.getByRole("row", { name: /cv-2026.pdf/ }),
      screen.getByRole("row", { name: /portfolio.pdf/ }),
    ];
    const dataTransfer = new Map<string, string>();
    const transfer: {
      items: { kind: string; type: string }[] & {
        add: (value: string, type: string) => void;
      };
      [key: string]: unknown;
    } = {
      setData: (type: string, value: string) => dataTransfer.set(type, value),
      getData: (type: string) => dataTransfer.get(type) ?? "",
      items: Object.assign([] as { kind: string; type: string }[], {
        add: (value: string, type: string) => {
          dataTransfer.set(type, value);
          transfer.items.push({ kind: "string", type });
        },
      }),
      get types() {
        return [...dataTransfer.keys()];
      },
      effectAllowed: "all",
      dropEffect: "move",
      setDragImage: () => undefined,
    };
    // jsdom has no DragEvent, so testing-library would build a plain Event without coordinates. A MouseEvent
    // subclass keeps clientX and clientY, which React Aria reads to find the drop position.
    vi.stubGlobal("DragEvent", class DragEventShim extends MouseEvent {});
    // jsdom has no layout: give the second row a box, so a drop near its top edge lands before it.
    [first, second].forEach((row, index) => {
      const top = 60 + index * 40;
      const box = {
        top,
        bottom: top + 40,
        left: 0,
        right: 200,
        width: 200,
        height: 40,
        x: 0,
        y: top,
      };
      row.getBoundingClientRect = () =>
        ({ ...box, toJSON: () => box }) as DOMRect;
    });
    const list = screen.getByRole("grid");
    const listBox = {
      top: 0,
      bottom: 200,
      left: 0,
      right: 200,
      width: 200,
      height: 200,
      x: 0,
      y: 0,
    };
    list.getBoundingClientRect = () =>
      ({ ...listBox, toJSON: () => listBox }) as DOMRect;
    fireEvent.dragStart(first, { dataTransfer: transfer });
    fireEvent.dragEnter(list, {
      dataTransfer: transfer,
      clientX: 10,
      clientY: 105,
    });
    fireEvent.dragOver(list, {
      dataTransfer: transfer,
      clientX: 10,
      clientY: 105,
    });
    fireEvent.drop(list, { dataTransfer: transfer, clientX: 10, clientY: 105 });
    // React Aria reads the drag data asynchronously, so onReorder runs after the drop event.
    // The dragged row is "cv", dropped before "case", the row under the pointer.
    await waitFor(() =>
      expect(onReorder).toHaveBeenCalledWith(["cv"], "case", "before"),
    );
    vi.unstubAllGlobals();
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(theme, <FileList />);
    expect(screen.getByText("tokens.json")).toBeInTheDocument();
    resetTheme();
  });

  it.each(THEMES)(
    "has no axe violations under data-theme=%s",
    async (theme) => {
      const { container } = renderInTheme(
        theme,
        <FileList selectionMode="multiple" selectedKeys={["case"]} />,
      );
      await expectNoAxeViolations(container);
      resetTheme();
    },
  );
});
