import type { ContrastPair } from "../shared/contrast.ts";

export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink",
    bg: "surface-raised",
    kind: "text",
    component: "Popover title",
  },
  {
    fg: "ink-muted",
    bg: "surface-raised",
    kind: "text",
    component: "Popover text",
  },
  {
    fg: "brand-strong",
    bg: "surface-raised",
    kind: "text",
    component: "Popover action",
  },
];
