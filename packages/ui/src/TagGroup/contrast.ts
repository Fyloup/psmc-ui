import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the TagGroup and Tag use (design.md D15). Tag text is ink on surface-raised, and brand-strong when
// selected on brand-soft. The remove icon is ink-subtle, and brand-strong on its hover disc. The empty message
// is caption ink-subtle on the page surface. Disabled tags are exempt and not declared.
export const contrastPairs: ContrastPair[] = [
  { fg: "ink", bg: "surface-raised", kind: "text", component: "Tag text" },
  {
    fg: "brand-strong",
    bg: "brand-soft",
    kind: "text",
    component: "Selected tag text",
  },
  {
    fg: "brand-strong",
    bg: "brand-soft",
    kind: "non-text",
    component: "Selected tag border",
  },
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "non-text",
    component: "Tag remove icon",
  },
  {
    fg: "brand-strong",
    bg: "brand-soft",
    kind: "non-text",
    component: "Tag remove icon on hover",
  },
  {
    fg: "ink-subtle",
    bg: "surface",
    kind: "text",
    component: "TagGroup empty message",
  },
];
