// Writes src/index.ts from the lucide-react icon components (see lib.ts for the filter).
//
//   bun packages/icons/scripts/generate-exports.ts
//
// lucide-react also exports a base component (Icon), a network-loaded DynamicIcon, helpers and
// data. The PSMC icon set must not export those (design.md D0b, icons spec).

import { writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { iconNames, render } from "./lib.ts";

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const out = join(
    resolve(fileURLToPath(import.meta.url), "..", ".."),
    "src",
    "index.ts",
  );
  const names = iconNames();
  writeFileSync(out, render(names));
  console.log(`icons: ${names.length} exports written to ${out}`);
}
