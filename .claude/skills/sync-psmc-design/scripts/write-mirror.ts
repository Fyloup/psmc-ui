// Writes the design/psmc/ mirror from a folder of files saved by the Artifact tool.
//
// Usage (run from the repository root with bun):
//   bun .claude/skills/sync-psmc-design/scripts/write-mirror.ts \
//     --from <folder with project/ and <blob>.svg files> \
//     --version <artifact version> --date <YYYY-MM-DD>
//
// It copies every project/ file to design/psmc/<path without project/>, copies the
// icon and logo assets listed in project/design-system.json to
// design/psmc/assets/<Group>/<name>, deletes mirrored files that no longer exist
// upstream, and rewrites design/psmc/SOURCE.json with a SHA-256 per file.
// tokens.css is not published by the artifact (it is generated upstream), so it is
// kept as it is and listed in the manifest like any other mirrored file.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";

const ARTIFACT_URL = "https://claude.ai/artifact/2YAkmuQkhdMtxemUEBUg28";
const PRESERVED = new Set(["tokens.css"]);
const MIRROR = join(process.cwd(), "design", "psmc");

function arg(name: string): string {
  const i = process.argv.indexOf(`--${name}`);
  if (i < 0 || !process.argv[i + 1]) throw new Error(`missing --${name}`);
  return process.argv[i + 1]!;
}

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function sha256(file: string): string {
  return createHash("sha256").update(readFileSync(file)).digest("hex");
}

const from = arg("from");
const version = arg("version");
const date = arg("date");
const projectDir = join(from, "project");
if (!existsSync(projectDir)) throw new Error(`no project/ folder in ${from}`);

const planned = new Map<string, string>(); // mirror path -> source file

for (const src of walk(projectDir)) {
  planned.set(relative(projectDir, src).split("\\").join("/"), src);
}

const index = JSON.parse(readFileSync(join(projectDir, "design-system.json"), "utf8")) as {
  assetGroups: Record<string, { files: Record<string, { blob: string; name: string; size: number }> }>;
};
for (const [group, { files }] of Object.entries(index.assetGroups)) {
  for (const file of Object.values(files)) {
    const src = join(from, `${file.blob}.svg`);
    if (!existsSync(src)) throw new Error(`asset ${file.name} (${file.blob}) not found in ${from}`);
    const size = statSync(src).size;
    if (size !== file.size) throw new Error(`asset ${file.name} is ${size} bytes, index says ${file.size}`);
    planned.set(`assets/${group}/${file.name}`, src);
  }
}

// Copy, then remove what is no longer upstream.
const before = new Map<string, string>();
if (existsSync(join(MIRROR, "SOURCE.json"))) {
  const prev = JSON.parse(readFileSync(join(MIRROR, "SOURCE.json"), "utf8")) as { files: Record<string, string> };
  for (const [k, v] of Object.entries(prev.files)) before.set(k, v);
}

for (const [mirrorPath, src] of planned) {
  const dest = join(MIRROR, mirrorPath);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(src, dest);
}

const existing = existsSync(MIRROR)
  ? walk(MIRROR).map((f) => relative(MIRROR, f).split("\\").join("/"))
  : [];
const removed: string[] = [];
for (const rel of existing) {
  if (rel === "SOURCE.json" || PRESERVED.has(rel) || planned.has(rel)) continue;
  rmSync(join(MIRROR, rel));
  removed.push(rel);
}

// Manifest: hash of every mirrored file except SOURCE.json itself.
const files: Record<string, string> = {};
for (const rel of walk(MIRROR).map((f) => relative(MIRROR, f).split("\\").join("/")).sort()) {
  if (rel === "SOURCE.json") continue;
  files[rel] = sha256(join(MIRROR, rel));
}
const manifest = {
  source: { url: ARTIFACT_URL, artifactVersion: version, syncedAt: date },
  note: "Read-only mirror of the PSMC Claude Design system. Do not edit by hand; sync with .claude/skills/sync-psmc-design.",
  files,
};
writeFileSync(join(MIRROR, "SOURCE.json"), JSON.stringify(manifest, null, 2) + "\n");

const added = Object.keys(files).filter((k) => !before.has(k));
const changed = Object.keys(files).filter((k) => before.has(k) && before.get(k) !== files[k]);
console.log(JSON.stringify({ files: Object.keys(files).length, added, changed, removed }, null, 2));
