import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the Select uses beyond the shared field pairs (design.md D15). The trigger text, placeholder,
// border and focus ring are shared. Disabled options and the disabled trigger are exempt and not declared.
export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink",
    bg: "surface-raised",
    kind: "text",
    component: "Select option text",
  },
  {
    fg: "ink",
    bg: "brand-soft",
    kind: "text",
    component: "Select hovered or focused option text",
  },
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "text",
    component: "Select section heading",
  },
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "non-text",
    component: "Select chevron",
  },
  {
    fg: "brand-strong",
    bg: "surface-raised",
    kind: "non-text",
    component: "Select selected check",
  },
  {
    fg: "brand-strong",
    bg: "brand-soft",
    kind: "non-text",
    component: "Select option keyboard focus ring",
  },
];
