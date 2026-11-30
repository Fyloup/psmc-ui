import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { defineConfig } from "vite";

// Every component folder's index.ts is a build entry. Rollup drops a module that only re-exports
// (the index files) when it is not an entry, and the ./<component> subpath exports would then point
// at files that do not exist.
export function componentEntries(srcDir: string): Record<string, string> {
  const entries: Record<string, string> = {};
  for (const folder of readdirSync(srcDir)) {
    const index = join(srcDir, folder, "index.ts");
    if (/^[A-Z]/.test(folder) && existsSync(index)) {
      entries[`${folder}/index`] = index;
    }
  }
  return entries;
}

const srcDir = join(import.meta.dirname, "src");

// ESM library build with preserved modules (design.md D5). Every entry starts with 'use client'
// because React Aria imports client-only. Stylesheets are not imported from JS: scripts/build-css.ts
// writes dist/styles.css and the per-component stylesheets.
export default defineConfig({
  build: {
    target: "es2022",
    outDir: "dist",
    emptyOutDir: true,
    minify: false,
    lib: {
      entry: { index: join(srcDir, "index.ts"), ...componentEntries(srcDir) },
      formats: ["es"],
    },
    rollupOptions: {
      external: [
        /^react($|\/)/,
        /^react-dom($|\/)/,
        /^react-aria/,
        /^@fyloup\//,
        "client-only",
      ],
      output: {
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
        banner: "'use client';",
      },
    },
  },
});
