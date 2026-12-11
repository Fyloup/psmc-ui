// Captures the Phase 1 and Phase 2 reference previews (design/psmc/components/<Name>/preview.html) in both themes
// with the reference stylesheets (bundle.css, tokens.css) and React 19 (design.md D13).
//
//   bun tests/reference/capture.ts                 (every Phase 1 and 2 preview)
//   bun tests/reference/capture.ts --phase-3a      (only the Phase 3a previews)
//   bun tests/reference/capture.ts Table Calendar  (only the named previews)
//
// Writes tests/reference/<Name>-<theme>.png. These are review references, not Playwright baselines.

import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";

const REPO = join(import.meta.dirname, "..", "..");
const DESIGN = join(REPO, "design", "psmc");
const OUT = join(REPO, "tests", "reference");

export const PHASE_1_COMPONENTS = [
  "Button",
  "IconButton",
  "Link",
  "Card",
  "TechTag",
  "SectionLabel",
  "Separator",
  "TextField",
  "Checkbox",
  "RadioGroup",
  "Switch",
  "Form",
  "Select",
  "Modal",
  "Popover",
  "Tooltip",
  "Tabs",
];

export const PHASE_2_COMPONENTS = [
  "Menu",
  "ComboBox",
  "SearchField",
  "NumberField",
  "ToggleButton",
  "Toolbar",
  "Disclosure",
  "Breadcrumbs",
  "Toast",
  "ProgressBar",
  "Meter",
  "TagGroup",
  "ListBox",
  "Slider",
  "DropZone",
];

export const PHASE_3A_COMPONENTS = [
  "Table",
  "GridList",
  "Tree",
  "DateField",
  "DatePicker",
  "Calendar",
  "StatusBadge",
];

// React 19 ships no UMD build, so the previews get a browser bundle built from tests/reference/vendor.ts.
async function buildVendor(): Promise<string> {
  const result = await Bun.build({
    entrypoints: [join(REPO, "tests", "reference", "vendor.ts")],
    target: "browser",
    format: "iife",
  });
  if (!result.success) throw new Error(result.logs.map(String).join("\n"));
  return result.outputs[0]!.text();
}

// Injects the reference stylesheets and React into a preview page.
export function wrapPreview(html: string): string {
  const head = [
    '<link rel="stylesheet" href="/design/tokens.css">',
    '<link rel="stylesheet" href="/design/components/bundle.css">',
    '<script src="/vendor/react.js"></script>',
    '<script src="/design/components/bundle.js"></script>',
  ].join("");
  return html.replace("</head>", `${head}</head>`);
}

// tokens.css is not published by the artifact, so the mirrored copy lacks the single-value tokens added upstream
// since (such as grid-item-min-width). They are appended from tokens.json, which the artifact does publish.
export function referenceTokensCss(): string {
  const css = readFileSync(join(DESIGN, "tokens.css"), "utf8");
  const have = new Set([...css.matchAll(/--([a-z0-9-]+)\s*:/g)].map((m) => m[1]));
  const json = JSON.parse(readFileSync(join(DESIGN, "tokens.json"), "utf8")) as Record<string, unknown>;
  const missing: string[] = [];
  function walk(node: unknown) {
    if (Array.isArray(node)) {
      for (const child of node) walk(child);
    } else if (node && typeof node === "object") {
      const token = node as { name?: unknown; value?: unknown };
      if (typeof token.name === "string" && typeof token.value === "string" && !have.has(token.name)) {
        missing.push(`  --${token.name}: ${token.value};`);
      }
      for (const child of Object.values(node)) walk(child);
    }
  }
  walk(json);
  return missing.length ? `${css}\n:root {\n${missing.join("\n")}\n}\n` : css;
}

function serve(port: number, vendorSource: string) {
  return Bun.serve({
    port,
    fetch(req) {
      const path = decodeURIComponent(new URL(req.url).pathname);
      const capture = /^\/capture\/([A-Za-z]+)$/.exec(path);
      if (capture) {
        const file = join(DESIGN, "components", capture[1]!, "preview.html");
        if (!existsSync(file)) return new Response("no preview", { status: 404 });
        return new Response(wrapPreview(readFileSync(file, "utf8")), { headers: { "content-type": "text/html" } });
      }
      if (path === "/vendor/react.js") return new Response(vendorSource, { headers: { "content-type": "text/javascript" } });
      if (path === "/design/tokens.css") {
        return new Response(referenceTokensCss(), { headers: { "content-type": "text/css" } });
      }
      if (path.startsWith("/design/")) {
        const file = join(DESIGN, path.slice("/design/".length));
        if (!file.startsWith(DESIGN)) return new Response("forbidden", { status: 403 });
        return existsSync(file) ? new Response(Bun.file(file)) : new Response("not found", { status: 404 });
      }
      return new Response("not found", { status: 404 });
    },
  });
}

if (process.argv[1] && process.argv[1].endsWith("capture.ts")) {
  mkdirSync(OUT, { recursive: true });
  const server = serve(6020, await buildVendor());
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  let count = 0;
  const args = process.argv.slice(2);
  const named = args.filter((arg) => !arg.startsWith("--"));
  const names = args.includes("--phase-3a")
    ? PHASE_3A_COMPONENTS
    : named.length > 0
      ? named
      : [...PHASE_1_COMPONENTS, ...PHASE_2_COMPONENTS];
  for (const name of names) {
    for (const theme of ["light", "dark"] as const) {
      await page.goto(`http://localhost:6020/capture/${name}`, { waitUntil: "load" });
      await page.evaluate((t) => document.documentElement.setAttribute("data-theme", t), theme);
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: join(OUT, `${name}-${theme}.png`), fullPage: true });
      count++;
    }
  }
  await browser.close();
  server.stop();
  console.log(`reference: ${count} images in ${OUT}`);
}
