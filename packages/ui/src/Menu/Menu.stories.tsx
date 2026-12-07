import {
  ChevronDown,
  Download,
  Ellipsis,
  File,
  Folder,
  Pencil,
} from "@fyloup/psmc-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { Button } from "../Button/Button.tsx";
import { IconButton } from "../IconButton/IconButton.tsx";
import {
  Menu,
  MenuItem,
  MenuSection,
  MenuTrigger,
  SubmenuTrigger,
} from "./Menu.tsx";

const meta = {
  title: "Overlays/Menu",
  component: Menu,
  args: { "aria-label": "Actions" },
  render: (args) => (
    <MenuTrigger>
      <Button variant="secondary" endIcon={<Ellipsis />}>
        Actions
      </Button>
      <Menu {...args}>
        <MenuItem id="edit" icon={<Pencil />} shortcut="⌘E">
          Edit
        </MenuItem>
        <MenuItem id="duplicate" shortcut="⌘D">
          Duplicate
        </MenuItem>
        <MenuItem id="download">Download</MenuItem>
      </Menu>
    </MenuTrigger>
  ),
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). The hover story points a real pointer at
// the trigger, and the focus story tabs onto it. Open states are opened by a click in play, as in Phase 1.
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const trigger = within(canvasElement).getByRole("button");
  trigger.setAttribute("data-pointer-target", "");
  return userEvent.hover(trigger);
}
function focus() {
  return userEvent.tab();
}
async function open({ canvasElement }: { canvasElement: HTMLElement }) {
  await userEvent.click(within(canvasElement).getByRole("button"));
  await within(canvasElement.ownerDocument.body).findByRole("menu");
}

export const Closed: Story = {};

export const Hover: Story = {
  tags: ["pointer-hover"],
  play: hover,
};

export const Focus: Story = {
  play: focus,
};

export const Open: Story = {
  play: open,
};

// A single selection in a section, a disabled item, and a submenu chevron on the last item.
export const Sections: Story = {
  render: (args) => (
    <MenuTrigger>
      <IconButton variant="tertiary" label="More actions">
        <Ellipsis />
      </IconButton>
      <Menu {...args} selectionMode="single" defaultSelectedKeys={["date"]}>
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
        <SubmenuTrigger>
          <MenuItem id="move">Move to</MenuItem>
          <Menu aria-label="Move to">
            <MenuItem id="inbox">Inbox</MenuItem>
            <MenuItem id="archive">Archive</MenuItem>
          </Menu>
        </SubmenuTrigger>
        <MenuItem id="archive-item" isDisabled>
          Archive
        </MenuItem>
      </Menu>
    </MenuTrigger>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "More actions" }),
    );
    await within(canvasElement.ownerDocument.body).findByRole("menu");
  },
};

// The reference preview: the trigger with its chevron and the open menu, with icons, a selection, a submenu, a
// disabled item and a destructive action labelled plainly (no red item).
export const Reference: Story = {
  parameters: { grid: true },
  render: (args) => (
    <MenuTrigger>
      <Button variant="secondary" endIcon={<ChevronDown />}>
        Actions
      </Button>
      <Menu {...args} selectionMode="single" defaultSelectedKeys={["date"]}>
        <MenuItem id="edit" icon={<Pencil />} shortcut="⌘E">
          Edit
        </MenuItem>
        <MenuItem id="duplicate" icon={<File />} shortcut="⌘D">
          Duplicate
        </MenuItem>
        <MenuItem id="download" icon={<Download />}>
          Download
        </MenuItem>
        <MenuSection id="sort" title="Sort by">
          <MenuItem id="date">Date</MenuItem>
          <MenuItem id="name">Name</MenuItem>
        </MenuSection>
        <SubmenuTrigger>
          <MenuItem id="move" icon={<Folder />}>
            Move to
          </MenuItem>
          <Menu aria-label="Move to">
            <MenuItem id="inbox">Inbox</MenuItem>
            <MenuItem id="archive">Archive</MenuItem>
          </Menu>
        </SubmenuTrigger>
        <MenuItem id="archive-item" isDisabled>
          Archive
        </MenuItem>
        <MenuItem id="delete">Delete project</MenuItem>
      </Menu>
    </MenuTrigger>
  ),
  play: open,
};
