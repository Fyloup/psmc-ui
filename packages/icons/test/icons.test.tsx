import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import * as icons from "../src/index.ts";
import { Check, Download, TriangleExclamationPoint } from "../src/index.ts";

const ROOT = join(import.meta.dirname, "..");

describe("icons package (3.1)", () => {
  it("renders Download as an SVG hidden from assistive technology", () => {
    const { container } = render(<Download />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg!.getAttribute("aria-hidden")).toBe("true");
    expect(svg!.getAttribute("class")).toContain("lucide");
  });

  it("exposes a labelled TriangleExclamationPoint with its accessible name", () => {
    const { container } = render(
      <TriangleExclamationPoint aria-label="Error" />,
    );
    const svg = container.querySelector("svg")!;
    expect(svg.getAttribute("aria-label")).toBe("Error");
    expect(svg.hasAttribute("aria-hidden")).toBe(false);
    expect(screen.getByLabelText("Error")).toBe(svg);
  });

  it("has no Icon or DynamicIcon export", () => {
    // @ts-expect-error the icons package exports Lucide names only, never a name-based Icon
    const none: unknown = icons.Icon;
    expect(none).toBeUndefined();
    // @ts-expect-error DynamicIcon loads icons over the network and is not part of the PSMC set
    expect(icons.DynamicIcon).toBeUndefined();
  });

  it("does not export the XIcon duplicate or the deprecated AlertTriangle alias", () => {
    // @ts-expect-error duplicates with an Icon suffix are not re-exported
    const duplicate: unknown = icons.XIcon;
    // @ts-expect-error deprecated aliases are not re-exported
    const alias: unknown = icons.AlertTriangle;
    expect(duplicate).toBeUndefined();
    expect(alias).toBeUndefined();
  });

  it("keeps the generated export list in sync with lucide-react", async () => {
    const { iconNames } = await import("../scripts/lib.ts");
    const generated = readFileSync(join(ROOT, "src", "index.ts"), "utf8");
    const listed = [...generated.matchAll(/^ {2}(\w+),$/gm)].map((m) => m[1]!);
    // Biome's organize-imports pass may reorder the specifiers, so compare the sorted sets.
    expect([...listed].sort()).toEqual(iconNames());
    // Canonical names only: about 2,100 for lucide-react 1.82 (design.md D0b, Implementation record).
    expect(listed.length).toBeGreaterThan(2000);
    expect(
      listed.some((name) => name.endsWith("Icon") || name.startsWith("Lucide")),
    ).toBe(false);
  });

  it("ships icons.css with the 1.75 PSMC stroke", () => {
    const css = readFileSync(join(ROOT, "icons.css"), "utf8");
    expect(css).toContain("stroke-width: 1.75;");
    expect(css).not.toMatch(/box-shadow/);
  });

  it("re-exports the pinned Lucide version", () => {
    const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
    expect(pkg.dependencies["lucide-react"]).toBe("1.82.0");
    expect(Check).toBeDefined();
  });
});

describe("reference icon mapping (3.2)", () => {
  const readme = readFileSync(join(ROOT, "README.md"), "utf8");
  const rows = [
    ...readme.matchAll(/^\|\s*`([\w-]+)`\s*\|\s*`(\w+)`\s*\|$/gm),
  ].map((m) => ({ reference: m[1]!, lucide: m[2]! }));
  const referenceDir = join(
    ROOT,
    "..",
    "..",
    "design",
    "psmc",
    "assets",
    "Icons",
  );
  const referenceIcons = readdirSync(referenceDir)
    .filter((f) => f.endsWith(".svg"))
    .map((f) => f.replace(/\.svg$/, ""))
    .sort();

  it("lists every reference icon exactly once", () => {
    expect(rows.map((r) => r.reference).sort()).toEqual(referenceIcons);
  });

  it("maps each reference icon to a Lucide component the package exports", () => {
    const exported = new Set(Object.keys(icons));
    for (const row of rows) {
      expect(
        exported.has(row.lucide),
        `${row.reference} -> ${row.lucide}`,
      ).toBe(true);
    }
  });
});

describe("bundle (3.2)", () => {
  it("bundles only the icon that is imported", async () => {
    const { build } = await import("vite");
    const fixture = join(ROOT, "test", "fixtures", "only-check.tsx");
    const result = await build({
      configFile: false,
      logLevel: "silent",
      build: {
        write: false,
        minify: true,
        lib: false,
        rollupOptions: {
          input: fixture,
          preserveEntrySignatures: "strict",
          output: { format: "es" },
        },
      },
    });
    const outputs = Array.isArray(result) ? result : [result];
    const chunks = outputs.flatMap((o) => ("output" in o ? o.output : []));
    const code = chunks.map((c) => ("code" in c ? c.code : "")).join("\n");
    // Check's path data is in the bundle; Download's and TriangleExclamationPoint's are not.
    expect(code).toContain("M20 6 9 17l-5-5");
    expect(code).not.toContain("M12 15V3");
    expect(code).not.toContain("M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4");
  }, 60_000);
});
