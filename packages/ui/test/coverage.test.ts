import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { REQUIRED_TEST_HELPERS } from "./helpers.tsx";

const SRC = join(import.meta.dirname, "..", "src");

// Returns problems with one component folder (design.md D17, quality-gates spec).
export function checkComponentFolder(dir: string): string[] {
  const name = dir.split("/").pop()!;
  const problems: string[] = [];
  for (const suffix of [".tsx", ".css", ".stories.tsx", ".test.tsx"]) {
    if (!existsSync(join(dir, `${name}${suffix}`)))
      problems.push(`${name}: missing ${name}${suffix}`);
  }
  const testFile = join(dir, `${name}.test.tsx`);
  if (existsSync(testFile)) {
    const source = readFileSync(testFile, "utf8");
    for (const helper of REQUIRED_TEST_HELPERS) {
      if (!source.includes(helper))
        problems.push(`${name}: test does not use ${helper}`);
    }
  }
  return problems;
}

export function componentFolders(src = SRC): string[] {
  // Component folders are PascalCase. shared/ holds helpers, not components.
  return readdirSync(src)
    .filter((entry) => /^[A-Z]/.test(entry))
    .map((entry) => join(src, entry))
    .filter((path) => statSync(path).isDirectory());
}

describe("component folders (4.3)", () => {
  it("every component folder has its four files and uses the axe and keyboard helpers", () => {
    const problems = componentFolders().flatMap((dir) =>
      checkComponentFolder(dir),
    );
    expect(problems).toEqual([]);
  });

  it("reports a folder that is missing a file", async () => {
    const { mkdtempSync, mkdirSync, writeFileSync, rmSync } = await import(
      "node:fs"
    );
    const { tmpdir } = await import("node:os");
    const root = mkdtempSync(join(tmpdir(), "psmc-coverage-"));
    const dir = join(root, "Fixture");
    mkdirSync(dir);
    writeFileSync(join(dir, "Fixture.tsx"), "export {};");
    writeFileSync(join(dir, "Fixture.css"), "");
    writeFileSync(join(dir, "Fixture.stories.tsx"), "export {};");
    writeFileSync(join(dir, "Fixture.test.tsx"), "// no helpers here");
    try {
      const problems = checkComponentFolder(dir);
      expect(problems.some((p) => p.includes("expectNoAxeViolations"))).toBe(
        true,
      );
      expect(problems.some((p) => p.includes("keyboard"))).toBe(true);
      writeFileSync(
        join(dir, "Fixture.test.tsx"),
        "expectNoAxeViolations(); keyboard.tab();",
      );
      expect(checkComponentFolder(dir)).toEqual([]);
      rmSync(join(dir, "Fixture.css"));
      expect(checkComponentFolder(dir).join("\n")).toContain(
        "missing Fixture.css",
      );
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
