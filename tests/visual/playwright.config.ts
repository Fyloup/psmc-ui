import { defineConfig, devices } from "@playwright/test";

// Visual regression over every Storybook story in both themes (quality-gates spec, design.md D11, D12).
// Baselines are only generated in the pinned Playwright container (tests/visual/docker.sh).
export default defineConfig({
  testDir: ".",
  testMatch:
    /(stories|overlays|forms|actions|status|navigation|collections)\.spec\.ts/,
  // One worker: with parallel Chromium instances the glyph rasterisation of the same page differed by a few pixels
  // between runs (design.md P9), so the suite runs in one browser to keep every baseline reproducible.
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ["list"],
    ["html", { open: "never", outputFolder: "test-results/report" }],
  ],
  outputDir: "test-results/output",
  use: {
    baseURL: process.env.STORYBOOK_URL ?? "http://localhost:6006",
    colorScheme: "light",
    reducedMotion: "reduce",
    // Deterministic text rasterisation: without these flags Chromium's glyph anti-aliasing drifts by about 20 pixels
    // between runs, above the 10 pixel tolerance below (design.md P9).
    launchOptions: {
      args: [
        "--font-render-hinting=none",
        "--disable-lcd-text",
        "--disable-gpu",
        "--force-color-profile=srgb",
      ],
    },
  },
  expect: {
    toHaveScreenshot: {
      animations: "disabled",
      // Strict: baselines are rendered only in the pinned Docker image. A ratio tolerance (0.1% of
      // 1280x800 is 1,024 pixels) let a missing icon or a text colour change pass, so the tolerance is
      // 10 pixels with a tight per-pixel colour threshold. The 10 pixels absorb Chromium's rare 2 to 3
      // pixel anti-aliasing wobble; a missing icon or a colour change differs by far more.
      maxDiffPixels: 10,
      threshold: 0.05,
    },
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
      },
    },
  ],
  webServer: process.env.STORYBOOK_URL
    ? undefined
    : {
        command: `bun ${import.meta.dirname}/serve.ts`,
        url: "http://localhost:6006/iframe.html",
        cwd: import.meta.dirname,
        reuseExistingServer: !process.env.CI,
        timeout: 30_000,
      },
});
