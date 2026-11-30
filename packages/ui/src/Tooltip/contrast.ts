import type { ContrastPair } from "../shared/contrast.ts";

// The tooltip is ink with surface text in both themes (the inversion comes from the tokens).
export const contrastPairs: ContrastPair[] = [
  { fg: "surface", bg: "ink", kind: "text", component: "Tooltip text" },
];
