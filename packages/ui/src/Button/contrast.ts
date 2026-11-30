import type { ContrastPair } from "../shared/contrast.ts";

// Disabled states are exempt from WCAG 1.4.3 and 1.4.11 and are not declared here.
export const contrastPairs: ContrastPair[] = [
  { fg: "on-brand", bg: "brand", kind: "text", component: "Button primary" },
  {
    fg: "on-brand",
    bg: "brand-hover",
    kind: "text",
    component: "Button primary hover",
  },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "text",
    component: "Button secondary",
  },
  {
    fg: "brand-strong",
    bg: "brand-soft",
    kind: "text",
    component: "Button secondary hover",
  },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "text",
    component: "Button tertiary",
  },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "non-text",
    component: "Button secondary border",
  },
  {
    fg: "brand-strong",
    bg: "surface",
    kind: "non-text",
    component: "Button focus ring",
  },
];
