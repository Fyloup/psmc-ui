// Pure extraction of the Foundations data from design/psmc/tokens.json and the icons README.
// Nothing is hard-coded: a family or token added to tokens.json appears in the tables with no change
// here (Storybook spec, Foundations section; design.md D1). The stories import the file at build time.

export interface ColourRow {
  name: string;
  light: string;
  dark: string;
  usage: string;
}

export interface ValueRow {
  family: string;
  name: string;
  value: string;
  usage: string;
}

export interface ValueFamily {
  family: string;
  rows: ValueRow[];
}

export interface TypeStyleRow {
  group: string;
  family: string;
  name: string;
  fontSize: string;
  lineHeight: string;
  fontWeight: number;
  letterSpacing: string;
  textTransform: string;
  usage: string;
}

export interface TypeGroup {
  group: string;
  family: string;
  rows: TypeStyleRow[];
}

export interface IconRow {
  reference: string;
  lucide: string;
}

type Json = unknown;

function isRecord(value: Json): value is Record<string, Json> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: Json): string {
  return typeof value === "string" || typeof value === "number"
    ? String(value)
    : "";
}

function tokenList(section: Json): Record<string, Json>[] {
  if (!isRecord(section) || !Array.isArray(section.tokens)) return [];
  return section.tokens.filter(isRecord);
}

// Colour tokens with a light and a dark value. A plain string applies to both themes.
export function colourRows(json: Json): ColourRow[] {
  if (!isRecord(json)) return [];
  return tokenList(json.color).map((token) => {
    const value = token.value;
    const light = isRecord(value) ? text(value.light) : text(value);
    const dark = isRecord(value) ? text(value.dark) : text(value);
    return {
      name: text(token.name),
      light,
      dark,
      usage: text(token.usage),
    };
  });
}

// Every { tokens: [...] } family except colour and type, in file order. The family list is
// discovered from the file, so a new family gets its own table.
export function valueFamilies(json: Json): ValueFamily[] {
  if (!isRecord(json)) return [];
  const families: ValueFamily[] = [];
  for (const [family, section] of Object.entries(json)) {
    if (family === "color" || family === "type") continue;
    if (!isRecord(section) || !Array.isArray(section.tokens)) continue;
    families.push({
      family,
      rows: tokenList(section).map((token) => ({
        family,
        name: text(token.name),
        value: text(token.value),
        usage: text(token.usage),
      })),
    });
  }
  return families;
}

// The type scale, grouped as in the file (Display, Text, Code).
export function typeGroups(json: Json): TypeGroup[] {
  if (!isRecord(json) || !isRecord(json.type)) return [];
  const groups = json.type.groups;
  if (!Array.isArray(groups)) return [];
  return groups.filter(isRecord).map((group) => {
    const family = text(group.family);
    const styles = Array.isArray(group.styles)
      ? group.styles.filter(isRecord)
      : [];
    return {
      group: text(group.name),
      family,
      rows: styles.map((style) => ({
        group: text(group.name),
        family,
        name: text(style.name),
        fontSize: text(style.fontSize),
        lineHeight: text(style.lineHeight),
        fontWeight: Number(style.fontWeight),
        letterSpacing: text(style.letterSpacing),
        textTransform: text(style.textTransform),
        usage: text(style.usage),
      })),
    };
  });
}

// The font stacks of the type section, keyed by family name.
export function fontStacks(json: Json): Record<string, string> {
  if (!isRecord(json) || !isRecord(json.type) || !isRecord(json.type.families))
    return {};
  const stacks: Record<string, string> = {};
  for (const [key, stack] of Object.entries(json.type.families)) {
    stacks[key] = text(stack);
  }
  return stacks;
}

// The reference icon table of packages/icons/README.md: rows of "| `reference` | `Lucide` |".
// The icons package tests that every row is exported, so the table is the single source here.
export function iconRows(readme: string): IconRow[] {
  return [...readme.matchAll(/^\|\s*`([\w-]+)`\s*\|\s*`(\w+)`\s*\|$/gm)].map(
    (match) => ({ reference: match[1] ?? "", lucide: match[2] ?? "" }),
  );
}
