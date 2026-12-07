// Generates the PSMC token outputs from design/psmc/tokens.json.
//
//   bun packages/tokens/scripts/build.ts [--input <tokens.json>] [--out <dir>]
//
// Every custom property is named --psmc-ui-<token name>. Colour tokens are emitted per
// theme, every other { tokens: [...] } family is discovered from the file, and the type
// scale becomes .psmc-ui-text-<style> classes plus --psmc-ui-text-<style>-* variables.
// Unknown value shapes and duplicate names fail the build with the offending name.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const PREFIX = "psmc-ui-";
const HERE = dirname(fileURLToPath(import.meta.url));
const DEFAULT_INPUT = resolve(HERE, "../../../design/psmc/tokens.json");
const DEFAULT_OUT = resolve(HERE, "../dist");

// SVG stroke width of the grid cross, in the tile's pixel units. An SVG literal (design.md D1).
const GRID_STROKE = 0.8;

export interface ColorEntry {
  name: string;
  light: string;
  dark: string;
}

export interface ValueEntry {
  family: string;
  name: string;
  value: string;
}

export interface TypeStyle {
  name: string;
  family: string;
  fontSize: string;
  lineHeight: string;
  fontWeight: number;
  letterSpacing?: string;
  textTransform?: string;
}

export interface ParsedTokens {
  colors: ColorEntry[];
  values: ValueEntry[];
  fontFamilies: Record<string, string>;
  typeStyles: TypeStyle[];
}

type Json = unknown;

function fail(message: string): never {
  throw new Error(`tokens.json: ${message}`);
}

function isRecord(value: Json): value is Record<string, Json> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requireString(value: Json, where: string): string {
  if (typeof value !== "string")
    fail(`${where} must be a string, got ${JSON.stringify(value)}`);
  return value;
}

export function parseTokens(json: Json): ParsedTokens {
  if (!isRecord(json)) fail("root must be an object");
  const seen = new Map<string, string>();
  function claim(name: string, where: string) {
    if (seen.has(name))
      fail(`duplicate token name "${name}" (${seen.get(name)} and ${where})`);
    seen.set(name, where);
  }

  const colors: ColorEntry[] = [];
  const color = json.color;
  if (!isRecord(color) || !Array.isArray(color.tokens))
    fail("color.tokens must be an array");
  for (const token of color.tokens) {
    if (!isRecord(token) || typeof token.name !== "string")
      fail("color token without a name");
    const where = `color.${token.name}`;
    claim(token.name, where);
    const value = token.value;
    if (typeof value === "string") {
      colors.push({ name: token.name, light: value, dark: value });
    } else if (
      isRecord(value) &&
      typeof value.light === "string" &&
      typeof value.dark === "string"
    ) {
      colors.push({ name: token.name, light: value.light, dark: value.dark });
    } else {
      fail(
        `${where} must be a string or { light, dark } strings, got ${JSON.stringify(value)}`,
      );
    }
  }

  const values: ValueEntry[] = [];
  for (const [family, section] of Object.entries(json)) {
    if (family === "color" || family === "type") continue;
    if (!isRecord(section) || !Array.isArray(section.tokens)) continue;
    for (const token of section.tokens) {
      if (!isRecord(token) || typeof token.name !== "string")
        fail(`${family} token without a name`);
      const where = `${family}.${token.name}`;
      claim(token.name, where);
      values.push({
        family,
        name: token.name,
        value: requireString(token.value, where),
      });
    }
  }

  const type = json.type;
  if (
    !isRecord(type) ||
    !isRecord(type.families) ||
    !Array.isArray(type.groups)
  ) {
    fail("type.families and type.groups are required");
  }
  const fontFamilies: Record<string, string> = {};
  for (const [key, stack] of Object.entries(type.families)) {
    fontFamilies[key] = requireString(stack, `type.families.${key}`);
  }
  const typeStyles: TypeStyle[] = [];
  for (const group of type.groups) {
    if (
      !isRecord(group) ||
      typeof group.family !== "string" ||
      !Array.isArray(group.styles)
    ) {
      fail("type group needs a family and styles");
    }
    if (!(group.family in fontFamilies))
      fail(
        `type group ${String(group.name)} uses unknown family "${group.family}"`,
      );
    for (const style of group.styles) {
      if (!isRecord(style) || typeof style.name !== "string")
        fail("type style without a name");
      const where = `type.${style.name}`;
      claim(`text-${style.name}`, where);
      const weight = style.fontWeight;
      if (typeof weight !== "number")
        fail(`${where}.fontWeight must be a number`);
      const entry: TypeStyle = {
        name: style.name,
        family: group.family,
        fontSize: requireString(style.fontSize, `${where}.fontSize`),
        lineHeight: requireString(style.lineHeight, `${where}.lineHeight`),
        fontWeight: weight,
      };
      if (style.letterSpacing !== undefined)
        entry.letterSpacing = requireString(
          style.letterSpacing,
          `${where}.letterSpacing`,
        );
      if (style.textTransform !== undefined)
        entry.textTransform = requireString(
          style.textTransform,
          `${where}.textTransform`,
        );
      typeStyles.push(entry);
    }
  }

  return { colors, values, fontFamilies, typeStyles };
}

