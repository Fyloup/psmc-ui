import type { ContrastPair } from "../shared/contrast.ts";

export const contrastPairs: ContrastPair[] = [
  { fg: "ink", bg: "surface-raised", kind: "text", component: "Card title" },
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "text",
    component: "Card meta",
  },
  {
    fg: "ink-muted",
    bg: "surface-raised",
    kind: "text",
    component: "Card points",
  },
];
