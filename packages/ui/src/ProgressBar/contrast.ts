import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the ProgressBar uses (design.md D15). The label and the value are text on the surface. The brand fill is a
// non-text graphic declared against the surface, as the Slider fill is: the fill is as tall as the track, so its
// edges sit on the surface, and the value text also carries the information.
export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink",
    bg: "surface",
    kind: "text",
    component: "ProgressBar value text",
  },
  {
    fg: "brand",
    bg: "surface",
    kind: "non-text",
    component: "ProgressBar fill",
  },
];
