import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the Checkbox and CheckboxGroup use beyond the shared field pairs (design.md D15). Disabled
// checkboxes are exempt and not declared.
export const contrastPairs: ContrastPair[] = [
  { fg: "ink", bg: "surface", kind: "text", component: "Checkbox label" },
  {
    fg: "on-brand",
    bg: "brand",
    kind: "non-text",
    component: "Checkbox check and dash mark",
  },
  {
    fg: "brand",
    bg: "surface",
    kind: "non-text",
    component: "Checkbox selected box",
  },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "non-text",
    component: "Checkbox focus ring",
  },
];
