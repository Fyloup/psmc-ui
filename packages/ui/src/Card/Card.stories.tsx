import { Download } from "@<owner>/psmc-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "./Card.tsx";

const meta = {
  title: "Content/Card",
  component: Card,
  args: {
    meta: "Role - Organisation",
    title: "Card title",
    description:
      "One or two short, factual sentences that lead with what was delivered.",
    points: [
      "First point, starting with a noun or an action verb",
      "Second point, short and factual",
    ],
    tags: ["React", "TypeScript", "React Aria"],
    action: { label: "Discover", href: "#" },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithMedia: Story = {
  args: {
    media: <Download aria-hidden="true" />,
    action: { label: "Discover", onPress: () => undefined },
  },
};

export const PressAction: Story = {
  args: { action: { label: "Open", onPress: () => undefined } },
};

export const TitleOnly: Story = {
  args: {
    meta: undefined,
    description: undefined,
    points: undefined,
    tags: undefined,
    action: undefined,
  },
};

// The content of the reference preview (design/psmc/components/Card/preview.html), with the same slots.
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-width">
      <Card
        meta="Role - Organisation"
        title="Card title"
        description="One or two short, factual sentences that lead with what was delivered and include a number where possible."
        points={[
          "First point, starting with a noun or an action verb",
          "Second point, short and factual",
          "Third point, with a figure if there is one",
        ]}
        tags={["Tag one", "Tag two", "Tag three"]}
        media={<span />}
        action={{ label: "Discover", href: "#" }}
      />
    </div>
  ),
};
