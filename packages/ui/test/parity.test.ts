import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Task 13.4: every component folder in packages/ui/src has an entry in tests/reference/PARITY.md
// (design.md D13, quality-gates spec "Reference parity review").

const SRC = join(import.meta.dirname, "..", "src");
const PARITY_PATH = join(
  import.meta.dirname,
  "..",
  "..",
  "..",
  "tests",
  "reference",
  "PARITY.md",
);

// Component folders are PascalCase, as in coverage.test.ts. shared/ holds helpers, not components.
export function componentNames(src: string): string[] {
  return readdirSync(src)
    .filter((entry) => /^[A-Z]/.test(entry))
    .filter((entry) => statSync(join(src, entry)).isDirectory())
    .sort();
}

// An entry is a level-two heading named after the component.
export function parityEntries(markdown: string): Set<string> {
  return new Set(
    markdown
      .split("\n")
      .map((line) => /^## (.+?)\s*$/.exec(line)?.[1])
      .filter((name): name is string => name !== undefined),
  );
}

export function missingParityEntries(src: string, markdown: string): string[] {
  const entries = parityEntries(markdown);
  return componentNames(src).filter((name) => !entries.has(name));
}

describe("reference parity entries (13.4)", () => {
  it("every component folder in packages/ui/src has a PARITY.md entry", () => {
    const markdown = readFileSync(PARITY_PATH, "utf8");
    expect(missingParityEntries(SRC, markdown)).toEqual([]);
  });

  it("names a component folder that has no PARITY.md entry", () => {
    const root = mkdtempSync(join(tmpdir(), "psmc-parity-"));
    try {
      mkdirSync(join(root, "Button"));
      mkdirSync(join(root, "Fixture"));
      mkdirSync(join(root, "shared"));
      const markdown = "# Reference parity\n\n## Button\n\nText.\n";
      expect(missingParityEntries(root, markdown)).toEqual(["Fixture"]);
      writeFileSync(join(root, "README.md"), "not a folder");
      expect(missingParityEntries(root, `${markdown}\n## Fixture\n`)).toEqual(
        [],
      );
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
