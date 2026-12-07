import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { Button } from "../Button/Button.tsx";
import { DropZone, type DropZoneProps, FileTrigger } from "./index.ts";

// jsdom has no DataTransfer, so the drag events carry a small stand-in with the file items React Aria reads.
function dataTransferWith(files: File[]) {
  return {
    types: ["Files"],
    files,
    items: files.map((file) => ({
      kind: "file",
      type: file.type,
      getAsFile: () => file,
    })),
    dropEffect: "copy",
    effectAllowed: "all",
    getData: () => "",
    setData: () => {},
  };
}

function Upload_({ onDrop = () => {} }: { onDrop?: () => void }) {
  return (
    <DropZone
      title="Drop your CV here"
      description="PDF or DOCX, up to 10 MB."
      onDrop={onDrop}
    >
      <FileTrigger acceptedFileTypes={["application/pdf"]} onSelect={() => {}}>
        <Button variant="secondary" size="sm">
          Choose file
        </Button>
      </FileTrigger>
    </DropZone>
  );
}

describe("DropZone", () => {
  it("renders the icon, the title and the instruction inside the zone", () => {
    const { container } = render(<Upload_ />);
    const zone = container.querySelector(".psmc-ui-dropzone");
    expect(zone).toHaveTextContent("Drop your CV here");
    expect(zone).toHaveTextContent("PDF or DOCX, up to 10 MB.");
    expect(zone?.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(zone).toContainElement(
      screen.getByRole("button", { name: "Choose file" }),
    );
  });

  it("calls onDrop with the dropped files and marks the zone as a drop target while dragging", () => {
    const onDrop = vi.fn();
    const { container } = render(<Upload_ onDrop={onDrop} />);
    const zone = container.querySelector(".psmc-ui-dropzone") as HTMLElement;
    const file = new File(["cv"], "cv-2026.pdf", { type: "application/pdf" });
    const dataTransfer = dataTransferWith([file]);
    fireEvent.dragEnter(zone, { dataTransfer });
    expect(zone).toHaveAttribute("data-drop-target");
    fireEvent.dragOver(zone, { dataTransfer });
    fireEvent.drop(zone, { dataTransfer });
    expect(onDrop).toHaveBeenCalledTimes(1);
    expect(onDrop.mock.calls[0]?.[0]).toMatchObject({
      items: expect.any(Array),
    });
    expect(zone).not.toHaveAttribute("data-drop-target");
  });

  it("keeps the FileTrigger button focusable and passes the chosen file to onSelect", async () => {
    const onSelect = vi.fn();
    const { container } = render(
      <FileTrigger onSelect={onSelect}>
        <Button variant="secondary" size="sm">
          Choose file
        </Button>
      </FileTrigger>,
    );
    await keyboard.tab();
    expect(screen.getByRole("button", { name: "Choose file" })).toHaveFocus();
    const input = container.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    const file = new File(["cv"], "cv.pdf", { type: "application/pdf" });
    await userEvent.upload(input, file);
    expect(onSelect).toHaveBeenCalledTimes(1);
    const selected = onSelect.mock.calls[0]?.[0] as FileList;
    expect(Array.from(selected)).toEqual([file]);
  });

  it("has no invalid state: no isInvalid or errorMessage prop, and no invalid styling hook", () => {
    // Type level: the props are rejected at compile time (design.md P5).
    // @ts-expect-error isInvalid is not a DropZone prop
    const invalid = { isInvalid: true } satisfies DropZoneProps;
    // @ts-expect-error errorMessage is not a DropZone prop
    const message = { errorMessage: "Only PDF files." } satisfies DropZoneProps;
    expect(invalid).toBeDefined();
    expect(message).toBeDefined();
    const { container } = render(
      <DropZone
        title="Drop your CV here"
        {...({ isInvalid: true } as object)}
      />,
    );
    const zone = container.querySelector(".psmc-ui-dropzone");
    expect(zone).not.toHaveAttribute("data-invalid");
    expect(container.querySelector(".psmc-ui-field__error")).toBeNull();
  });

  it("is axe-clean in both themes", async () => {
    for (const theme of THEMES) {
      const { container, unmount } = renderInTheme(
        theme,
        <DropZone
          title="Drop your CV here"
          description="PDF or DOCX, up to 10 MB."
        >
          <Button variant="secondary" size="sm">
            Choose file
          </Button>
        </DropZone>,
      );
      await expectNoAxeViolations(container);
      unmount();
      resetTheme();
    }
  });
});
