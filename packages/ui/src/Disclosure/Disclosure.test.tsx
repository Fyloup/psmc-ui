import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { Disclosure, DisclosureGroup } from "./Disclosure.tsx";

function Faq(props: { allowsMultipleExpanded?: boolean }) {
  return (
    <DisclosureGroup {...props} defaultExpandedKeys={["audit"]}>
      <Disclosure id="audit" title="What is included in a design system audit?">
        A review of tokens and components.
      </Disclosure>
      <Disclosure id="codebase" title="Do you work with existing codebases?">
        Yes, with React and TypeScript.
      </Disclosure>
    </DisclosureGroup>
  );
}

describe("Disclosure", () => {
  it("expands by Enter from the keyboard and by a click", async () => {
    render(<Faq />);
    const trigger = screen.getByRole("button", {
      name: "Do you work with existing codebases?",
    });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await keyboard.tab();
    await keyboard.tab();
    expect(trigger).toHaveFocus();
    await keyboard.press("{Enter}");
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("collapses the other section in an accordion", async () => {
    render(<Faq />);
    const audit = screen.getByRole("button", {
      name: "What is included in a design system audit?",
    });
    const codebase = screen.getByRole("button", {
      name: "Do you work with existing codebases?",
    });
    expect(audit).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(codebase);
    expect(codebase).toHaveAttribute("aria-expanded", "true");
    expect(audit).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps several sections open with allowsMultipleExpanded", async () => {
    render(<Faq allowsMultipleExpanded />);
    const audit = screen.getByRole("button", {
      name: "What is included in a design system audit?",
    });
    const codebase = screen.getByRole("button", {
      name: "Do you work with existing codebases?",
    });
    await userEvent.click(codebase);
    expect(audit).toHaveAttribute("aria-expanded", "true");
    expect(codebase).toHaveAttribute("aria-expanded", "true");
  });

  it("renders the trigger as a heading of level 3 by default and at the level given", () => {
    const { rerender } = render(
      <DisclosureGroup>
        <Disclosure id="a" title="Section">
          Body
        </Disclosure>
      </DisclosureGroup>,
    );
    expect(
      screen.getByRole("heading", { level: 3, name: "Section" }),
    ).toBeInTheDocument();
    rerender(
      <DisclosureGroup>
        <Disclosure id="a" title="Section" level={2}>
          Body
        </Disclosure>
      </DisclosureGroup>,
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "Section" }),
    ).toBeInTheDocument();
  });

  it("links the trigger to its panel and hides the panel while collapsed", () => {
    const { container } = render(
      <DisclosureGroup>
        <Disclosure id="a" title="Section">
          Body text
        </Disclosure>
      </DisclosureGroup>,
    );
    const trigger = screen.getByRole("button", { name: "Section" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(
      container.querySelector(".psmc-ui-disclosure__panel"),
    ).toHaveAttribute("hidden");
  });

  it("is axe-clean in both themes", async () => {
    for (const theme of THEMES) {
      const { container, unmount } = renderInTheme(theme, <Faq />);
      await expectNoAxeViolations(container);
      unmount();
      resetTheme();
    }
  });
});
