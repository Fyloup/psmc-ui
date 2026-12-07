import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the Toolbar uses (design.md D15). The toolbar sits on surface-raised, and its icons take the
// tertiary brand-strong colour, or the brand-soft disc on hover and selection. Disabled items are exempt.
export const contrastPairs: ContrastPair[] = [
  {
    fg: "brand-strong",
    bg: "surface-raised",
    kind: "non-text",
    component: "Toolbar icon",
  },
  {
    fg: "brand-strong",
    bg: "brand-soft",
    kind: "non-text",
    component: "Toolbar hovered or selected icon",
  },
];
