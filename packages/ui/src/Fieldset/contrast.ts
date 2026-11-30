import type { ContrastPair } from "../shared/contrast.ts";

// The legend is the field label style on the grid (design.md D15).
export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink-subtle",
    bg: "surface",
    kind: "text",
    component: "Fieldset legend",
  },
];
