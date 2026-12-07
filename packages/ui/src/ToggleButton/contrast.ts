import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the ToggleButton and ToggleButtonGroup use (design.md D15). The pill sits on surface-raised in a
// group and on the page surface alone. Disabled toggles are exempt and not declared.
export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink",
    bg: "surface",
    kind: "text",
    component: "ToggleButton label",
  },
  {
    fg: "line-strong",
    bg: "surface",
    kind: "non-text",
    component: "ToggleButton border",
  },
  {
    fg: "brand-strong",
    bg: "brand-soft",
    kind: "text",
    component: "ToggleButton selected label",
  },
  {
    fg: "brand-strong",
    bg: "brand-soft",
    kind: "non-text",
    component: "ToggleButton selected border",
  },
  {
    fg: "ink-muted",
    bg: "surface-raised",
    kind: "text",
    component: "ToggleButtonGroup segment label",
  },
  {
    fg: "ink",
    bg: "surface-raised",
    kind: "text",
    component: "ToggleButtonGroup hovered segment label",
  },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "non-text",
    component: "ToggleButton focus ring",
  },
];
