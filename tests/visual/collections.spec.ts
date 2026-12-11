import { expect, test } from "./fixtures.ts";

// Computed-style checks for the collections that jsdom cannot resolve (CSS is not applied there).
const READY = 'html[data-story-ready="true"]';

function storyUrl(id: string): string {
  return `/iframe.html?id=${id}&globals=theme:light&viewMode=story`;
}

test.describe("Tree chevron under reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("has no transition when the system asks for reduced motion", async ({
    page,
  }) => {
    await page.goto(storyUrl("collections-tree--default"));
    await page.waitForSelector(READY, { timeout: 20_000 });
    const chevron = page.locator(".psmc-ui-tree-item__chevron").first();
    const transition = await chevron.evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        property: style.transitionProperty,
        duration: style.transitionDuration,
      };
    });
    expect(transition.property).toBe("none");
  });

  test("turns the chevron with a transition when motion is allowed", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(storyUrl("collections-tree--default"));
    await page.waitForSelector(READY, { timeout: 20_000 });
    const chevron = page.locator(".psmc-ui-tree-item__chevron").first();
    const transition = await chevron.evaluate(
      (el) => getComputedStyle(el).transitionProperty,
    );
    expect(transition).toContain("transform");
  });
});

test("a Table column widens with the arrow keys once its resizer is in edit mode", async ({
  page,
}) => {
  await page.goto(storyUrl("collections-table--resizable"));
  await page.waitForSelector(READY, { timeout: 20_000 });
  const header = page.getByRole("columnheader", { name: /Project/ });
  const before = await header.evaluate(
    (el) => el.getBoundingClientRect().width,
  );
  // React Aria: Tab reaches the resizer, Enter starts resizing, the arrows resize, Enter ends it.
  const resizer = page.getByRole("slider", { name: "Resize project" });
  await page.getByRole("columnheader", { name: /Project/ }).click();
  for (
    let press = 0;
    press < 3 &&
    !(await resizer.evaluate((el) => el === document.activeElement));
    press++
  ) {
    await page.keyboard.press("Tab");
  }
  await expect(resizer).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  const after = await header.evaluate((el) => el.getBoundingClientRect().width);
  expect(after).toBeGreaterThan(before);
});

test("a GridList grid layout moves focus down a row with the down arrow", async ({
  page,
}) => {
  await page.goto(storyUrl("collections-gridlist--grid-layout"));
  await page.waitForSelector(READY, { timeout: 20_000 });
  await page.getByText("Design system").click();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("row", { name: /Mobile app/ })).toBeFocused();
});

test("Tree row actions are clipped until the row is hovered", async ({
  page,
}) => {
  await page.goto(storyUrl("collections-tree--with-actions"));
  await page.waitForSelector(READY, { timeout: 20_000 });
  const row = page.locator(".psmc-ui-tree-item", { hasText: "bundle.css" });
  const actions = row.locator(".psmc-ui-tree-item__actions");
  const clip = () => actions.evaluate((el) => getComputedStyle(el).clipPath);
  expect(await clip()).not.toBe("none");
  await row.hover();
  expect(await clip()).toBe("none");
});