function declarations(pairs: [string, string][]): string {
  return pairs
    .map(([name, value]) => `  --${PREFIX}${name}: ${value};`)
    .join("\n");
}

export function emitTokensCss(parsed: ParsedTokens): string {
  const light = parsed.colors.map((c): [string, string] => [c.name, c.light]);
  const dark = parsed.colors.map((c): [string, string] => [c.name, c.dark]);
  const common: [string, string][] = [];
  for (const { name, value } of parsed.values) common.push([name, value]);
  for (const [key, stack] of Object.entries(parsed.fontFamilies))
    common.push([`font-${key}`, stack]);
  for (const style of parsed.typeStyles) {
    const base = `text-${style.name}`;
    common.push([`${base}-family`, `var(--${PREFIX}font-${style.family})`]);
    common.push([`${base}-size`, style.fontSize]);
    common.push([`${base}-line-height`, style.lineHeight]);
    common.push([`${base}-weight`, String(style.fontWeight)]);
    if (style.letterSpacing)
      common.push([`${base}-letter-spacing`, style.letterSpacing]);
    if (style.textTransform)
      common.push([`${base}-transform`, style.textTransform]);
  }
  return [
    "/* PSMC UI tokens. Generated from design/psmc/tokens.json by packages/tokens/scripts/build.ts. Do not edit. */",
    `:root,\n[data-theme="light"] {\n${declarations(light)}\n  color-scheme: light;\n}`,
    `[data-theme="dark"] {\n${declarations(dark)}\n  color-scheme: dark;\n}`,
    `:root {\n${declarations(common)}\n}`,
    "",
  ].join("\n\n");
}

export function emitTypographyCss(parsed: ParsedTokens): string {
  const rules = parsed.typeStyles.map((style) => {
    const base = `--${PREFIX}text-${style.name}`;
    const lines = [
      `  font-family: var(${base}-family);`,
      `  font-size: var(${base}-size);`,
      `  line-height: var(${base}-line-height);`,
      `  font-weight: var(${base}-weight);`,
    ];
    if (style.letterSpacing)
      lines.push(`  letter-spacing: var(${base}-letter-spacing);`);
    if (style.textTransform)
      lines.push(`  text-transform: var(${base}-transform);`);
    return `.${PREFIX}text-${style.name} {\n${lines.join("\n")}\n}`;
  });
  return [
    "/* PSMC UI type classes. Generated from design/psmc/tokens.json. Do not edit. */",
    ...rules,
    "",
  ].join("\n\n");
}

function googleFamilyName(stack: string): string {
  const match = /^"([^"]+)"/.exec(stack.trim());
  if (!match)
    throw new Error(
      `tokens.json: cannot read a Google Fonts family name from "${stack}"`,
    );
  return match[1] ?? "";
}

export function emitFontsCss(parsed: ParsedTokens): string {
  const weights = [...new Set(parsed.typeStyles.map((s) => s.fontWeight))].sort(
    (a, b) => a - b,
  );
  const weightList = weights.join(";");
  const families = Object.values(parsed.fontFamilies).map(
    (stack) =>
      `family=${googleFamilyName(stack).split(" ").join("+")}:wght@${weightList}`,
  );
  const url = `https://fonts.googleapis.com/css2?${families.join("&")}&display=swap`;
  return [
    "/* PSMC UI fonts. Generated from design/psmc/tokens.json. Do not edit. */",
    `@import url("${url}");`,
    "",
  ].join("\n");
}

function pixels(value: string, name: string): number {
  const match = /^(-?\d+(?:\.\d+)?)px$/.exec(value.trim());
  if (!match)
    throw new Error(
      `tokens.json: ${name} must be a px length to build the grid, got "${value}"`,
    );
  return Number(match[1]);
}

export function gridTile(parsed: ParsedTokens): {
  pitch: number;
  cross: number;
  svg: string;
} {
  const lookup = new Map(parsed.values.map((v) => [v.name, v.value]));
  const pitchValue = lookup.get("grid-pitch");
  const crossValue = lookup.get("grid-cross");
  if (pitchValue === undefined || crossValue === undefined)
    fail("grid-pitch and grid-cross are required");
  const pitch = pixels(pitchValue, "grid-pitch");
  const cross = pixels(crossValue, "grid-cross");
  const centre = pitch / 2;
  const half = cross / 2;
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${pitch}" height="${pitch}" viewBox="0 0 ${pitch} ${pitch}">`,
    `<path d="M${centre - half} ${centre}H${centre + half}M${centre} ${centre - half}V${centre + half}" stroke="#000" stroke-width="${GRID_STROKE}" fill="none"/>`,
    "</svg>",
  ].join("");
  return { pitch, cross, svg };
}

