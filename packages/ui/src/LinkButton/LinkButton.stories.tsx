import { ArrowRight, Download } from "@<owner>/psmc-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { LinkButton } from "./LinkButton.tsx";

const meta = {
  title: "Actions/LinkButton",
  component: LinkButton,
  args: { href: "#", children: "Discover" },
} satisfies Meta<typeof LinkButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary", endIcon: <ArrowRight aria-hidden="true" /> },
};
export const Secondary: Story = {
  args: { variant: "secondary", endIcon: <ArrowRight aria-hidden="true" /> },
};
export const Tertiary: Story = {
  args: {
    variant: "tertiary",
    children: "Read more",
    endIcon: <ArrowRight aria-hidden="true" />,
  },
};
export const Disabled: Story = { args: { isDisabled: true } };

export const PrimaryHover: Story = {
  tags: ["pointer-hover"],
  args: { variant: "primary", startIcon: <Download aria-hidden="true" /> },
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByRole("link"));
  },
};
export const PrimaryFocus: Story = {
  args: { variant: "primary" },
  play: async () => {
    await userEvent.tab();
  },
};
export const SizeSm: Story = { args: { variant: "primary", size: "sm" } };
export const SizeLg: Story = { args: { variant: "primary", size: "lg" } };

export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-row">
      <LinkButton
        href="#"
        variant="primary"
        startIcon={<Download aria-hidden="true" />}
      >
        Download CV
      </LinkButton>
      <LinkButton
        href="#"
        variant="secondary"
        endIcon={<ArrowRight aria-hidden="true" />}
      >
        All projects
      </LinkButton>
      <LinkButton
        href="#"
        variant="tertiary"
        endIcon={<ArrowRight aria-hidden="true" />}
      >
        See all
      </LinkButton>
      <LinkButton href="#" isDisabled>
        Disabled
      </LinkButton>
    </div>
  ),
};
