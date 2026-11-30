import { createHash } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { afterAll, describe, expect, it } from "vitest";

const MIRROR = join(import.meta.dirname, "..", "design", "psmc");
const HINT =
  "Do not edit design/psmc/ by hand. Change the PSMC design in Claude Design, then run the sync-psmc-design skill (.claude/skills/sync-psmc-design/SKILL.md).";

function walk(root: string, dir = root): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(root, full));
    else out.push(relative(root, full).split("\\").join("/"));
  }
  return out.sort();
}

function checkMirror(mirrorDir: string): string[] {
  const manifestPath = join(mirrorDir, "SOURCE.json");
  if (!existsSync(manifestPath)) return [`SOURCE.json is missing. ${HINT}`];
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as {
    files: Record<string, string>;
  };
  const present = walk(mirrorDir).filter((f) => f !== "SOURCE.json");
  const problems: string[] = [];
  for (const file of present) {
    if (!(file in manifest.files))
      problems.push(
        `${file} is present but not listed in SOURCE.json. ${HINT}`,
      );
  }
  for (const [file, expected] of Object.entries(manifest.files)) {
    if (!present.includes(file)) {
      problems.push(`${file} is listed in SOURCE.json but missing. ${HINT}`);
      continue;
    }
    const actual = createHash("sha256")
      .update(readFileSync(join(mirrorDir, file)))
      .digest("hex");
    if (actual !== expected)
      problems.push(`${file} differs from its SHA-256 in SOURCE.json. ${HINT}`);
  }
  return problems;
}

const fixtures: string[] = [];
afterAll(() => {
  for (const dir of fixtures) rmSync(dir, { recursive: true, force: true });
});

describe("design/psmc mirror", () => {
  it("matches SOURCE.json: every file hashed, none extra, none missing", () => {
    expect(checkMirror(MIRROR)).toEqual([]);
  });

  it("fails with the file name and the sync hint when one byte is edited", () => {
    const dir = mkdtempSync(join(tmpdir(), "psmc-mirror-"));
    fixtures.push(dir);
    cpSync(MIRROR, dir, { recursive: true });
    writeFileSync(
      join(dir, "tokens.json"),
      `${readFileSync(join(dir, "tokens.json"), "utf8")} `,
    );
    const problems = checkMirror(dir);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain("tokens.json");
    expect(problems[0]).toContain("sync-psmc-design");
  });

  it("reports a file that is present but not listed", () => {
    const dir = mkdtempSync(join(tmpdir(), "psmc-mirror-"));
    fixtures.push(dir);
    cpSync(MIRROR, dir, { recursive: true });
    writeFileSync(join(dir, "stray.txt"), "hand edit");
    expect(checkMirror(dir).join("\n")).toContain("stray.txt");
  });
});
