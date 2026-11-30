import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { Tab, TabList, TabPanel, Tabs } from "./Tabs.tsx";

const meta = {
  title: "Navigation/Tabs",
  component: Tabs,
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

// The preview's tabs: Overview is selected, Archive is disabled, and the panel holds the text of the
// selected tab.
function Profile(props: { keyboardActivation?: "automatic" | "manual" }) {
  return (
    <Tabs
      defaultSelectedKey="overview"
      keyboardActivation={props.keyboardActivation}
    >
      <TabList aria-label="Profile sections">
        <Tab id="overview">Overview</Tab>
        <Tab id="work">Work</Tab>
        <Tab id="skills">Skills</Tab>
        <Tab id="contact">Contact</Tab>
        <Tab id="archive" isDisabled>
          Archive
        </Tab>
      </TabList>
      <TabPanel id="overview">
        Full stack developer and product designer. Ships design systems and
        internal tools used by thousands of employees.
      </TabPanel>
      <TabPanel id="work">
        Selected work lives in the portfolio section.
      </TabPanel>
      <TabPanel id="skills">
        A list of tools and languages used on recent projects.
      </TabPanel>
      <TabPanel id="contact">Email and a short contact form.</TabPanel>
    </Tabs>
  );
}

// Hover and focus are produced by real interaction (design.md D11). The hover play marks the Work tab
// with data-pointer-target so the visual suite places a real pointer over it.
function hoverWork({ canvasElement }: { canvasElement: HTMLElement }) {
  const work = within(canvasElement).getByRole("tab", { name: "Work" });
  work.setAttribute("data-pointer-target", "");
  return userEvent.hover(work);
}

// Keyboard focus moves to the Skills tab with the arrow keys. Manual activation keeps Overview selected,
// as in the preview, where Skills has the focus ring and Overview is the selected tab.
async function focusSkills() {
  await userEvent.tab();
  await userEvent.keyboard("{ArrowRight}{ArrowRight}");
}

export const Default: Story = {
  render: () => <Profile />,
};

export const Hover: Story = {
  render: () => <Profile />,
  tags: ["pointer-hover"],
  play: hoverWork,
};

export const Focus: Story = {
  render: () => <Profile keyboardActivation="manual" />,
  play: focusSkills,
};

// The reference preview is 640px wide, with the Archive tab disabled and the panel below the rule.
export const Reference: Story = {
  parameters: { grid: true },
  render: () => (
    <div className="psmc-ui-story-width-md">
      <Profile />
    </div>
  ),
};
