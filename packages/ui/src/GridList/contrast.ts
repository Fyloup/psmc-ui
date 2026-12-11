import type { ContrastPair } from "../shared/contrast.ts";

export const contrastPairs: ContrastPair[] = [
  { fg: "ink", bg: "surface-raised", kind: "text", component: "GridList" },
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "text",
    component: "GridList",
  },
  { fg: "ink", bg: "brand-soft", kind: "text", component: "GridList" },
  { fg: "ink-subtle", bg: "brand-soft", kind: "text", component: "GridList" },
  { fg: "ink", bg: "surface", kind: "text", component: "GridList" },
  {
    fg: "brand-strong",
    bg: "surface-raised",
    kind: "non-text",
    component: "GridList",
  },
];
