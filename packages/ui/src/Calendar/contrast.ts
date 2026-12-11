import type { ContrastPair } from "../shared/contrast.ts";

export const contrastPairs: ContrastPair[] = [
  { fg: "ink", bg: "surface-raised", kind: "text", component: "Calendar" },
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "text",
    component: "Calendar",
  },
  { fg: "on-brand", bg: "brand", kind: "text", component: "Calendar" },
  { fg: "ink", bg: "brand-soft", kind: "text", component: "Calendar" },
  {
    fg: "brand-strong",
    bg: "surface-raised",
    kind: "text",
    component: "Calendar",
  },
  { fg: "brand-strong", bg: "brand-soft", kind: "text", component: "Calendar" },
];
