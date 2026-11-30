import { defineConfig, devices } from "@playwright/test";

// Visual regression over every Storybook story in both themes (quality-gates spec, design.md D11, D12).
// Baselines are only generated in the pinned Playwright container (tests/visual/docker.sh).
export default defineConfig({
  testDir: ".",
  testMatch: /(stories|overlays|forms)\.spec\.ts/,
  fullyParallel: true,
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
  },
  expect: {
    toHaveScreenshot: {
      animations: "disabled",
      maxDiffPixelRatio: 0.001,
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
