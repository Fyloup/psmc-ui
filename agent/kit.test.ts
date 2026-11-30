import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Task 11.3: the CLAUDE.md snippet (10 to 15 lines) and the agent setup README.

const AGENT_DIR = import.meta.dirname;
const SNIPPET = readFileSync(join(AGENT_DIR, "CLAUDE.md.snippet"), "utf8");
const README = readFileSync(join(AGENT_DIR, "README.md"), "utf8");

function listFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    return statSync(full).isDirectory() ? listFiles(full) : [full];
  });
}

describe("CLAUDE.md snippet", () => {
  it("is 10 to 15 lines long", () => {
    const lines = SNIPPET.replace(/\n+$/, "").split("\n");
    expect(lines.length).toBeGreaterThanOrEqual(10);
    expect(lines.length).toBeLessThanOrEqual(15);
  });

  it("tells agents to use psmc-ui and to load the skill", () => {
    expect(SNIPPET).toMatch(/psmc-ui/);
    expect(SNIPPET).toMatch(/load the `psmc-design-system` skill/);
  });

  it("forbids importing React Aria or other UI kits in app code", () => {
    expect(SNIPPET).toMatch(
      /Never import React Aria or other UI kits directly in app code/,
    );
  });

  it("states the missing-component rule", () => {
    expect(SNIPPET).toMatch(/Missing component rule/);
    expect(SNIPPET).toMatch(/propose adding it to psmc-ui/);
  });
});

describe("agent setup README", () => {
  it("covers the global skill install in ~/.claude/skills/", () => {
    expect(README).toContain("~/.claude/skills/psmc-design-system");
    expect(README).toContain(
      'cp -R agent/skills/psmc-design-system "$HOME/.claude/skills/"',
    );
  });

  it("covers the React Aria MCP server setup", () => {
    expect(README).toContain(
      "claude mcp add --scope user react-aria -- npx @react-aria/mcp@1.2.1",
    );
  });

  it("covers npm auth for GitHub Packages", () => {
    expect(README).toContain("@fyloup:registry=https://npm.pkg.github.com");
    expect(README).toContain("read:packages");
    // The token placeholder is literal text copied from the .npmrc example, not a template.
    // biome-ignore lint/suspicious/noTemplateCurlyInString: literal .npmrc placeholder
    expect(README).toContain("${GITHUB_TOKEN}");
  });
});

describe("agent kit text", () => {
  it("uses no em dashes", () => {
    const files = listFiles(AGENT_DIR).filter(
      (file) => !file.endsWith(".test.ts"),
    );
    const offending = files.filter((file) =>
      readFileSync(file, "utf8").includes("\u2014"),
    );
    expect(offending).toEqual([]);
  });
});
