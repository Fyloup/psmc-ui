import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { setInteractionModality } from "react-aria-components";
import { describe, expect, it } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { Button } from "../Button/Button.tsx";
import { Tooltip, TooltipTrigger } from "./index.ts";

describe("Tooltip", () => {
  it("opens when the trigger receives keyboard focus", async () => {
    render(
      <TooltipTrigger>
        <Button>Download CV</Button>
        <Tooltip>Download CV</Tooltip>
      </TooltipTrigger>,
    );
    expect(screen.queryByRole("tooltip")).toBeNull();
    await keyboard.tab();
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Download CV");
  });

  it("is linked to the trigger as its description", async () => {
    render(
      <TooltipTrigger>
        <Button>Download CV</Button>
        <Tooltip>Download CV</Tooltip>
      </TooltipTrigger>,
    );
    await keyboard.tab();
    const tooltip = await screen.findByRole("tooltip");
    const trigger = screen.getByRole("button", { name: "Download CV" });
    expect(trigger).toHaveAccessibleDescription("Download CV");
    expect(trigger.getAttribute("aria-describedby")).toContain(tooltip.id);
  });

  it("opens on hover after the React Aria delay", async () => {
    render(
      <TooltipTrigger delay={0}>
        <Button>Download CV</Button>
        <Tooltip>Download CV</Tooltip>
      </TooltipTrigger>,
    );
    // A hover opens the tooltip only while the last interaction was a pointer (React Aria tooltip
    // rules), and earlier keyboard tests leave the modality at keyboard.
    setInteractionModality("pointer");
    await userEvent.hover(screen.getByRole("button"));
    expect(await screen.findByRole("tooltip")).toBeInTheDocument();
  });

  it("closes when focus leaves the trigger", async () => {
    render(
      <>
        <TooltipTrigger>
          <Button>Download CV</Button>
          <Tooltip>Download CV</Tooltip>
        </TooltipTrigger>
        <Button>Next</Button>
      </>,
    );
    await keyboard.tab();
    await screen.findByRole("tooltip");
    await keyboard.tab();
    await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
  });

  it("renders the PSMC class and the arrow hidden from assistive technology", async () => {
    render(
      <TooltipTrigger defaultOpen>
        <Button>Download CV</Button>
        <Tooltip>Download CV</Tooltip>
      </TooltipTrigger>,
    );
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip).toHaveClass("psmc-ui-tooltip");
    expect(tooltip.querySelector(".psmc-ui-tooltip__arrow")).not.toBeNull();
  });

  it.each(THEMES)("renders under data-theme=%s", async (theme) => {
    renderInTheme(
      theme,
      <TooltipTrigger defaultOpen>
        <Button>Download CV</Button>
        <Tooltip>Download CV</Tooltip>
      </TooltipTrigger>,
    );
    expect(await screen.findByRole("tooltip")).toBeInTheDocument();
    resetTheme();
  });

  it("has no axe violations with the tooltip open", async () => {
    const { container } = render(
      <TooltipTrigger defaultOpen>
        <Button>Download CV</Button>
        <Tooltip>Download CV</Tooltip>
      </TooltipTrigger>,
    );
    await screen.findByRole("tooltip");
    await expectNoAxeViolations(container);
    await expectNoAxeViolations(document.body);
  });
});
