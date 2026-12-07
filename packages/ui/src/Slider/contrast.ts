import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the Slider uses (design.md D15). The rail, the fill and the thumb ring are non-text graphics on the
// surface. The value output is body text on the surface, and the label uses the shared field pairs. Disabled
// sliders are exempt and not declared.
export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink",
    bg: "surface",
    kind: "text",
    component: "Slider value output",
  },
  {
    fg: "brand",
    bg: "surface-raised",
    kind: "non-text",
    component: "Slider thumb ring",
  },
  {
    fg: "brand",
    bg: "surface",
    kind: "non-text",
    component: "Slider fill",
  },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "non-text",
    component: "Slider thumb focus ring",
  },
];
