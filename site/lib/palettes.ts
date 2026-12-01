/**
 * The two app palettes the demos switch between, mapped onto the kit's colour
 * contract. The only place these values live: globals.css reads them as
 * `--ak-*` variables, and palettes.test.ts holds them to the README's contrast
 * rules.
 */

export const TOKENS = [
  "page",
  "surface",
  "surface-muted",
  "surface-hover",
  "heading",
  "body",
  "label",
  "muted",
  "faint",
  "border",
  "border-hover",
  "border-input",
  "accent",
  "accent-hover",
  "accent-subtle",
  "accent-text",
  "on-accent",
  "danger",
  "danger-text",
] as const;

export type Token = (typeof TOKENS)[number];
export type PaletteId = "facilitra" | "ignitae";

export interface Palette {
  label: string;
  /** `#rrggbb`; `accent-subtle` is `#rrggbbaa`. */
  colors: Record<Token, string>;
  titleWeight: 700 | 800;
  titleTracking: "normal" | "-0.02em";
}

export const palettes: Record<PaletteId, Palette> = {
  // facilitra-landing's warm off-whites and ink, with its orange darkened until
  // white text on it reaches 4.5:1 (the landing's #ff6542 is 2.66:1 on the page).
  facilitra: {
    label: "Facilitra",
    colors: {
      page: "#fbfaf7",
      surface: "#ffffff",
      "surface-muted": "#f3f1ec",
      "surface-hover": "#ebe8e1",
      heading: "#1a1614",
      body: "#4a453f",
      label: "#625c53",
      muted: "#6b655c",
      faint: "#6b655c",
      border: "#e7e3dc",
      "border-hover": "#cfc9bf",
      "border-input": "#8a8378",
      accent: "#c9401f",
      "accent-hover": "#a93516",
      "accent-subtle": "#c9401f14",
      "accent-text": "#a93516",
      "on-accent": "#ffffff",
      danger: "#b91c1c",
      "danger-text": "#b91c1c",
    },
    titleWeight: 700,
    titleTracking: "-0.02em",
  },
  // Ignitae's slate surfaces and brand blue scale.
  ignitae: {
    label: "Ignitae",
    colors: {
      page: "#fafbfc",
      surface: "#ffffff",
      "surface-muted": "#f8fafc",
      "surface-hover": "#f1f5f9",
      heading: "#0f172a",
      body: "#334155",
      label: "#64748b",
      muted: "#64748b",
      faint: "#64748b",
      border: "#f1f5f9",
      "border-hover": "#e2e8f0",
      "border-input": "#7b8aa0",
      accent: "#3b5feb",
      "accent-hover": "#2541d0",
      "accent-subtle": "#2541d014",
      "accent-text": "#2541d0",
      "on-accent": "#ffffff",
      danger: "#c81e1e",
      "danger-text": "#c81e1e",
    },
    titleWeight: 800,
    titleTracking: "-0.02em",
  },
};

/** The CSS variables globals.css maps onto the `ak-*` utilities. */
export function paletteVars(p: Palette): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const token of TOKENS) vars[`--ak-${token}`] = p.colors[token];
  vars["--ak-title-weight"] = String(p.titleWeight);
  vars["--ak-title-tracking"] = p.titleTracking;
  return vars;
}
