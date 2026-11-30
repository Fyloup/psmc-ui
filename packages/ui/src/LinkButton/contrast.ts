import type { ContrastPair } from "../shared/contrast.ts";

export const contrastPairs: ContrastPair[] = [
  {
    fg: "on-brand",
    bg: "brand",
    kind: "text",
    component: "LinkButton primary",
  },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "text",
    component: "LinkButton tertiary",
  },
];
