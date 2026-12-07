import { expect, test } from "@playwright/test";

// Actions behaviour that needs a real layout engine (openspec task 2.2): the vertical Separator inside a
// Toolbar is the 24px separator-vertical token high, and it sits centred in the toolbar pill.

test("a vertical separator inside a Toolbar is 24px high", async ({ page }) => {
  await page.goto(
    "/iframe.html?id=actions-toolbar--default&globals=theme:light&viewMode=story",
  );
  await page.waitForSelector('html[data-story-ready="true"]', {
    timeout: 20_000,
  });
  await page.evaluate(() => document.fonts.ready);

  const separator = page
    .locator('[role="toolbar"] .psmc-ui-separator[aria-orientation="vertical"]')
    .first();
  await expect(separator).toBeVisible();
  const box = await separator.boundingBox();
  if (!box) throw new Error("no bounding box for the separator");
  expect(box.height).toBe(24);
  expect(box.width).toBe(1);
});
