import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the DropZone uses (design.md D15). The title is body text, the instruction caption text, and the
// icon and dashed border are non-text on the page surface. The drop target puts the title on brand-soft and
// its border on brand-soft too.
export const contrastPairs: ContrastPair[] = [
  { fg: "ink", bg: "surface", kind: "text", component: "DropZone title" },
  {
    fg: "ink-subtle",
    bg: "surface",
    kind: "text",
    component: "DropZone instruction",
  },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "non-text",
    component: "DropZone upload icon",
  },
  {
    fg: "line-strong",
    bg: "surface",
    kind: "non-text",
    component: "DropZone dashed border",
  },
  {
    fg: "ink",
    bg: "brand-soft",
    kind: "text",
    component: "DropZone drop target title",
  },
  {
    fg: "brand-strong",
    bg: "brand-soft",
    kind: "non-text",
    component: "DropZone drop target border",
  },
];
