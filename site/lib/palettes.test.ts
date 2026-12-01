import { describe, expect, it } from "vitest";
import { palettes, TOKENS, type Palette } from "./palettes";

// WCAG relative luminance and contrast ratio, for #rrggbb.
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** `#rrggbbaa` laid over an opaque `#rrggbb`, as `#rrggbb`. */
function over(fg: string, bg: string): string {
  const alpha = Number.parseInt(fg.slice(7, 9), 16) / 255;
  const mix = [1, 3, 5].map((i) => {
    const f = Number.parseInt(fg.slice(i, i + 2), 16);
    const b = Number.parseInt(bg.slice(i, i + 2), 16);
    return Math.round(f * alpha + b * (1 - alpha))
      .toString(16)
      .padStart(2, "0");
  });
  return `#${mix.join("")}`;
}

type Check = [label: string, fg: string, bg: string, min: number];

/** The README's "Contrast the values must keep" list, as pairs. */
function checks({ colors: c }: Palette): Check[] {
  const out: Check[] = [];
  for (const text of ["heading", "body", "label", "muted", "faint", "accent-text"] as const) {
    for (const bg of ["page", "surface", "surface-muted"] as const) {
      out.push([`${text} on ${bg}`, c[text], c[bg], 4.5]);
    }
  }
  for (const bg of ["page", "surface"] as const) {
    out.push([`accent-text on accent-subtle over ${bg}`, c["accent-text"], over(c["accent-subtle"], c[bg]), 4.5]);
    out.push([`accent on ${bg}`, c.accent, c[bg], 3]);
    out.push([`border-input on ${bg}`, c["border-input"], c[bg], 3]);
    out.push([`white on danger at 90% over ${bg}`, "#ffffff", over(`${c.danger}e6`, c[bg]), 4.5]);
    out.push([`danger-text on ${bg}`, c["danger-text"], c[bg], 4.5]);
  }
  out.push(["on-accent on accent", c["on-accent"], c.accent, 4.5]);
  out.push(["on-accent on accent-hover", c["on-accent"], c["accent-hover"], 4.5]);
  out.push(["white on danger", "#ffffff", c.danger, 4.5]);
  return out;
}

describe.each(Object.entries(palettes))("%s palette", (name, palette) => {
  it("defines every contract token as a hex colour", () => {
    expect(Object.keys(palette.colors).sort()).toEqual([...TOKENS].sort());
    for (const [token, value] of Object.entries(palette.colors)) {
      const pattern = token === "accent-subtle" ? /^#[0-9a-f]{8}$/i : /^#[0-9a-f]{6}$/i;
      expect(value, `${name} ${token}`).toMatch(pattern);
    }
  });

  it("keeps the README's contrast rules", () => {
    const failures = checks(palette)
      .map(([label, fg, bg, min]) => ({ label, ratio: ratio(fg, bg), min }))
      .filter((r) => r.ratio < r.min)
      .map((r) => `${name}: ${r.label} is ${r.ratio.toFixed(2)}:1, needs ${r.min}:1`);
    expect(failures).toEqual([]);
  });
});
