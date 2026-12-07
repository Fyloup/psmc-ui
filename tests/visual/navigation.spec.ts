import { expect, test } from "@playwright/test";

// Navigation behaviour that needs computed styles (openspec task 5.3): the Disclosure icon turns with a transition
// normally, and without one under prefers-reduced-motion (the reduced-motion default of this suite is "reduce").

const STORY =
  "/iframe.html?id=navigation-disclosure--expanded&globals=theme:light&viewMode=story";

async function transitionOfDisclosureIcon(
  page: import("@playwright/test").Page,
) {
  await page.goto(STORY);
  await page.waitForSelector('html[data-story-ready="true"]', {
    timeout: 20_000,
  });
  return page.evaluate(() => {
    const icon = document.querySelector(".psmc-ui-disclosure__icon");
    if (!icon) throw new Error("no Disclosure icon");
    return getComputedStyle(icon).transitionDuration;
  });
}

test("a Disclosure icon does not transition under reduced motion", async ({
  page,
}) => {
  expect(await transitionOfDisclosureIcon(page)).toBe("0s");
});

test.describe("Disclosure without reduced motion", () => {
  test.use({ reducedMotion: "no-preference" });

  test("a Disclosure icon turns with a transition when motion is allowed", async ({
    page,
  }) => {
    expect(await transitionOfDisclosureIcon(page)).toBe("0.2s");
  });
});
