import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the Select uses beyond the shared field and option pairs (design.md D15). The trigger text,
// placeholder, border and focus ring are shared with the field family, and the option pairs are declared by
// shared/collection/contrast.ts. Disabled options and the disabled trigger are exempt and not declared.
export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "non-text",
    component: "Select chevron",
  },
];
