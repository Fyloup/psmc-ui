import type { ContrastPair } from "../shared/contrast.ts";

export const contrastPairs: ContrastPair[] = [
  { fg: "ink", bg: "surface-raised", kind: "text", component: "Tree" },
  { fg: "ink", bg: "surface", kind: "text", component: "Tree" },
  { fg: "ink", bg: "brand-soft", kind: "text", component: "Tree" },
  { fg: "ink-subtle", bg: "surface-raised", kind: "text", component: "Tree" },
  {
    fg: "brand-strong",
    bg: "surface-raised",
    kind: "non-text",
    component: "Tree",
  },
];
