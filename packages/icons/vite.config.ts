import { defineConfig } from "vite";

// ESM library build. lucide-react and React stay external so consumers bundle only what they import.
export default defineConfig({
  build: {
    target: "es2022",
    outDir: "dist",
    emptyOutDir: true,
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: () => "index.js",
    },
    rollupOptions: {
      external: [/^react(\/.*)?$/, "lucide-react"],
    },
  },
});
