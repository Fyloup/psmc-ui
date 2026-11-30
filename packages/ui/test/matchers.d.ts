// Matcher typings for the UI test suite (the runtime matchers are registered in test/setup.ts).
import "@testing-library/jest-dom/vitest";
import type { AxeMatchers } from "vitest-axe/matchers";

declare module "vitest" {
  interface Assertion<T = unknown> extends AxeMatchers {}
  interface AsymmetricMatchersContaining extends AxeMatchers {}
}
