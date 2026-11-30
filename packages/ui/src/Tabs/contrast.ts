import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the Tabs use (design.md D15). The labels and the panel sit on the grid background (surface), and
// the active underline and the focus ring are non-text. Disabled tabs (line-strong) are exempt.
export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink",
    bg: "surface",
    kind: "text",
    component: "Tab selected and hovered label",
  },
  { fg: "ink-subtle", bg: "surface", kind: "text", component: "Tab label" },
  { fg: "ink-muted", bg: "surface", kind: "text", component: "Tab panel text" },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "non-text",
    component: "Tab active underline and focus ring",
  },
];
