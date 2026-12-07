import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the Meter uses (design.md D15). Each tone's fill is a non-text graphic declared against the surface, as the
// Slider fill is: the fill is as tall as the track, so its edges sit on the surface, and the value text also carries
// the information. The value text is ink, and danger text when the tone is danger. The label is shared with the field
// family.
export const contrastPairs: ContrastPair[] = [
  {
    fg: "brand",
    bg: "surface",
    kind: "non-text",
    component: "Meter brand fill",
  },
  {
    fg: "success",
    bg: "surface",
    kind: "non-text",
    component: "Meter success fill",
  },
  {
    fg: "warning",
    bg: "surface",
    kind: "non-text",
    component: "Meter warning fill",
  },
  {
    fg: "danger",
    bg: "surface",
    kind: "non-text",
    component: "Meter danger fill",
  },
  { fg: "ink", bg: "surface", kind: "text", component: "Meter value text" },
  {
    fg: "danger",
    bg: "surface",
    kind: "text",
    component: "Meter danger value text",
  },
];
