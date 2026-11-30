import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the RadioGroup and Radio use beyond the shared field pairs (design.md D15). Disabled radios are
// exempt and not declared.
export const contrastPairs: ContrastPair[] = [
  { fg: "ink", bg: "surface", kind: "text", component: "Radio label" },
  {
    fg: "brand",
    bg: "surface-raised",
    kind: "non-text",
    component: "Radio selected dot and circle",
  },
];
