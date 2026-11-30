import type { ContrastPair } from "../shared/contrast.ts";

// A separator is decoration (WCAG does not require a contrast ratio for it), so it declares no pair.
export const contrastPairs: ContrastPair[] = [];
