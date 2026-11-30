import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { Card } from "./Card.tsx";

describe("Card", () => {
  it("renders each slot in order with an h3 title by default", () => {
    render(
      <Card
        meta="Role - Organisation"
        title="Card title"
        description="A short description."
        points={["First point", "Second point"]}
        tags={["React", "TypeScript"]}
        media={<span data-testid="media" />}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 3, name: "Card title" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Role - Organisation")).toHaveClass(
      "psmc-ui-card__meta",
    );
    expect(screen.getByText("A short description.")).toHaveClass(
      "psmc-ui-card__description",
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("React")).toHaveClass("psmc-ui-tag");
    expect(screen.getByTestId("media")).toBeInTheDocument();
  });

  it("uses the requested heading level", () => {
    render(<Card as="h2" title="Heading two" />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Heading two" }),
    ).toBeInTheDocument();
  });

  it("renders nothing for omitted slots", () => {
    const { container } = render(<Card title="Work" />);
    expect(container.querySelector(".psmc-ui-card__media")).toBeNull();
    expect(container.querySelector(".psmc-ui-card__meta")).toBeNull();
    expect(container.querySelector(".psmc-ui-card__description")).toBeNull();
    expect(container.querySelector("ul")).toBeNull();
    expect(container.querySelector(".psmc-ui-card__tags")).toBeNull();
    expect(container.querySelector(".psmc-ui-card__action")).toBeNull();
  });

  it("renders dash-bullet points as a list with one item per point", () => {
    render(<Card title="Work" points={["Shipped X", "Cut Y"]} />);
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent("Shipped X");
    expect(items[1]).toHaveTextContent("Cut Y");
  });

  it("renders a link action as a primary LinkButton with an arrow", () => {
    const { container } = render(
      <Card title="Work" action={{ label: "Discover", href: "/work" }} />,
    );
    const link = screen.getByRole("link", { name: "Discover" });
    expect(link).toHaveClass("psmc-ui-button", "psmc-ui-button--primary");
    expect(
      container.querySelector(
        ".psmc-ui-card__action .psmc-ui-button__icon svg",
      ),
    ).not.toBeNull();
  });

  it("renders a link action with no button when only href is given", () => {
    const { container } = render(
      <Card title="Work" action={{ label: "Read", href: "/case" }} />,
    );
    expect(screen.getByRole("link", { name: "Read" })).toHaveAttribute(
      "href",
      "/case",
    );
    expect(
      container.querySelectorAll(".psmc-ui-card__action button"),
    ).toHaveLength(0);
  });

  it("renders a button action that calls onPress", async () => {
    const onPress = vi.fn();
    render(<Card title="Work" action={{ label: "Discover", onPress }} />);
    await keyboard.tab();
    await keyboard.press("{Enter}");
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it.each(THEMES)("renders under data-theme=%s", (theme) => {
    renderInTheme(theme, <Card title="Work" />);
    expect(screen.getByRole("heading")).toBeInTheDocument();
    resetTheme();
  });

  it("has no axe violations", async () => {
    const { container } = render(
      <Card
        meta="Role"
        title="Work"
        description="Text"
        points={["One"]}
        tags={["React"]}
        action={{ label: "Go", href: "#" }}
      />,
    );
    await expectNoAxeViolations(container);
  });
});
