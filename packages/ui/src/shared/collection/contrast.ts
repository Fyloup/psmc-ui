import type { ContrastPair } from "../contrast.ts";

// The option pairs shared by every list (design.md D15, P1). An option's text sits on surface-raised (the
// list surface) and on brand-soft (hovered or focused). The check, the match underline and the keyboard
// ring are non-text. The section heading is ink-subtle on the list surface. Disabled options are exempt
// and not declared.
export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink",
    bg: "surface-raised",
    kind: "text",
    component: "List option text",
  },
  {
    fg: "ink",
    bg: "brand-soft",
    kind: "text",
    component: "List hovered or focused option text",
  },
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "text",
    component: "List option description and section heading",
  },
  {
    fg: "ink-subtle",
    bg: "brand-soft",
    kind: "text",
    component: "List hovered option description and shortcut",
  },
  {
    fg: "brand-strong",
    bg: "surface-raised",
    kind: "non-text",
    component: "List selected check",
  },
  {
    fg: "brand-strong",
    bg: "surface-raised",
    kind: "non-text",
    component: "List ComboBox match underline",
  },
  {
    fg: "brand-strong",
    bg: "brand-soft",
    kind: "non-text",
    component: "List option keyboard focus ring",
  },
];
