// A foreground/background token pair a component declares for the contrast test (design.md D15).
// The tokens package reads these declarations (packages/tokens/test/contrast.test.ts).
export type ContrastKind = "text" | "large-text" | "non-text";

export interface ContrastPair {
  fg: string;
  bg: string;
  kind: ContrastKind;
  component?: string;
}
