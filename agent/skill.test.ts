import { readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { describe, expect, it } from "vitest";
import * as icons from "../packages/icons/src/index.ts";
import * as ui from "../packages/ui/src/index.ts";

// Task 11.2 (inventory sync) and the skill's own checks (frontmatter, icon mapping).
// The skill lists components in a fenced block labelled psmc-inventory (see SKILL.md).

const SKILL_DIR = join(import.meta.dirname, "skills", "psmc-design-system");
const SKILL = readFileSync(join(SKILL_DIR, "SKILL.md"), "utf8");
const UI_PACKAGE = JSON.parse(
  readFileSync(
    join(import.meta.dirname, "..", "packages", "ui", "package.json"),
    "utf8",
  ),
) as { exports: Record<string, unknown> };

// Which root exports count as components (the inventory must list every one of them):
// - Types are erased at runtime, so they never appear in the module namespace and never count.
// - Utilities are React Aria references re-exported without PSMC styling. They are listed here
//   and excluded. packages/ui/test/exports.test.ts checks that each one is the same object as its
//   React Aria export, so a PSMC component cannot hide in this list.
// - Every other value export of packages/ui/src/index.ts is a component, including compound parts
//   such as Tab, Radio, SelectItem and Dialog.
const UTILITIES = [
  "FocusRing",
  "FocusScope",
  "VisuallyHidden",
  "I18nProvider",
  "Virtualizer",
  "Group",
  "useDragAndDrop",
  "useListData",
  "useTreeData",
  "useAsyncList",
];

const componentNames = Object.keys(ui)
  .filter((name) => !UTILITIES.includes(name))
  .sort();

interface InventoryRow {
  name: string;
  entry: string;
}

function parseFrontmatter(markdown: string): Record<string, string> {
  const match = /^---\n([\s\S]*?)\n---\n/.exec(markdown);
  if (!match) throw new Error("SKILL.md has no frontmatter block");
  const fields: Record<string, string> = {};
  for (const line of match[1]!.split("\n")) {
    const field = /^([a-z-]+):\s*(.*)$/.exec(line);
    if (field) fields[field[1]!] = field[2]!.replace(/^"(.*)"$/, "$1");
  }
  return fields;
}

function parseInventory(markdown: string): InventoryRow[] {
  const fence = /```psmc-inventory\n([\s\S]*?)\n```/.exec(markdown);
  if (!fence) throw new Error("SKILL.md has no ```psmc-inventory fence");
  // The first two table lines are the header and the separator.
  const rows = fence[1]!
    .split("\n")
    .filter((line) => line.trim().startsWith("|"))
    .slice(2);
  return rows.map((line) => {
    const cells = line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());
    const name = /^`([A-Za-z0-9_]+)`$/.exec(cells[0] ?? "")?.[1];
    const entry = /^`([^`]+)`$/.exec(cells[1] ?? "")?.[1];
    if (!name || !entry) throw new Error(`Unreadable inventory row: ${line}`);
    return { name, entry };
  });
}

// "@fyloup/psmc-ui/icon-button" -> "./icon-button" (the package.json export key).
function subpathOf(entry: string): string {
  return `.${entry.slice("@fyloup/psmc-ui".length)}`;
}

// "./icon-button" -> "IconButton" (the component folder in packages/ui/src).
function folderOf(subpath: string): string {
  return subpath
    .slice(2)
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
}

const rows = parseInventory(SKILL);

describe("agent skill inventory (11.2)", () => {
  it("counts every value export except the utilities as a component", () => {
    // Guards the definition itself: known components are counted, the utilities are not.
    expect(componentNames).toContain("TextArea");
    expect(componentNames).toContain("TooltipTrigger");
    expect(componentNames).not.toContain("FocusRing");
    expect("PortalProvider" in ui).toBe(false);
  });

  it("exports every listed utility from the root", () => {
    const absent = UTILITIES.filter((name) => !(name in ui));
    expect(absent).toEqual([]);
  });

  it("lists every component export in the inventory table", () => {
    const listed = new Set(rows.map((row) => row.name));
    const missing = componentNames.filter((name) => !listed.has(name));
    expect(missing).toEqual([]);
  });

  it("lists no component that the UI package does not export", () => {
    const exported = new Set(componentNames);
    const notExported = rows
      .map((row) => row.name)
      .filter((name) => !exported.has(name));
    expect(notExported).toEqual([]);
  });

  it("lists each component once", () => {
    const names = rows.map((row) => row.name);
    const duplicates = names.filter(
      (name, index) => names.indexOf(name) !== index,
    );
    expect(duplicates).toEqual([]);
  });

  it("gives each row a subpath export whose folder exports the same component", async () => {
    const problems: string[] = [];
    for (const row of rows) {
      const subpath = subpathOf(row.entry);
      if (!(subpath in UI_PACKAGE.exports)) {
        problems.push(
          `${row.name}: ${subpath} is not in packages/ui/package.json exports`,
        );
        continue;
      }
      const folder = folderOf(subpath);
      const module = (await import(
        /* @vite-ignore */ join(
          import.meta.dirname,
          "..",
          "packages",
          "ui",
          "src",
          folder,
          "index.ts",
        )
      )) as Record<string, unknown>;
      if (module[row.name] !== (ui as Record<string, unknown>)[row.name]) {
        problems.push(
          `${row.name}: ${folder}/index.ts does not export the same ${row.name}`,
        );
      }
    }
    expect(problems).toEqual([]);
  });
});

describe("agent skill file (11.1)", () => {
  it("has frontmatter with the skill name and a UI-triggering description", () => {
    const fields = parseFrontmatter(SKILL);
    expect(fields.name).toBe("psmc-design-system");
    expect(fields.name).toBe(basename(SKILL_DIR));
    expect(fields.description).toMatch(/React/);
    expect(fields.description).toMatch(/UI/);
    expect(fields.description!.length).toBeGreaterThan(80);
  });

  it("maps every reference icon to a Lucide component the icons package exports", () => {
    const section = /## Icons[\s\S]*?\n## /.exec(SKILL)?.[0] ?? "";
    const mapped = [
      ...section.matchAll(/^\|\s*`[^`]+`\s*\|\s*`([A-Za-z0-9]+)`\s*\|$/gm),
    ].map((match) => match[1]!);
    expect(mapped).toHaveLength(30);
    const missing = mapped.filter((name) => !(name in icons));
    expect(missing).toEqual([]);
  });
});
