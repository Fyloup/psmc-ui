import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

const STORYBOOK = join(
  import.meta.dirname,
  "..",
  "..",
  "apps",
  "storybook",
  "storybook-static",
);
const THEMES = ["light", "dark"] as const;

interface IndexEntry {
  id: string;
  type: string;
  title: string;
  name: string;
  tags?: string[];
}

// Every story, read from the static build's index.json, in both themes.
const index = JSON.parse(
  readFileSync(join(STORYBOOK, "index.json"), "utf8"),
) as { entries: Record<string, IndexEntry> };
// Stories tagged visual-skip (the full icon gallery, too tall for one screenshot) run in Storybook's
// a11y check only.
const stories = Object.values(index.entries).filter(
  (entry) => entry.type === "story" && !entry.tags?.includes("visual-skip"),
);

for (const story of stories) {
  for (const theme of THEMES) {
    test(`${story.title} / ${story.name} (${theme})`, async ({ page }) => {
      await page.goto(
        `/iframe.html?id=${story.id}&globals=theme:${theme}&viewMode=story`,
      );
      await page.waitForSelector('html[data-story-ready="true"]', {
        timeout: 20_000,
      });
      await page.evaluate(() => document.fonts.ready);
      if (story.tags?.includes("pointer-hover")) {
        // Hover stories set data-hovered with synthetic events in their play function. Chrome recomputes
        // hover at the real pointer position once layout settles and then clears it, so the real pointer
        // is placed over the component before the screenshot (design.md D11).
        // Chrome can drop the hover after layout settles, so the pointer is placed again until React Aria
        // reports data-hovered on the component (a single hover was flaky for IconButton).
        // Stories tagged tooltip-open also wait for their PSMC Tooltip: React Aria opens a hover tooltip
        // only after a 1.5s delay, so a screenshot taken at data-hovered alone depends on timing.
        // The play function marks the element it hovered with data-pointer-target (the hint is for this
        // harness only). Stories without the mark hover their first button or link.
        const target = page
          .locator("#storybook-root [data-pointer-target]")
          .or(page.locator("#storybook-root :is(button, a)"))
          .first();
        const tooltip = page.getByRole("tooltip");
        const needsTooltip = story.tags?.includes("tooltip-open") ?? false;
        await expect
          .poll(
            async () => {
              await target.hover();
              // The component may mark a child (a TextField's control box, for example), so any hovered
              // element in the story counts.
              if (
                (await page
                  .locator("#storybook-root [data-hovered]")
                  .count()) === 0
              )
                return false;
              if (!needsTooltip) return true;
              const opened = await tooltip
                .waitFor({ state: "visible", timeout: 2_500 })
                .then(
                  () => true,
                  () => false,
                );
              if (opened) return true;
              await page.mouse.move(0, 0);
              await page.waitForTimeout(700);
              return false;
            },
            { timeout: 30_000 },
          )
          .toBe(true);
      }
      // Foundations pages are generated documentation up to 4,000px tall, mostly monospace text, where
      // Chromium's rasterisation wobbles by a few pixels per glyph (118 scattered pixels seen). Their
      // content is checked by the data tests, so they get a wider margin. Component stories keep the
      // strict config default (10 pixels).
      const isFoundations = story.id.startsWith("foundations-");
      await expect(page).toHaveScreenshot(`${story.id}-${theme}.png`, {
        fullPage: true,
        ...(isFoundations ? { maxDiffPixels: 500 } : {}),
      });
    });
  }
}
