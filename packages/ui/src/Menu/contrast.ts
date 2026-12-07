import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the Menu uses beyond the shared option pairs (design.md D15). The item icons and submenu chevron are
// ink-subtle on surface-raised. The menu surface is the Popover's, which declares its own pairs. Disabled items
// are exempt and not declared.
export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "non-text",
    component: "Menu item icon and submenu chevron",
  },
];
