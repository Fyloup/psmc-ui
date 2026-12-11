import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { Tag, TagGroup } from "./TagGroup.tsx";

const meta = {
  title: "Choice/TagGroup",
  component: TagGroup,
  args: {
    label: "Selected skills",

    onRemove: () => {},
    children: [
      <Tag key="aria" id="aria">
        React Aria
      </Tag>,
      <Tag key="figma" id="figma">
        Figma
      </Tag>,
      <Tag key="a11y" id="a11y">
        Accessibility
      </Tag>,
    ],
  },
} satisfies Meta<typeof TagGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). The hover story points a real pointer at
// a tag, and the focus story tabs onto the first tag.
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const tag = within(canvasElement).getByRole("row", { name: "Figma" });
  tag.setAttribute("data-pointer-target", "");
  return userEvent.hover(tag);
}
function hoverRemove({ canvasElement }: { canvasElement: HTMLElement }) {
  const remove = canvasElement.querySelectorAll<HTMLElement>(
    ".psmc-ui-chip__remove",
  )[2];
  if (remove) {
    remove.setAttribute("data-pointer-target", "");
    return userEvent.hover(remove);
  }
  return undefined;
}
function focus() {
  return userEvent.tab();
}

export const Default: Story = {};

// React Aria tracks hover only on a tag that can be selected (or has an action), so the hovered tag is a filter, as
// in the reference preview. The remove button's hover is the RemoveHover story.
export const Hover: Story = {
  tags: ["pointer-hover"],
  args: {
    label: "Filter by stack",
    selectionMode: "multiple",
    onRemove: undefined,
  },
  play: hover,
};

// The remove button of the third tag is hovered: brand-soft disc with a brand-strong icon.
export const RemoveHover: Story = {
  tags: ["pointer-hover"],
  play: hoverRemove,
};

export const Focus: Story = {
  play: focus,
};

// Tags as filters: the selected ones take brand-soft, and the group allows several selections.
export const Selected: Story = {
  args: {
    label: "Filter by stack",

    selectionMode: "multiple",
    defaultSelectedKeys: ["aria"],
  },
};

export const Disabled: Story = {
  args: {
    label: "Filter by stack",

    children: [
      <Tag key="aria" id="aria">
        React Aria
      </Tag>,
      <Tag key="archived" id="archived" isDisabled>
        Archived
      </Tag>,
    ],
  },
};

export const Empty: Story = {
  args: {
    label: "Selected skills",

    renderEmptyState: () => "No skills selected yet.",
    children: [],
  },
};

// The reference preview: a filter row with a selected and a focused tag, and a removable row.
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-stack">
      <TagGroup
        label="Filter by stack"
        selectionMode="multiple"
        defaultSelectedKeys={["react"]}
      >
        <Tag id="all">All</Tag>
        <Tag id="react">React</Tag>
        <Tag id="python">Python</Tag>
        <Tag id="design">Design</Tag>
        <Tag id="archived" isDisabled>
          Archived
        </Tag>
      </TagGroup>
      <TagGroup label="Selected skills" onRemove={() => {}}>
        <Tag id="aria">React Aria</Tag>
        <Tag id="figma">Figma</Tag>
        <Tag id="a11y">Accessibility</Tag>
      </TagGroup>
    </div>
  ),
};
