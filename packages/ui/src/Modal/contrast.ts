import type { ContrastPair } from "../shared/contrast.ts";

// The scrim is not a text background and is not checked (design.md D15).
export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink",
    bg: "surface-raised",
    kind: "large-text",
    component: "Modal title",
  },
  {
    fg: "ink-muted",
    bg: "surface-raised",
    kind: "text",
    component: "Modal body",
  },
  {
    fg: "brand-strong",
    bg: "surface-raised",
    kind: "non-text",
    component: "Modal close icon",
  },
];
