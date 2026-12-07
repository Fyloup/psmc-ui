import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the NumberField uses beyond the shared field and field button pairs (design.md D15). The value
// text and placeholder come from the shared field pairs. Disabled buttons and fields are exempt.
export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink",
    bg: "surface-raised",
    kind: "text",
    component: "NumberField value",
  },
];
