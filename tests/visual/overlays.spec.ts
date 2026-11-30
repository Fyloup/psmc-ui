import { expect, test } from "@playwright/test";

// Overlay behaviour that needs a real layout engine (task 6.3): a popover whose trigger sits on the
// bottom edge of the viewport opens above it, 6px away (--psmc-ui-popover-offset).

test("a popover flips above its trigger near the bottom edge, offset by the popover offset token", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=overlays-popover--flip&globals=theme:light&viewMode=story",
  );
  await page.waitForSelector('html[data-story-ready="true"]', {
    timeout: 20_000,
  });
  await page.evaluate(() => document.fonts.ready);

  const trigger = page.getByRole("button", { name: "Availability" });
  await trigger.click();

  const popover = page.locator(".psmc-ui-popover");
  await expect(popover).toBeVisible();
  await expect(popover).toHaveAttribute("data-placement", /^top/);

  const offset = await page.evaluate(() =>
    Number.parseFloat(
      getComputedStyle(document.documentElement)
        .getPropertyValue("--psmc-ui-popover-offset")
        .trim(),
    ),
  );
  const triggerBox = await trigger.boundingBox();
  const popoverBox = await popover.boundingBox();
  if (!triggerBox || !popoverBox) throw new Error("no bounding boxes");
  const gap = triggerBox.y - (popoverBox.y + popoverBox.height);
  expect(gap).toBeCloseTo(offset, 0);
});