export function emitGridCss(parsed: ParsedTokens): string {
  const tile = gridTile(parsed);
  const mask = `url("data:image/svg+xml,${encodeURIComponent(tile.svg)}")`;
  return [
    "/* PSMC UI grid background. Generated from design/psmc/tokens.json. Do not edit. */",
    `.${PREFIX}grid-bg {\n  position: relative;\n  isolation: isolate;\n  background-color: var(--${PREFIX}surface);\n}`,
    `.${PREFIX}grid-bg::before {\n  content: "";\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  pointer-events: none;\n  background-color: var(--${PREFIX}grid-mark);\n  opacity: var(--${PREFIX}grid-opacity);\n  -webkit-mask: ${mask} center / var(--${PREFIX}grid-pitch) var(--${PREFIX}grid-pitch) repeat;\n  mask: ${mask} center / var(--${PREFIX}grid-pitch) var(--${PREFIX}grid-pitch) repeat;\n}`,
    "",
  ].join("\n\n");
}

export function emitIndexJs(parsed: ParsedTokens): string {
  const families: Record<string, string[]> = {
    color: parsed.colors.map((c) => c.name),
    ...Object.fromEntries(
      [...new Set(parsed.values.map((v) => v.family))].map((f) => [
        f,
        parsed.values.filter((v) => v.family === f).map((v) => v.name),
      ]),
    ),
    type: parsed.typeStyles.map((s) => s.name),
  };
  return [
    "// Generated from design/psmc/tokens.json by packages/tokens/scripts/build.ts. Do not edit.",
    `export const PREFIX = ${JSON.stringify(PREFIX)};`,
    `export const tokens = ${JSON.stringify(families, null, 2)};`,
    "export function cssVar(name) {",
    // biome-ignore lint/suspicious/noTemplateCurlyInString: emitted JavaScript source
    "  return `--${PREFIX}${name}`;",
    "}",
    "",
  ].join("\n");
}

export function emitIndexDts(parsed: ParsedTokens): string {
  function unionOf(names: string[]) {
    return names.length
      ? names.map((n) => JSON.stringify(n)).join(" | ")
      : "never";
  }
  const colorNames = parsed.colors.map((c) => c.name);
  const valueNames = parsed.values.map((v) => v.name);
  const typeNames = parsed.typeStyles.map((s) => s.name);
  const lines = [
    "// Generated from design/psmc/tokens.json by packages/tokens/scripts/build.ts. Do not edit.",
    `export declare const PREFIX: ${JSON.stringify(PREFIX)};`,
    `export type ColorToken = ${unionOf(colorNames)};`,
    `export type ValueToken = ${unionOf(valueNames)};`,
    `export type TextStyle = ${unionOf(typeNames)};`,
    "export type TokenName = ColorToken | ValueToken;",
    `export declare const tokens: {`,
    `  readonly color: readonly ColorToken[];`,
    `  readonly type: readonly TextStyle[];`,
    ...[...new Set(parsed.values.map((v) => v.family))].map((f) => {
      const names = parsed.values
        .filter((v) => v.family === f)
        .map((v) => v.name);
      return `  readonly ${f}: readonly (${unionOf(names)})[];`;
    }),
    "};",
    // biome-ignore lint/suspicious/noTemplateCurlyInString: emitted TypeScript declaration
    "export declare function cssVar<T extends TokenName>(name: T): `--psmc-ui-${T}`;",
    "",
  ];
  return lines.join("\n");
}

export function buildTokens(input: string, outDir: string): void {
  const json = JSON.parse(readFileSync(input, "utf8")) as Json;
  const parsed = parseTokens(json);
  mkdirSync(outDir, { recursive: true });
  const outputs: Record<string, string> = {
    "tokens.css": emitTokensCss(parsed),
    "typography.css": emitTypographyCss(parsed),
    "fonts.css": emitFontsCss(parsed),
    "grid.css": emitGridCss(parsed),
    "index.js": emitIndexJs(parsed),
    "index.d.ts": emitIndexDts(parsed),
  };
  for (const [file, content] of Object.entries(outputs))
    writeFileSync(join(outDir, file), content);
}

function argValue(name: string): string | undefined {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const input = resolve(argValue("input") ?? DEFAULT_INPUT);
  const out = resolve(argValue("out") ?? DEFAULT_OUT);
  buildTokens(input, out);
  console.log(`tokens: wrote ${out}`);
}
