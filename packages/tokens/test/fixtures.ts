import {
  cpSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

// Vitest runs from the repository root (bun run test), so the root is the working directory.
export const REPO = resolve(process.cwd());
export const REFERENCE_TOKENS = join(REPO, "design", "psmc", "tokens.json");
export const REFERENCE_CSS = join(REPO, "design", "psmc", "tokens.css");

const created: string[] = [];

export function tempDir(): string {
  const dir = mkdtempSync(join(tmpdir(), "psmc-tokens-"));
  created.push(dir);
  return dir;
}

export function cleanupTempDirs(): void {
  for (const dir of created.splice(0))
    rmSync(dir, { recursive: true, force: true });
}

// Writes a modified copy of the reference tokens.json into a temp dir and returns its path.
export function tokensFixture(mutate: (json: any) => void): string {
  const dir = tempDir();
  const json = JSON.parse(readFileSync(REFERENCE_TOKENS, "utf8"));
  mutate(json);
  const file = join(dir, "tokens.json");
  writeFileSync(file, JSON.stringify(json, null, 2));
  return file;
}

export function copyReferenceTo(dir: string): string {
  cpSync(REFERENCE_TOKENS, join(dir, "tokens.json"));
  return join(dir, "tokens.json");
}
