// Writes dist/styles.css and dist/<component>.css.
//
// styles.css lists its imports in order (src/styles.css). Package imports such as
// @<owner>/psmc-tokens/tokens.css are resolved through their exports map and inlined, so consumers
// import one stylesheet. Each component folder's <Name>.css is inlined into dist/<kebab-name>.css, so
// a component stylesheet may @import a shared file (for example shared/field/field.css). A file is
// inlined once per output, so a shared import repeated across the list appears only once.

import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "src");
const DIST = join(ROOT, "dist");
const require = createRequire(join(ROOT, "package.json"));

export function kebab(name: string): string {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

export function resolveImport(spec: string, fromDir: string): string {
  if (spec.startsWith(".")) return join(fromDir, spec);
  return require.resolve(spec);
}

export function inlineStylesheet(
  file: string,
  seen = new Set<string>(),
): string {
  if (seen.has(file)) return "";
  seen.add(file);
  const dir = dirname(file);
  const source = readFileSync(file, "utf8");
  return source.replace(
    /^@import\s+["']([^"']+)["'];?\s*$/gm,
    (_line, spec: string) => {
      const target = resolveImport(spec, dir);
      if (!existsSync(target))
        throw new Error(`styles.css: cannot find ${spec}`);
      return `/* ${spec} */\n${inlineStylesheet(target, seen)}`;
    },
  );
}

export function componentStylesheets(): { name: string; file: string }[] {
  return readdirSync(SRC)
    .filter((entry) => statSync(join(SRC, entry)).isDirectory())
    .map((folder) => ({
      name: folder,
      file: join(SRC, folder, `${folder}.css`),
    }))
    .filter((c) => existsSync(c.file));
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  mkdirSync(DIST, { recursive: true });
  writeFileSync(
    join(DIST, "styles.css"),
    inlineStylesheet(join(SRC, "styles.css")),
  );
  for (const { name, file } of componentStylesheets()) {
    writeFileSync(join(DIST, `${kebab(name)}.css`), inlineStylesheet(file));
  }
  console.log(
    `ui: styles.css and ${componentStylesheets().length} component stylesheets written to ${DIST}`,
  );
}
