import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseTokens } from "../scripts/build.ts";
import {
  type ContrastPair,
  evaluatePairs,
  parseColor,
  ratioOf,
  type Theme,
} from "../src/contrast.ts";
import { REFERENCE_TOKENS, tokensFixture } from "./fixtures.ts";

// Component and shared contrast declarations (packages/ui/src/**/contrast.ts), loaded eagerly.
const declared = import.meta.glob<{ contrastPairs: ContrastPair[] }>(
  "../../ui/src/**/contrast.ts",
  { eager: true },
);

function colorsFor(file: string) {
  const parsed = parseTokens(JSON.parse(readFileSync(file, "utf8")));
  const table = new Map(parsed.colors.map((c) => [c.name, c] as const));
  return (name: string, theme: Theme): string => {
    const entry = table.get(name);
    if (!entry) throw new Error(`contrast: unknown colour token "${name}"`);
    return theme === "light" ? entry.light : entry.dark;
  };
}

describe("contrast maths (2.6)", () => {
  it("measures ink on surface at about 10:1 in light", () => {
    const colorOf = colorsFor(REFERENCE_TOKENS);
    const ratio = ratioOf(colorOf("ink", "light"), colorOf("surface", "light"));
    expect(ratio).toBeGreaterThan(8.5);
    expect(ratio).toBeLessThan(11);
  });

  it("measures brand on surface at about 4.1:1, failing as text and passing as large text", () => {
    const colorOf = colorsFor(REFERENCE_TOKENS);
    const ratio = ratioOf(
      colorOf("brand", "light"),
      colorOf("surface", "light"),
    );
    expect(ratio).toBeGreaterThan(4.0);
    expect(ratio).toBeLessThan(4.2);
    const asText = evaluatePairs(
      [{ fg: "brand", bg: "surface", kind: "text" }],
      "light",
      colorOf,
    );
    const asLarge = evaluatePairs(
      [{ fg: "brand", bg: "surface", kind: "large-text" }],
      "light",
      colorOf,
    );
    expect(asText).toHaveLength(1);
    expect(asLarge).toHaveLength(0);
  });

  it("flattens translucent colours over the background before measuring", () => {
    expect(parseColor("rgba(0, 0, 0, 0.5)").a).toBe(0.5);
    const translucentInk = ratioOf("rgba(0, 0, 0, 0.5)", "#FFFFFF");
    expect(translucentInk).toBeGreaterThan(3);
    expect(translucentInk).toBeLessThan(4.5);
  });

  it("names the pair, the theme and the measured ratio on failure", () => {
    const grey = findGreyBelow(3.9);
    const input = tokensFixture((json) => {
      const token = json.color.tokens.find((t: any) => t.name === "ink-subtle");
      token.value.light = grey;
    });
    const colorOf = colorsFor(input);
    const failures = evaluatePairs(
      [{ fg: "ink-subtle", bg: "surface", kind: "text", component: "Fixture" }],
      "light",
      colorOf,
    );
    expect(failures).toHaveLength(1);
    expect(failures[0]!.message).toContain("Fixture: ink-subtle on surface");
    expect(failures[0]!.message).toContain("in light");
    expect(failures[0]!.message).toMatch(/3\.\d\d:1/);
  });
});

describe("contrast of the declared component pairs (2.6)", () => {
  it("declares no failing pair in light or dark", () => {
    const colorOf = colorsFor(REFERENCE_TOKENS);
    const pairs = Object.entries(declared).flatMap(([file, mod]) =>
      (mod.contrastPairs ?? []).map((pair) => ({
        ...pair,
        component: pair.component ?? file,
      })),
    );
    const failures = (["light", "dark"] as const).flatMap((theme) =>
      evaluatePairs(pairs, theme, colorOf),
    );
    expect(failures.map((f) => f.message)).toEqual([]);
  });
});

// Finds the lightest grey whose contrast with the light surface is below the limit.
function findGreyBelow(limit: number): string {
  const surface = colorsFor(REFERENCE_TOKENS)("surface", "light");
  for (let v = 0; v <= 255; v++) {
    const hex = `#${v.toString(16).padStart(2, "0").repeat(3)}`.toUpperCase();
    const ratio = ratioOf(hex, surface);
    if (ratio < limit && ratio > limit - 0.2) return hex;
  }
  throw new Error("no fixture grey found");
}
