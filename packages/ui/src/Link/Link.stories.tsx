import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { Link } from "./Link.tsx";

// A link sits in running text, so the single-link stories render inside a body paragraph.
const meta = {
  title: "Actions/Link",
  component: Link,
  args: { href: "#", children: "Read the case study" },
  render: (args) => (
    <p className="psmc-ui-text-body">
      <Link {...args} />
    </p>
  ),
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Hover: Story = {
  tags: ["pointer-hover"],
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByRole("link"));
  },
};
export const Focus: Story = {
  play: async () => {
    await userEvent.tab();
  },
};
export const External: Story = {
  args: {
    href: "https://example.com",
    target: "_blank",
    children: "Visit site",
  },
};
export const Disabled: Story = { args: { isDisabled: true } };

// Layout of the reference paragraph. Hover and focus are the dedicated stories above, because a static
// story cannot show an interaction state without faking it (design.md D11).
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-measure">
      <div className="psmc-ui-text-body">
        Deployed to 18,000 employees. Read the <Link href="#">case study</Link>,
        the <Link href="#">release notes</Link> or the{" "}
        <Link href="https://github.com" target="_blank">
          source on GitHub
        </Link>
        . Keyboard focus: <Link href="#">documentation</Link>. Disabled:{" "}
        <Link href="#" isDisabled>
          archived page
        </Link>
        .
      </div>
    </div>
  ),
};
