import type { ContrastPair } from "../shared/contrast.ts";

export const contrastPairs: ContrastPair[] = [
  { fg: "ink-subtle", bg: "surface-raised", kind: "text", component: "Table" },
  { fg: "ink", bg: "surface-raised", kind: "text", component: "Table" },
  { fg: "ink-muted", bg: "brand-soft", kind: "text", component: "Table" },
  { fg: "ink", bg: "brand-soft", kind: "text", component: "Table" },
  { fg: "ink", bg: "surface", kind: "text", component: "Table" },
  {
    fg: "brand-strong",
    bg: "surface-raised",
    kind: "non-text",
    component: "Table",
  },
];
