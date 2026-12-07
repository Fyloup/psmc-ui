import type { ContrastPair } from "../contrast.ts";

// The field family's text and non-text pairs (design.md D15). The label, description and error sit on
// the grid background (surface). The control's text and border sit on surface-raised. Disabled
// controls are exempt and not declared.
export const contrastPairs: ContrastPair[] = [
  { fg: "ink-subtle", bg: "surface", kind: "text", component: "Field label" },
  {
    fg: "ink-subtle",
    bg: "surface",
    kind: "text",
    component: "Field description",
  },
  { fg: "danger", bg: "surface", kind: "text", component: "Field error text" },
  { fg: "ink", bg: "surface-raised", kind: "text", component: "Field text" },
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "text",
    component: "Field placeholder",
  },
  {
    fg: "line-strong",
    bg: "surface-raised",
    kind: "non-text",
    component: "Field border",
  },
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "non-text",
    component: "Field hover border",
  },
  {
    fg: "brand-strong",
    bg: "surface-raised",
    kind: "non-text",
    component: "Field focus border",
  },
  {
    fg: "danger",
    bg: "surface-raised",
    kind: "non-text",
    component: "Field invalid border",
  },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "non-text",
    component: "Field focus ring",
  },
  {
    fg: "ink-subtle",
    bg: "surface-raised",
    kind: "non-text",
    component: "Field button icon",
  },
  {
    fg: "brand-strong",
    bg: "brand-soft",
    kind: "non-text",
    component: "Field button hovered icon",
  },
];
