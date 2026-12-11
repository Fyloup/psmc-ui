import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "./fixtures.ts";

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
      if (story.title.startsWith("Dates/")) {
        // Design.md P9: the date stories show November 2026 with today on 27 November, so the clock is fixed before
        // the page loads. Timers keep running, so the stories still settle.
        await page.clock.setFixedTime(new Date("2026-11-27T12:00:00"));
      }
      await page.goto(
        `/iframe.html?id=${story.id}&globals=theme:${theme}&viewMode=story`,
      );
      await page.waitForSelector('html[data-story-ready="true"]', {
        timeout: 20_000,
      });
      // The fonts come from Google Fonts (packages/tokens fonts.css). A font file that arrives after the first paint
      // renders with the fallback face, so the page waits for the network to settle before the fonts are ready.
      await page.waitForLoadState("networkidle");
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
        // The mark wins over a button that comes earlier in the page (an or() locator takes the first match in
        // document order, which hovered a row's own button instead of the marked row).
        const marked = page.locator("#storybook-root [data-pointer-target]");
        const target =
          (await marked.count()) > 0
            ? marked.first()
            : page.locator("#storybook-root :is(button, a)").first();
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
        // The hover must be on the story's target itself (or on a row or cell that contains or is the target), not on
        // some other element that happens to be hovered. The screenshot waits two animation frames after that.
        await expect
          .poll(() =>
            target.evaluate(
              (el) =>
                !!(
                  el.closest("[data-hovered]") ||
                  el.querySelector("[data-hovered]")
                ),
            ),
          )
          .toBe(true);
        await page.evaluate(
          () =>
            new Promise<void>((resolve) =>
              requestAnimationFrame(() =>
                requestAnimationFrame(() => resolve()),
              ),
            ),
        );
      }
      if (story.tags?.includes("drag-indicator")) {
        // React Aria shows the insertion line only for a drag it receives as pointer events, so the pointer drags the
        // first row over the top edge of the second (the start edge of the second card in a grid layout) and holds
        // the drag for the screenshot.
        const rows = page.locator('#storybook-root [role="row"]');
        const first = await rows.nth(0).boundingBox();
        const second = await rows.nth(1).boundingBox();
        if (!first || !second)
          throw new Error("drag story rows are not rendered");
        await page.mouse.move(first.x + 200, first.y + first.height / 2);
        await page.mouse.down();
        await page.mouse.move(first.x + 200, first.y + first.height / 2 + 10, {
          steps: 5,
        });
        const isGrid =
          (await page
            .locator("#storybook-root .psmc-ui-grid-list--grid")
            .count()) > 0;
        await page.mouse.move(
          isGrid ? second.x + 3 : second.x + 200,
          second.y + 3,
          { steps: 10 },
        );
        await expect
          .poll(() =>
            page
              .locator(
                "#storybook-root .psmc-ui-drop-indicator[data-drop-target]",
              )
              .count(),
          )
          .toBe(1);
      }
      // Foundations pages are generated documentation up to 4,000px tall, mostly monospace text, where
      // Chromium's rasterisation wobbles by a few pixels per glyph (118 scattered pixels seen). Their
      // content is checked by the data tests, so they get a wider margin. Component stories keep the
      // strict config default (10 pixels).
      const isFoundations = story.id.startsWith("foundations-");
      // Spinners and the indeterminate ProgressBar are infinite CSS animations. Playwright cancels them to their
      // initial state, but a screenshot can still catch a frame of the earlier run, so every animation is pinned at
      // rest here. The reduced-motion check in the collection specs still reads the real animation rules.
      await page.addStyleTag({
        content: "*, *::before, *::after { animation: none !important; }",
      });
      await expect(page).toHaveScreenshot(`${story.id}-${theme}.png`, {
        fullPage: true,
        ...(isFoundations ? { maxDiffPixels: 500 } : {}),
      });
    });
  }
}
