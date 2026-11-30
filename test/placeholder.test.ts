import { describe, expect, it } from "vitest";

describe("test harness", () => {
  it("runs under Vitest with a DOM", () => {
    expect(typeof document).toBe("object");
    expect(document.createElement("div").tagName).toBe("DIV");
  });
});
