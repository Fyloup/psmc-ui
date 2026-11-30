import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the Form layout uses (design.md D15). The title sits on the grid (surface) when the form is
// plain, and on surface-raised when it is a card.
export const contrastPairs: ContrastPair[] = [
  { fg: "ink", bg: "surface", kind: "large-text", component: "Form title" },
  {
    fg: "ink",
    bg: "surface-raised",
    kind: "large-text",
    component: "Form card title",
  },
  {
    fg: "ink-muted",
    bg: "surface-raised",
    kind: "text",
    component: "Form card intro",
  },
  { fg: "ink-muted", bg: "surface", kind: "text", component: "Form intro" },
];
