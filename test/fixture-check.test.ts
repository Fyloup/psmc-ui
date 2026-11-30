import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

describe("axe matcher", () => {
  it("reports no violations on an empty document", async () => {
    const host = document.createElement("main");
    host.innerHTML = "<p>Hello</p>";
    document.body.appendChild(host);
    const results = await axe(host);
    expect(results).toHaveNoViolations();
    host.remove();
  });
});
