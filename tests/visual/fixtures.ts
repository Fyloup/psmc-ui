import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test as base } from "@playwright/test";

// Serves the Google Fonts stylesheet and font files from tests/visual/fonts/ instead of the network,
// so every run rasterises the same font bytes (design.md P9). The shipped fonts.css is unchanged.
const FONTS = join(import.meta.dirname, "fonts");

function fontFile(url: string): string {
  return join(FONTS, new URL(url).pathname.slice(1).replaceAll("/", "_"));
}

export const test = base.extend({
  context: async ({ context }, use) => {
    await context.route("https://fonts.googleapis.com/**", (route) =>
      route.fulfill({
        contentType: "text/css",
        body: readFileSync(join(FONTS, "fonts.css"), "utf8"),
      }),
    );
    await context.route("https://fonts.gstatic.com/**", (route) =>
      route.fulfill({
        contentType: "font/woff2",
        headers: { "access-control-allow-origin": "*" },
        body: readFileSync(fontFile(route.request().url())),
      }),
    );
    await use(context);
  },
});

export { expect } from "@playwright/test";
