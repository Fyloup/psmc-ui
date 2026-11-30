import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, expect } from "vitest";
import * as matchers from "vitest-axe/matchers";

expect.extend(matchers);

// Globals are off, so Testing Library's automatic cleanup is registered here.
afterEach(() => {
  cleanup();
});
