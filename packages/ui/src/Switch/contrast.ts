import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the Switch uses (design.md D15). The thumb and the on track are non-text parts that must reach
// 3:1 against the surface they sit on. Disabled switches are exempt and not declared.
export const contrastPairs: ContrastPair[] = [
  { fg: "ink", bg: "surface", kind: "text", component: "Switch label" },
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "non-text",
    component: "Switch off thumb",
  },
  {
    fg: "on-brand",
    bg: "brand",
    kind: "non-text",
    component: "Switch on thumb",
  },
  {
    fg: "brand",
    bg: "surface",
    kind: "non-text",
    component: "Switch on track",
  },
];
