import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import { buildTokens, PREFIX, parseTokens } from "../scripts/build.ts";
import {
  cleanupTempDirs,
  REFERENCE_CSS,
  REFERENCE_TOKENS,
  tempDir,
  tokensFixture,
} from "./fixtures.ts";

afterAll(cleanupTempDirs);

function buildInto(input: string): string {
  const out = tempDir();
  buildTokens(input, out);
  return out;
}

function read(dir: string, file: string): string {
  return readFileSync(join(dir, file), "utf8");
}

// Parses "selector { --name: value; }" blocks into { selectors, declarations }.
function blocks(
  css: string,
): { selectors: string; decls: Map<string, string> }[] {
  const out: { selectors: string; decls: Map<string, string> }[] = [];
  const re = /([^{}]+)\{([^}]*)\}/g;
  for (const match of css.matchAll(re)) {
    const decls = new Map<string, string>();
    for (const decl of match[2]!.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
      decls.set(decl[1]!, decl[2]!.trim().replace(/\s+/g, " "));
    }
    if (decls.size) out.push({ selectors: match[1]!.trim(), decls });
  }
  return out;
}

function scopeOf(css: string, dark: boolean): Map<string, string> {
  const scope = new Map<string, string>();
  for (const block of blocks(css)) {
    const isDark = block.selectors.includes('[data-theme="dark"]');
    if (isDark !== dark) continue;
    for (const [k, v] of block.decls) scope.set(k, v);
  }
  return scope;
}

describe("tokens.css generation (2.1)", () => {
  const dir = buildInto(REFERENCE_TOKENS);
  const css = read(dir, "tokens.css");

  it("prefixes every custom property with --psmc-ui-", () => {
    const names = [...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]!);
    expect(names.length).toBeGreaterThan(100);
    for (const name of names)
      expect(name.startsWith(`--${PREFIX}`), name).toBe(true);
  });

  it("emits one entry per non-colour family member", () => {
    expect(css).toContain("--psmc-ui-control-md: 44px;");
    expect(css).toContain("--psmc-ui-focus-ring-width: 2px;");
    expect(css).toContain("--psmc-ui-grid-opacity: 0.6;");
    expect(css).toContain("--psmc-ui-space-10: 40px;");
    expect(css).toContain("--psmc-ui-radius-pill: 999px;");
    expect(css).toContain("--psmc-ui-underline-offset-lg: 4px;");
    expect(css).toContain("--psmc-ui-font-mono:");
  });

  it("emits later-phase tokens that no Phase 1 component uses yet", () => {
    expect(css).toContain("--psmc-ui-slider-track: 4px;");
    expect(css).toContain("--psmc-ui-calendar-width: 312px;");
  });

  it("uses light on :root and dark only on [data-theme=dark], with color-scheme per theme", () => {
    expect(css).toMatch(
      /:root,\s*\[data-theme="light"\]\s*\{[^}]*--psmc-ui-surface: #E5E7E4;[^}]*color-scheme: light;/,
    );
    expect(css).toMatch(
      /\[data-theme="dark"\]\s*\{[^}]*--psmc-ui-surface: #18191A;[^}]*color-scheme: dark;/,
    );
  });

  it("never uses prefers-color-scheme", () => {
    expect(css).not.toContain("prefers-color-scheme");
    expect(read(dir, "typography.css")).not.toContain("prefers-color-scheme");
    expect(read(dir, "grid.css")).not.toContain("prefers-color-scheme");
  });

  it("matches the reference tokens.css after stripping the prefix", () => {
    const reference = readFileSync(REFERENCE_CSS, "utf8").replace(
      /--(?!psmc-ui-)/g,
      "--psmc-ui-",
    );
    const refLight = scopeOf(reference, false);
    const refDark = scopeOf(reference, true);
    const ourLight = scopeOf(css, false);
    const ourDark = scopeOf(css, true);
    const problems: string[] = [];
    for (const [name, value] of refLight) {
      if (ourLight.get(name) !== value)
        problems.push(
          `light ${name}: reference ${value}, generated ${ourLight.get(name)}`,
        );
    }
    for (const [name, value] of refDark) {
      if (ourDark.get(name) !== value)
        problems.push(
          `dark ${name}: reference ${value}, generated ${ourDark.get(name)}`,
        );
    }
    expect(problems).toEqual([]);
    expect(refLight.size).toBeGreaterThan(100);
  });

  it("fails on an unknown value shape and names the token", () => {
    const input = tokensFixture((json) => {
      json.color.tokens[0].value = 42;
    });
    expect(() => parseTokens(JSON.parse(readFileSync(input, "utf8")))).toThrow(
      /color\.surface/,
    );
  });

  it("fails on a duplicate token name across families", () => {
    const input = tokensFixture((json) => {
      json.spacing.tokens.push({ name: "control-md", value: "1px" });
    });
    expect(() => parseTokens(JSON.parse(readFileSync(input, "utf8")))).toThrow(
      /duplicate token name "control-md"/,
    );
  });

  it("emits a family added to tokens.json without any generator change", () => {
    const input = tokensFixture((json) => {
      json.motionfree = {
        tokens: [{ name: "motion-free-entry", value: "7px", usage: "fixture" }],
      };
    });
    const out = buildInto(input);
    expect(read(out, "tokens.css")).toContain(
      "--psmc-ui-motion-free-entry: 7px;",
    );
  });
});

