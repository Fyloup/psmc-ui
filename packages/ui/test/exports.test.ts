import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import * as ariaHooks from "react-aria";
import * as rac from "react-aria-components";
import { describe, expect, it } from "vitest";
import * as ui from "../src/index.ts";
import { componentEntries } from "../vite.config.ts";

describe("utility re-exports (4.4)", () => {
  it("re-exports the React Aria references, not copies", () => {
    expect(ui.FocusRing).toBe(ariaHooks.FocusRing);
    expect(ui.FocusScope).toBe(ariaHooks.FocusScope);
    expect(ui.VisuallyHidden).toBe(rac.VisuallyHidden);
    expect(ui.I18nProvider).toBe(rac.I18nProvider);
    expect(ui.Virtualizer).toBe(rac.Virtualizer);
    expect(ui.Group).toBe(rac.Group);
  });

  it("re-exports the collection helpers unchanged (design.md P7)", () => {
    expect(ui.useDragAndDrop).toBe(rac.useDragAndDrop);
    expect(ui.useListData).toBe(rac.useListData);
    expect(ui.useTreeData).toBe(rac.useTreeData);
    expect(ui.useAsyncList).toBe(rac.useAsyncList);
  });

  it("lists styles.css imports in the required order", () => {
    const css = readFileSync(
      join(import.meta.dirname, "..", "src", "styles.css"),
      "utf8",
    );
    const imports = [...css.matchAll(/^@import "([^"]+)";/gm)].map(
      (m) => m[1]!,
    );
    const order = [
      "fonts.css",
      "tokens.css",
      "typography.css",
      "grid.css",
      "icons.css",
    ];
    const indexes = order.map((name) =>
      imports.findIndex((i) => i.endsWith(name)),
    );
    expect(indexes.every((i) => i >= 0)).toBe(true);
    expect([...indexes].sort((a, b) => a - b)).toEqual(indexes);
  });

  it("does not re-export PortalProvider (overlays portal to document.body)", () => {
    expect("PortalProvider" in ui).toBe(false);
  });

  it("builds an entry module for every component folder (subpath imports need dist/<Name>/index.js)", () => {
    const srcDir = join(import.meta.dirname, "..", "src");
    const folders = readdirSync(srcDir).filter((e) => /^[A-Z]/.test(e));
    expect(Object.keys(componentEntries(srcDir)).sort()).toEqual(
      folders.map((folder) => `${folder}/index`).sort(),
    );
  });

  it("maps one entry and one stylesheet per component folder in package.json", () => {
    const pkg = JSON.parse(
      readFileSync(join(import.meta.dirname, "..", "package.json"), "utf8"),
    );
    const folders = readdirSync(join(import.meta.dirname, "..", "src")).filter(
      (e) => /^[A-Z]/.test(e),
    );
    for (const folder of folders) {
      const kebab = folder.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
      expect(pkg.exports[`./${kebab}`]?.import).toBe(
        `./dist/${folder}/index.js`,
      );
      expect(pkg.exports[`./${kebab}.css`]).toBe(`./dist/${kebab}.css`);
    }
    expect(pkg.exports["./styles.css"]).toBe("./dist/styles.css");
  });
});
