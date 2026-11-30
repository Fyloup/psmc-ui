import { version } from "react";
import { describe, expect, it } from "vitest";

describe("React version under test (design.md D16)", () => {
  it("runs React 19 only", () => {
    expect(version).toBe("19.3.1");
  });
});
