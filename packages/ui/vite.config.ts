import { defineConfig } from "vite";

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
      entry: "src/index.ts",
      formats: ["es"],
    },
    rollupOptions: {
      external: [
        /^react($|\/)/,
        /^react-dom($|\/)/,
        /^react-aria/,
        /^@<owner>\//,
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
