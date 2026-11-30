import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// The suite runs once, against React 19 (design.md D16). There are no React 18 aliases.
export default defineConfig({
  test: {
    environment: "jsdom",
    globals: false,
    setupFiles: [fileURLToPath(new URL("./test/setup.ts", import.meta.url))],
    include: [
      "packages/**/*.test.{ts,tsx}",
      "apps/**/*.test.{ts,tsx}",
      "examples/**/*.test.{ts,tsx}",
      "test/**/*.test.{ts,tsx}",
      "design/**/*.test.{ts,tsx}",
      "agent/**/*.test.{ts,tsx}",
    ],
    exclude: [
      "**/node_modules/**",
      "**/dist/**",
      "**/storybook-static/**",
      "tests/visual/**",
    ],
    passWithNoTests: false,
  },
});
