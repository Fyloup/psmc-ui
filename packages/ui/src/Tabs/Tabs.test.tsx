import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { Tab, TabList, TabPanel, Tabs } from "./index.ts";

function Profile() {
  return (
    <Tabs defaultSelectedKey="overview">
      <TabList aria-label="Profile sections">
        <Tab id="overview">Overview</Tab>
        <Tab id="work">Work</Tab>
        <Tab id="skills">Skills</Tab>
        <Tab id="archive" isDisabled>
          Archive
        </Tab>
      </TabList>
      <TabPanel id="overview">
        Full stack developer and product designer.
      </TabPanel>
      <TabPanel id="work">Selected work.</TabPanel>
      <TabPanel id="skills">Tools and languages.</TabPanel>
    </Tabs>
  );
}

describe("Tabs", () => {
  it("selects the first tab by default and shows its panel, linked to the tab", () => {
    render(<Profile />);
    const overview = screen.getByRole("tab", { name: "Overview" });
    expect(overview).toHaveAttribute("aria-selected", "true");
    expect(overview).toHaveClass("psmc-ui-tab");
    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveClass("psmc-ui-tab-panel");
    expect(panel).toHaveTextContent("Full stack developer");
    expect(panel).toHaveAttribute("aria-labelledby", overview.id);
  });

  it("moves focus and selection with the right arrow key to the next enabled tab, which shows the focus ring", async () => {
    render(<Profile />);
    await keyboard.tab();
    const overview = screen.getByRole("tab", { name: "Overview" });
    expect(overview).toHaveFocus();
    await keyboard.press("{ArrowRight}");
    const work = screen.getByRole("tab", { name: "Work" });
    await waitFor(() => expect(work).toHaveFocus());
    expect(work).toHaveAttribute("aria-selected", "true");
    expect(work).toHaveAttribute("data-focus-visible", "true");
    await keyboard.press("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Skills" })).toHaveFocus();
  });

  it("skips the disabled tab with the arrow keys", async () => {
    render(
      <Tabs defaultSelectedKey="skills">
        <TabList aria-label="Profile sections">
          <Tab id="skills">Skills</Tab>
          <Tab id="archive" isDisabled>
            Archive
          </Tab>
          <Tab id="contact">Contact</Tab>
        </TabList>
        <TabPanel id="skills">Tools.</TabPanel>
        <TabPanel id="archive">Archive.</TabPanel>
        <TabPanel id="contact">Contact.</TabPanel>
      </Tabs>,
    );
    await keyboard.tab();
    await keyboard.press("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Contact" })).toHaveFocus();
  });

  it("marks a disabled tab as disabled and does not select it", async () => {
    render(<Profile />);
    const archive = screen.getByRole("tab", { name: "Archive" });
    expect(archive).toHaveAttribute("aria-disabled", "true");
    expect(archive).toHaveAttribute("data-disabled", "true");
    await userEvent.click(archive);
    expect(archive).toHaveAttribute("aria-selected", "false");
    expect(screen.getByRole("tab", { name: "Overview" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("selects a tab with a click and shows its panel", async () => {
    render(<Profile />);
    await userEvent.click(screen.getByRole("tab", { name: "Skills" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent(
      "Tools and languages.",
    );
  });

  it("forwards the ref and keeps the PSMC classes with a consumer className", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Tabs ref={ref} className="hero-tabs">
        <TabList aria-label="Sections">
          <Tab id="one">One</Tab>
        </TabList>
        <TabPanel id="one">One.</TabPanel>
      </Tabs>,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass("psmc-ui-tabs", "hero-tabs");
    expect(document.querySelector(".psmc-ui-tab-list")).not.toBeNull();
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(theme, <Profile />);
    expect(screen.getByRole("tablist")).toBeInTheDocument();
    resetTheme();
  });

  it("has no axe violations", async () => {
    const { container } = render(<Profile />);
    await expectNoAxeViolations(container);
  });

  it("has no axe violations with a keyboard focus on a tab", async () => {
    const { container } = render(<Profile />);
    await keyboard.tab();
    await keyboard.press("{ArrowRight}");
    await expectNoAxeViolations(container);
  });
});