describe("typography and fonts (2.2)", () => {
  const dir = buildInto(REFERENCE_TOKENS);
  const typography = read(dir, "typography.css");
  const tokens = read(dir, "tokens.css");
  const fonts = read(dir, "fonts.css");

  it("emits one class per text style, including overline, button-sm and button-lg", () => {
    const classes = [...typography.matchAll(/\.psmc-ui-text-([\w-]+) \{/g)].map(
      (m) => m[1],
    );
    expect(classes).toHaveLength(18);
    for (const name of [
      "overline",
      "button-sm",
      "button-lg",
      "badge",
      "calendar-day",
    ])
      expect(classes).toContain(name);
  });

  it("gives heading the sans family, 28px size, 36px line height and weight 400", () => {
    const rule = /\.psmc-ui-text-heading \{([^}]*)\}/.exec(typography)![1]!;
    expect(rule).toContain("font-family: var(--psmc-ui-text-heading-family);");
    expect(rule).toContain("font-size: var(--psmc-ui-text-heading-size);");
    expect(rule).toContain(
      "line-height: var(--psmc-ui-text-heading-line-height);",
    );
    expect(rule).toContain("font-weight: var(--psmc-ui-text-heading-weight);");
    expect(tokens).toContain(
      "--psmc-ui-text-heading-family: var(--psmc-ui-font-sans);",
    );
    expect(tokens).toContain("--psmc-ui-text-heading-size: 28px;");
    expect(tokens).toContain("--psmc-ui-text-heading-line-height: 36px;");
    expect(tokens).toContain("--psmc-ui-text-heading-weight: 400;");
  });

  it("gives label 13px, weight 500, 0.08em tracking and uppercase", () => {
    const rule = /\.psmc-ui-text-label \{([^}]*)\}/.exec(typography)![1]!;
    expect(rule).toContain(
      "text-transform: var(--psmc-ui-text-label-transform);",
    );
    expect(rule).toContain(
      "letter-spacing: var(--psmc-ui-text-label-letter-spacing);",
    );
    expect(tokens).toContain("--psmc-ui-text-label-size: 13px;");
    expect(tokens).toContain("--psmc-ui-text-label-weight: 500;");
    expect(tokens).toContain("--psmc-ui-text-label-letter-spacing: 0.08em;");
    expect(tokens).toContain("--psmc-ui-text-label-transform: uppercase;");
  });

  it("gives overline the uppercase transform and no invented rules", () => {
    const rule = /\.psmc-ui-text-overline \{([^}]*)\}/.exec(typography)![1]!;
    expect(rule).toContain(
      "text-transform: var(--psmc-ui-text-overline-transform);",
    );
    expect(tokens).toContain("--psmc-ui-text-overline-size: 12px;");
  });

  it("requests weights 400 and 500 for both families in fonts.css", () => {
    expect(fonts).toContain("family=Atkinson+Hyperlegible+Next:wght@400;500");
    expect(fonts).toContain("family=Atkinson+Hyperlegible+Mono:wght@400;500");
    expect(fonts).toContain("display=swap");
  });
});

describe("grid background (2.3)", () => {
  const dir = buildInto(REFERENCE_TOKENS);
  const grid = read(dir, "grid.css");

  it("paints the surface ground and a grid-mark layer at grid-opacity", () => {
    expect(grid).toMatch(
      /\.psmc-ui-grid-bg \{[^}]*background-color: var\(--psmc-ui-surface\);/,
    );
    const before = /\.psmc-ui-grid-bg::before \{([^}]*)\}/.exec(grid)![1]!;
    expect(before).toContain("background-color: var(--psmc-ui-grid-mark);");
    expect(before).toContain("opacity: var(--psmc-ui-grid-opacity);");
  });

  it("repeats a tile of grid-pitch centred, with a cross of grid-cross size and 0.8 strokes", () => {
    const before = /\.psmc-ui-grid-bg::before \{([^}]*)\}/.exec(grid)![1]!;
    expect(before).toContain(
      "center / var(--psmc-ui-grid-pitch) var(--psmc-ui-grid-pitch) repeat",
    );
    const svg = decodeURIComponent(
      /url\("data:image\/svg\+xml,([^"]+)"\)/.exec(before)![1]!,
    );
    expect(svg).toContain('width="208"');
    expect(svg).toContain('stroke-width="0.8"');
    expect(svg).toContain("M94 104H114M104 94V114");
  });

  it("uses a mask so the colour stays a token", () => {
    const before = /\.psmc-ui-grid-bg::before \{([^}]*)\}/.exec(grid)![1]!;
    expect(before).toMatch(/(^|\n)\s*mask: url/);
    expect(before).not.toMatch(/#[0-9a-f]{3,6}\b/i);
  });
});

describe("source of truth (2.5)", () => {
  it("changes --psmc-ui-brand when the light brand value changes in a fixture copy", () => {
    const input = tokensFixture((json) => {
      const brand = json.color.tokens.find((t: any) => t.name === "brand");
      brand.value.light = "#123456";
    });
    const out = buildInto(input);
    expect(read(out, "tokens.css")).toContain("--psmc-ui-brand: #123456;");
  });

  it("parses the reference file without error", () => {
    expect(() =>
      parseTokens(JSON.parse(readFileSync(REFERENCE_TOKENS, "utf8"))),
    ).not.toThrow();
  });
});
