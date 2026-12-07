import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { Link } from "../Link/Link.tsx";
import { Breadcrumb, Breadcrumbs } from "./Breadcrumbs.tsx";

const meta = {
  title: "Navigation/Breadcrumbs",
  component: Breadcrumbs,
  args: { "aria-label": "Breadcrumbs" },
  render: (args) => (
    <Breadcrumbs {...args}>
      <Breadcrumb>
        <Link href="#home">Home</Link>
      </Breadcrumb>
      <Breadcrumb>
        <Link href="#work">Work</Link>
      </Breadcrumb>
      <Breadcrumb>
        <Link href="#design">Design systems</Link>
      </Breadcrumb>
      <Breadcrumb>
        <Link href="#psmc">PSMC</Link>
      </Breadcrumb>
    </Breadcrumbs>
  ),
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

// Hover and focus are produced by real interaction (design.md D11). The hover story points a real pointer at the
// middle link, and the focus story tabs onto the first link.
function hover({ canvasElement }: { canvasElement: HTMLElement }) {
  const link = within(canvasElement).getByRole("link", { name: "Work" });
  link.setAttribute("data-pointer-target", "");
  return userEvent.hover(link);
}
function focus() {
  return userEvent.tab();
}

export const Default: Story = {};

export const Hover: Story = {
  tags: ["pointer-hover"],
  play: hover,
};

export const Focus: Story = {
  play: focus,
};

// The reference preview: a trail of three links and the current page.
export const Reference: Story = {
  parameters: { grid: true },
};
