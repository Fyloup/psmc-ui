import type { ContrastPair } from "../shared/contrast.ts";

// Icons and borders are non-text, so each needs 3:1. The label is the accessible name and the tooltip,
// so no text pair is declared for it. Disabled states are exempt (design.md D15).
export const contrastPairs: ContrastPair[] = [
  {
    fg: "on-brand",
    bg: "brand",
    kind: "non-text",
    component: "IconButton primary icon",
  },
  {
    fg: "on-brand",
    bg: "brand-hover",
    kind: "non-text",
    component: "IconButton primary hover icon",
  },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "non-text",
    component: "IconButton secondary icon and border",
  },
  {
    fg: "brand-strong",
    bg: "brand-soft",
    kind: "non-text",
    component: "IconButton secondary hover icon",
  },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "non-text",
    component: "IconButton tertiary icon",
  },
  {
    fg: "brand-strong",
    bg: "brand-soft",
    kind: "non-text",
    component: "IconButton tertiary hover icon",
  },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "non-text",
    component: "IconButton focus ring",
  },
];
