import type { ContrastPair } from "../shared/contrast.ts";

export const contrastPairs: ContrastPair[] = [
  { fg: "success", bg: "success-soft", kind: "text", component: "StatusBadge" },
  { fg: "warning", bg: "warning-soft", kind: "text", component: "StatusBadge" },
  { fg: "danger", bg: "danger-soft", kind: "text", component: "StatusBadge" },
  {
    fg: "brand-strong",
    bg: "brand-soft",
    kind: "text",
    component: "StatusBadge",
  },
];
