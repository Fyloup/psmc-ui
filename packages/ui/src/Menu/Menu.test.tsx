import { Ellipsis, Pencil } from "@fyloup/psmc-icons";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { IconButton } from "../IconButton/IconButton.tsx";
import {
  Menu,
  MenuItem,
  MenuSection,
  MenuTrigger,
  SubmenuTrigger,
} from "./Menu.tsx";

function Actions(props: {
  onAction?: (key: unknown) => void;
  selectionMode?: "single";
}) {
  return (
    <MenuTrigger>
      <IconButton variant="tertiary" label="More actions">
        <Ellipsis />
      </IconButton>
      <Menu
        aria-label="Actions"
        onAction={props.onAction}
        selectionMode={props.selectionMode}
      >
        <MenuItem id="edit" icon={<Pencil />} shortcut="⌘E">
          Edit
        </MenuItem>
        <MenuItem id="duplicate" shortcut="⌘D">
          Duplicate
        </MenuItem>
        <MenuSection id="sort" title="Sort by">
          <MenuItem id="date">Date</MenuItem>
          <MenuItem id="name">Name</MenuItem>
        </MenuSection>
        <MenuItem id="archive" isDisabled>
          Archive
        </MenuItem>
      </Menu>
    </MenuTrigger>
  );
}

describe("Menu", () => {
  it("opens from an IconButton with the keyboard and focuses the first item", async () => {
    render(<Actions />);
    await keyboard.tab();
    expect(screen.getByRole("button", { name: "More actions" })).toHaveFocus();
    await keyboard.press("{Enter}");
    expect(await screen.findByRole("menu")).toBeInTheDocument();
    await waitFor(() =>
      expect(screen.getByRole("menuitem", { name: /Edit/ })).toHaveFocus(),
    );
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<Actions />);
    const trigger = screen.getByRole("button", { name: "More actions" });
    await keyboard.tab();
    await keyboard.press("{Enter}");
    await screen.findByRole("menu");
    await keyboard.press("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("moves between items with the arrow keys and skips disabled items", async () => {
    render(<Actions />);
    await keyboard.tab();
    await keyboard.press("{Enter}");
    await screen.findByRole("menu");
    await keyboard.press("{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: /Duplicate/ })).toHaveFocus();
    await keyboard.press("{ArrowDown}{ArrowDown}{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: "Archive" })).toHaveAttribute(
      "data-disabled",
    );
    expect(screen.getByRole("menuitem", { name: "Archive" })).not.toHaveFocus();
  });

  it("calls onAction with the item key when an item is chosen", async () => {
    const onAction = vi.fn();
    render(<Actions onAction={onAction} />);
    await userEvent.click(screen.getByRole("button", { name: "More actions" }));
    await userEvent.click(
      await screen.findByRole("menuitem", { name: /Duplicate/ }),
    );
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onAction.mock.calls[0]?.[0]).toBe("duplicate");
  });

  it("shows the shortcut in a keyboard element and the section title as the group name", async () => {
    const { container } = render(<Actions />);
    await userEvent.click(screen.getByRole("button", { name: "More actions" }));
    await screen.findByRole("menu");
    expect(container.ownerDocument.querySelector("kbd")).not.toBeNull();
    expect(screen.getByRole("group", { name: "Sort by" })).toHaveClass(
      "psmc-ui-list-section",
    );
  });

  it("marks the single selected item with data-selected", async () => {
    render(
      <MenuTrigger>
        <IconButton variant="tertiary" label="Sort">
          <Ellipsis />
        </IconButton>
        <Menu
          aria-label="Sort"
          selectionMode="single"
          defaultSelectedKeys={["name"]}
        >
          <MenuItem id="date">Date</MenuItem>
          <MenuItem id="name">Name</MenuItem>
        </Menu>
      </MenuTrigger>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Sort" }));
    expect(
      await screen.findByRole("menuitemradio", { name: "Name" }),
    ).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("menuitemradio", { name: "Date" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
  });

  it("opens a submenu with the right arrow", async () => {
    render(
      <MenuTrigger>
        <IconButton variant="tertiary" label="More">
          <Ellipsis />
        </IconButton>
        <Menu aria-label="Actions">
          <SubmenuTrigger>
            <MenuItem id="move">Move to</MenuItem>
            <Menu aria-label="Move to">
              <MenuItem id="inbox">Inbox</MenuItem>
              <MenuItem id="archive">Archive</MenuItem>
            </Menu>
          </SubmenuTrigger>
        </Menu>
      </MenuTrigger>,
    );
    await keyboard.tab();
    await keyboard.press("{Enter}");
    await screen.findByRole("menu");
    await keyboard.press("{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: /Move to/ })).toHaveFocus();
    await keyboard.press("{ArrowRight}");
    expect(
      await screen.findByRole("menu", { name: "Move to" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: /Move to/ })).toHaveAttribute(
      "data-has-submenu",
    );
  });

  it("is axe-clean with the menu open, in both themes", async () => {
    for (const theme of THEMES) {
      const { container, unmount } = renderInTheme(theme, <Actions />);
      await userEvent.click(
        screen.getByRole("button", { name: "More actions" }),
      );
      await screen.findByRole("menu");
      await expectNoAxeViolations(document.body);
      expect(container).toBeTruthy();
      unmount();
      resetTheme();
    }
  });
});
