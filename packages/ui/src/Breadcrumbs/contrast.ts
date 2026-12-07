import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the Breadcrumbs use (design.md D15). The links are ink-muted on the page surface, and ink when hovered
// or current. The separator is ink-subtle. The focus ring is brand-strong on the surface.
export const contrastPairs: ContrastPair[] = [
  {
    fg: "ink-muted",
    bg: "surface",
    kind: "text",
    component: "Breadcrumb link",
  },
  {
    fg: "ink",
    bg: "surface",
    kind: "text",
    component: "Breadcrumb hovered link and current page",
  },
  {
    fg: "ink-subtle",
    bg: "surface",
    kind: "text",
    component: "Breadcrumb separator",
  },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "non-text",
    component: "Breadcrumb link focus ring",
  },
];
