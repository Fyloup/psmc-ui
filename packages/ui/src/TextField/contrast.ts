import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the TextField and TextArea controls use beyond the shared field pairs (design.md D15).
// Disabled controls are exempt and not declared.
export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "non-text",
    component: "TextField adornment icon",
  },
  {
    fg: "ink",
    bg: "surface-raised",
    kind: "text",
    component: "TextArea text",
  },
];
