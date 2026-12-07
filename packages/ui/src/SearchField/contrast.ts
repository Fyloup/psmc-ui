import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the SearchField uses beyond the shared field pairs (design.md D15). The search icon is
// ink-subtle on surface-raised, like the TextField adornments. The clear button's pairs are declared by
// shared/field/contrast.ts. Disabled fields are exempt and not declared.
export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "non-text",
    component: "SearchField search icon",
  },
];
