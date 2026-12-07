import { expect, test } from "@playwright/test";

// Status behaviour that needs computed styles (openspec task 6.1): the indeterminate ProgressBar moves more
// slowly under prefers-reduced-motion than otherwise, so it keeps showing activity (design.md P7).

const STORY =
  "/iframe.html?id=status-progressbar--indeterminate&globals=theme:light&viewMode=story";

async function animationDurationOfSegment(
  page: import("@playwright/test").Page,
) {
  await page.goto(STORY);
  await page.waitForSelector('html[data-story-ready="true"]', {
    timeout: 20_000,
  });
  return page.evaluate(() => {
    const segment = document.querySelector(
      ".psmc-ui-progress-bar__fill--indeterminate",
    );
    if (!segment) throw new Error("no indeterminate segment");
    return Number.parseFloat(getComputedStyle(segment).animationDuration);
  });
}

test("the indeterminate ProgressBar moves more slowly under reduced motion", async ({
  page,
}) => {
  const reduced = await animationDurationOfSegment(page);
  expect(reduced).toBe(4);
});

test.describe("ProgressBar without reduced motion", () => {
  test.use({ reducedMotion: "no-preference" });

  test("the indeterminate ProgressBar moves at its normal speed", async ({
    page,
  }) => {
    const normal = await animationDurationOfSegment(page);
    expect(normal).toBe(1.4);
  });
});

// Toast card (openspec task 6.3): a danger toast keeps the same line border as an info toast. Only its icon takes
// the danger colour (design.md P6).
test("a danger Toast keeps the line border of an info Toast", async ({
  page,
}) => {
  async function borderColor(story: string) {
    await page.goto(
      `/iframe.html?id=${story}&globals=theme:light&viewMode=story`,
    );
    await page.waitForSelector('html[data-story-ready="true"]', {
      timeout: 20_000,
    });
    return page.evaluate(() => {
      const card = document.querySelector(".psmc-ui-toast");
      if (!card) throw new Error("no toast");
      const probe = document.createElement("span");
      probe.style.color = "var(--psmc-ui-line)";
      document.body.append(probe);
      const line = getComputedStyle(probe).color;
      probe.remove();
      return { card: getComputedStyle(card).borderTopColor, line };
    });
  }
  const info = await borderColor("status-toast--info");
  const danger = await borderColor("status-toast--danger");
  expect(info.card).toBe(info.line);
  expect(danger.card).toBe(danger.line);
});
