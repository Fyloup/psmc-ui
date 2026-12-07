import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the ComboBox uses beyond the shared field and option pairs (design.md D15). The chevron is the field
// button icon (shared/field/contrast.ts). The empty message is ink-subtle on the list surface. Disabled
// combos are exempt and not declared.
export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "text",
    component: "ComboBox empty message",
  },
];
