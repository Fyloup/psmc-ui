import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// The psmc-ui setup a consumer adds, and the file each line lives in. Each marker must match exactly
// one line, and the total must stay under 10 (openspec example-app spec, "Setup in under 10 lines").
const APP_DIR = join(import.meta.dirname, "..");
const MARKERS = [
  {
    name: "styles import",
    file: "src/main.tsx",
    pattern: /@fyloup\/psmc-ui\/styles\.css/,
  },
  {
    name: "data-theme on <html>",
    file: "index.html",
    pattern: /<html[^>]*\sdata-theme="(light|dark)"/,
  },
  {
    name: "biome.json extends",
    file: "biome.json",
    pattern: /"@fyloup\/psmc-biome-config"/,
  },
];

function matchingLines(file: string, pattern: RegExp): string[] {
  const text = readFileSync(join(APP_DIR, file), "utf8");
  return text.split("\n").filter((line) => pattern.test(line));
}

describe("psmc-ui setup in the example app", () => {
  it("has each setup line exactly once, in fewer than 10 lines in total", () => {
    const counts = MARKERS.map((marker) => ({
      name: marker.name,
      lines: matchingLines(marker.file, marker.pattern),
    }));
    for (const { name, lines } of counts) {
      expect(lines, `${name} must appear exactly once`).toHaveLength(1);
    }
    const total = counts.reduce((sum, { lines }) => sum + lines.length, 0);
    expect(total).toBeLessThan(10);
  });

  it("keeps the entry file to the styles import and the render call", () => {
    const entry = readFileSync(join(APP_DIR, "src/main.tsx"), "utf8");
    expect(entry).not.toMatch(/@fyloup\/psmc-(ui|icons)\b.*\bfrom\b/);
    expect(entry).not.toMatch(/data-theme/);
  });
});
