import { expect, test } from "@playwright/test";

// Computed-style checks for the form components that jsdom cannot resolve (CSS is not applied there).
// The stories are the same static builds the visual suite screenshots (design.md D11, D12).
const READY = 'html[data-story-ready="true"]';

function storyUrl(id: string): string {
  return `/iframe.html?id=${id}&globals=theme:light&viewMode=story`;
}

test.describe("Switch thumb under reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("has no transition when the system asks for reduced motion", async ({
    page,
  }) => {
    await page.goto(storyUrl("forms-switch--on"));
    await page.waitForSelector(READY, { timeout: 20_000 });
    const thumb = page.locator(".psmc-ui-switch__thumb");
    const transition = await thumb.evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        property: style.transitionProperty,
        duration: style.transitionDuration,
      };
    });
    expect(transition.property).toBe("none");
  });

  test("moves the thumb with a transition when motion is allowed", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(storyUrl("forms-switch--on"));
    await page.waitForSelector(READY, { timeout: 20_000 });
    const thumb = page.locator(".psmc-ui-switch__thumb");
    const transition = await thumb.evaluate(
      (el) => getComputedStyle(el).transitionProperty,
    );
    expect(transition).toContain("transform");
  });
});

test("TextArea is at least 112px high and resizes vertically only", async ({
  page,
}) => {
  await page.goto(storyUrl("forms-textfield--reference"));
  await page.waitForSelector(READY, { timeout: 20_000 });
  const area = page.locator("textarea.psmc-ui-text-area").first();
  const style = await area.evaluate((el) => {
    const computed = getComputedStyle(el);
    return {
      resize: computed.resize,
      height: el.getBoundingClientRect().height,
      minHeight: computed.minHeight,
    };
  });
  expect(style.resize).toBe("vertical");
  expect(style.height).toBeGreaterThanOrEqual(112);
  expect(style.minHeight).toBe("112px");
});

test("the Checkbox focus ring surrounds the 20px box and not the row", async ({
  page,
}) => {
  await page.goto(storyUrl("forms-checkbox--focus"));
  await page.waitForSelector(READY, { timeout: 20_000 });
  const parts = await page.evaluate(() => {
    const row = document.querySelector(".psmc-ui-checkbox") as HTMLElement;
    const box = row.querySelector(".psmc-ui-checkbox__box") as HTMLElement;
    const rowStyle = getComputedStyle(row);
    const boxStyle = getComputedStyle(box);
    return {
      rowOutline: rowStyle.outlineStyle,
      boxOutline: boxStyle.outlineStyle,
      boxOutlineWidth: boxStyle.outlineWidth,
      boxWidth: box.getBoundingClientRect().width,
      boxHeight: box.getBoundingClientRect().height,
    };
  });
  expect(parts.rowOutline).toBe("none");
  expect(parts.boxOutline).toBe("solid");
  expect(parts.boxOutlineWidth).toBe("2px");
  expect(parts.boxWidth).toBe(20);
  expect(parts.boxHeight).toBe(20);
});

test("the horizontal RadioGroup puts its options in one row with space-6 between them", async ({
  page,
}) => {
  await page.goto(storyUrl("forms-radiogroup--horizontal"));
  await page.waitForSelector(READY, { timeout: 20_000 });
  const layout = await page.evaluate(() => {
    const options = document.querySelector(
      ".psmc-ui-radio-group__options",
    ) as HTMLElement;
    const rows = [...options.querySelectorAll(".psmc-ui-radio")].map(
      (el) => el.getBoundingClientRect().top,
    );
    return {
      direction: getComputedStyle(options).flexDirection,
      columnGap: getComputedStyle(options).columnGap,
      sameRow: new Set(rows.map((top) => Math.round(top))).size === 1,
    };
  });
  expect(layout.direction).toBe("row");
  expect(layout.columnGap).toBe("24px");
  expect(layout.sameRow).toBe(true);
});

// Slider hover (openspec task 3.3): a hovered thumb takes the slider-thumb-border-hover width, which React
// Aria reports through data-hovered on the thumb.
test("a hovered Slider thumb takes the slider-thumb-border-hover width", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=forms-slider--default&globals=theme:light&viewMode=story",
  );
  await page.waitForSelector('html[data-story-ready="true"]', {
    timeout: 20_000,
  });
  await page.evaluate(() => document.fonts.ready);

  const thumb = page.locator(".psmc-ui-slider__thumb").first();
  await thumb.hover();
  await expect(thumb).toHaveAttribute("data-hovered", "true");

  const widths = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const thumbEl = document.querySelector(".psmc-ui-slider__thumb");
    if (!thumbEl) throw new Error("no thumb");
    return {
      token: root.getPropertyValue("--psmc-ui-slider-thumb-border-hover"),
      border: getComputedStyle(thumbEl).borderTopWidth,
    };
  });
  expect(Number.parseFloat(widths.border)).toBe(
    Number.parseFloat(widths.token),
  );
});
