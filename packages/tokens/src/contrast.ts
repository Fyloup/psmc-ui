// WCAG 2.x contrast helpers used by the token contrast test (design.md D15).

export interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

export function parseColor(value: string): Rgba {
  const v = value.trim();
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v);
  if (hex) {
    const raw = hex[1] ?? "";
    const digits = raw.length === 3 ? [...raw].map((c) => c + c).join("") : raw;
    return {
      r: parseInt(digits.slice(0, 2), 16),
      g: parseInt(digits.slice(2, 4), 16),
      b: parseInt(digits.slice(4, 6), 16),
      a: 1,
    };
  }
  const rgb =
    /^rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*(?:,\s*(\d*(?:\.\d+)?)\s*)?\)$/i.exec(
      v,
    );
  if (rgb) {
    return {
      r: Number(rgb[1]),
      g: Number(rgb[2]),
      b: Number(rgb[3]),
      a: rgb[4] === undefined || rgb[4] === "" ? 1 : Number(rgb[4]),
    };
  }
  throw new Error(
    `contrast: unsupported colour "${value}" (use #rgb, #rrggbb or rgba())`,
  );
}

// Composites a (possibly translucent) foreground over an opaque background.
export function flatten(fg: Rgba, bg: Rgba): Rgba {
  const a = fg.a;
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1,
  };
}

function channel(c: number): number {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(color: Rgba): number {
  return (
    0.2126 * channel(color.r) +
    0.7152 * channel(color.g) +
    0.0722 * channel(color.b)
  );
}

export function contrastRatio(a: Rgba, b: Rgba): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const [hi, lo] = la >= lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

// Resolves a foreground over a background colour string, flattening alpha over the background first.
export function ratioOf(fg: string, bg: string): number {
  const background = parseColor(bg);
  const foreground = flatten(parseColor(fg), background);
  return contrastRatio(foreground, background);
}

export type ContrastKind = "text" | "large-text" | "non-text";
export type Theme = "light" | "dark";

// A foreground/background token pair declared by a component (design.md D15).
export interface ContrastPair {
  fg: string;
  bg: string;
  kind: ContrastKind;
  component?: string;
}

export const THRESHOLDS: Record<ContrastKind, number> = {
  text: 4.5,
  "large-text": 3,
  "non-text": 3,
};

export interface ContrastFailure {
  pair: string;
  theme: Theme;
  ratio: number;
  threshold: number;
  message: string;
}

// Checks every pair against its threshold. colorOf resolves a token name in a theme.
export function evaluatePairs(
  pairs: ContrastPair[],
  theme: Theme,
  colorOf: (name: string, theme: Theme) => string,
): ContrastFailure[] {
  const failures: ContrastFailure[] = [];
  for (const pair of pairs) {
    const label = `${pair.component ? `${pair.component}: ` : ""}${pair.fg} on ${pair.bg}`;
    const ratio = ratioOf(colorOf(pair.fg, theme), colorOf(pair.bg, theme));
    const threshold = THRESHOLDS[pair.kind];
    if (ratio + 1e-9 < threshold) {
      failures.push({
        pair: label,
        theme,
        ratio,
        threshold,
        message: `${label} (${pair.kind}) in ${theme} is ${ratio.toFixed(2)}:1, below ${threshold}:1`,
      });
    }
  }
  return failures;
}
