import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  colourRows,
  fontStacks,
  iconRows,
  typeGroups,
  valueFamilies,
} from "./data.ts";

const REPO = join(import.meta.dirname, "..", "..", "..", "..");
const TOKENS = join(REPO, "design", "psmc", "tokens.json");
const README = join(REPO, "packages", "icons", "README.md");

function loadTokens(): Record<string, any> {
  return JSON.parse(readFileSync(TOKENS, "utf8"));
}

// A copy of the reference file with one token added to a family (or a new family), as a fixture.
function withDummy(mutate: (json: Record<string, any>) => void) {
  const json = loadTokens();
  mutate(json);
  return json;
}

describe("Foundations data from tokens.json (9.1)", () => {
  it("reads every colour token with its light and dark values and usage", () => {
    const rows = colourRows(loadTokens());
    expect(rows).toHaveLength(21);
    const surface = rows.find((row) => row.name === "surface");
    expect(surface?.light).toBe("#E5E7E4");
    expect(surface?.dark).toBe("#18191A");
    expect(surface?.usage.length).toBeGreaterThan(0);
  });

  it("builds one table per non-colour, non-type family from the file", () => {
    const families = valueFamilies(loadTokens()).map((f) => f.family);
    expect(families).toEqual([
      "spacing",
      "radius",
      "size",
      "layout",
      "stroke",
      "opacity",
    ]);
    const opacity = valueFamilies(loadTokens()).find(
      (f) => f.family === "opacity",
    );
    expect(opacity?.rows).toEqual([
      expect.objectContaining({ name: "grid-opacity", value: "0.6" }),
    ]);
  });

  it("shows a dummy token added to a fixture family with no story or data change", () => {
    const json = withDummy((tokens) => {
      tokens.spacing.tokens.push({
        name: "space-dummy",
        value: "13px",
        usage: "Fixture token.",
      });
    });
    const spacing = valueFamilies(json).find((f) => f.family === "spacing");
    expect(spacing?.rows.map((row) => row.name)).toContain("space-dummy");
    expect(spacing?.rows.find((row) => row.name === "space-dummy")?.value).toBe(
      "13px",
    );
  });

  it("shows a dummy colour token in the colour rows", () => {
    const json = withDummy((tokens) => {
      tokens.color.tokens.push({
        name: "brand-loud",
        value: { light: "#112233", dark: "#445566" },
        usage: "Fixture colour.",
      });
    });
    const row = colourRows(json).find((r) => r.name === "brand-loud");
    expect(row).toEqual({
      name: "brand-loud",
      light: "#112233",
      dark: "#445566",
      usage: "Fixture colour.",
    });
  });

  it("discovers a brand-new token family without a generator or story change", () => {
    const json = withDummy((tokens) => {
      tokens.motion = {
        tokens: [{ name: "motion-fixture", value: "120ms", usage: "Fixture." }],
      };
    });
    const families = valueFamilies(json).map((f) => f.family);
    expect(families).toContain("motion");
    expect(
      valueFamilies(json)
        .find((f) => f.family === "motion")
        ?.rows.map((r) => r.name),
    ).toEqual(["motion-fixture"]);
  });

  it("reads the type scale in its groups, with the font stacks", () => {
    const json = loadTokens();
    const groups = typeGroups(json);
    expect(groups.map((g) => g.group)).toEqual(["Display", "Text", "Code"]);
    const styles = groups.flatMap((g) => g.rows.map((r) => r.name));
    expect(styles).toHaveLength(18);
    expect(styles).toEqual(
      expect.arrayContaining([
        "overline",
        "button-sm",
        "button-lg",
        "heading",
        "badge",
        "calendar-day",
      ]),
    );
    expect(Object.keys(fontStacks(json))).toEqual(["sans", "mono"]);
  });

  it("reads the reference icon table from the icons README", () => {
    const rows = iconRows(readFileSync(README, "utf8"));
    expect(rows).toHaveLength(30);
    expect(rows[0]).toEqual({ reference: "arrow-right", lucide: "ArrowRight" });
    expect(rows.find((row) => row.reference === "alert")?.lucide).toBe(
      "TriangleExclamationPoint",
    );
  });
});
