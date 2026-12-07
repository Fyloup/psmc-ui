import type { ContrastPair } from "../shared/contrast.ts";

// Pairs the Toast uses (design.md D15). The title is ink and the description ink-muted, both on the raised
// surface. The status icons are non-text: info brand-strong, success and danger in their own colours. The action
// and the close button are declared by the Button and IconButton stylesheets.
export const contrastPairs: ContrastPair[] = [
  { fg: "ink", bg: "surface-raised", kind: "text", component: "Toast title" },
  {
    fg: "ink-muted",
    bg: "surface-raised",
    kind: "text",
    component: "Toast description",
  },
  {
    fg: "brand-strong",
    bg: "surface-raised",
    kind: "non-text",
    component: "Toast info icon",
  },
  {
    fg: "success",
    bg: "surface-raised",
    kind: "non-text",
    component: "Toast success icon",
  },
  {
    fg: "danger",
    bg: "surface-raised",
    kind: "non-text",
    component: "Toast danger icon",
  },
];
