import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the Disclosure uses (design.md D15). The trigger title is ink on the page surface, the plus icon is
// brand-strong (non-text), and the panel text is ink-muted. The focus ring is brand-strong on the surface.
export const contrastPairs: ContrastPair[] = [
  { fg: "ink", bg: "surface", kind: "text", component: "Disclosure title" },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "non-text",
    component: "Disclosure plus icon",
  },
  {
    fg: "ink-muted",
    bg: "surface",
    kind: "text",
    component: "Disclosure panel text",
  },
];
