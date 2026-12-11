import { describe, expect, expectTypeOf, it } from "vitest";
import type {
  ColorToken,
  TextStyle,
  TokenName,
  ValueToken,
} from "../dist/index.js";
import { cssVar, PREFIX, tokens } from "../dist/index.js";

describe("typed token names (2.4)", () => {
  it("cssVar returns the prefixed custom property name", () => {
    expect(cssVar("brand-strong")).toBe("--psmc-ui-brand-strong");
    expect(cssVar("control-md")).toBe("--psmc-ui-control-md");
    expect(PREFIX).toBe("psmc-ui-");
  });

  it("exposes the token families as arrays", () => {
    expect(tokens.color).toContain("surface");
    expect(tokens.size).toContain("control-md");
    expect(tokens.stroke).toContain("focus-ring-width");
    expect(tokens.opacity).toContain("grid-opacity");
    expect(tokens.type).toContain("overline");
    expect(tokens.type).toHaveLength(18);
    expect(tokens.layout).toContain("calendar-width");
  });

  it("types colour names as a union that rejects unknown names", () => {
    expectTypeOf<"brand">().toMatchTypeOf<ColorToken>();
    expectTypeOf<"control-md">().toMatchTypeOf<ValueToken>();
    expectTypeOf<"overline">().toMatchTypeOf<TextStyle>();
    expectTypeOf<"brand-strong">().toMatchTypeOf<TokenName>();
    // @ts-expect-error "brand-loud" is not a token
    cssVar("brand-loud");
    // @ts-expect-error a colour name is not a text style
    const style: TextStyle = "brand";
    expect(style).toBeDefined();
  });

  it("types each value family as an array of its own names", () => {
    expectTypeOf<(typeof tokens.radius)[number]>().toEqualTypeOf<
      "radius-xs" | "radius-sm" | "radius-md" | "radius-lg" | "radius-pill"
    >();
    expectTypeOf(tokens.spacing).toMatchTypeOf<readonly ValueToken[]>();
    const first: ValueToken | undefined = tokens.size[0];
    expect(first).toBe("control-sm");
  });
});
