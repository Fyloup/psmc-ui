// Captures the Phase 1 and Phase 2 reference previews (design/psmc/components/<Name>/preview.html) in both themes
// with the reference stylesheets (bundle.css, tokens.css) and React 19 (design.md D13).
//
//   bun tests/reference/capture.ts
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
  for (const name of [...PHASE_1_COMPONENTS, ...PHASE_2_COMPONENTS]) {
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
