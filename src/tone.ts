/*
 * The meanings a colour can carry in the admin. A page says what a status
 * means (`banned` is `danger`); the kit decides what that looks like, so the
 * same meaning is the same colour on every page.
 *
 * The status hues are Tailwind's default palette with `dark:` variants, in the
 * shades that reach 4.5:1 in both themes. They do not follow the host app's
 * colours, so a ban is the same red in every app. Only `neutral` and `brand`
 * use the `ak-*` tokens. The dark variants need the host's
 * `@custom-variant dark (&:where(.dark, .dark *));`.
 */

export type Tone = "neutral" | "success" | "warning" | "danger" | "info" | "special" | "brand";

/** A tinted pill: the tone's hue at 15% behind text of the same hue. `brand` is the accent tint. */
export const toneFill: Record<Tone, string> = {
  neutral: "bg-gray-500/15 text-gray-600 dark:text-gray-400",
  success: "bg-green-500/15 text-green-800 dark:text-green-400",
  warning: "bg-amber-500/15 text-amber-800 dark:text-amber-400",
  danger: "bg-red-500/15 text-red-700 dark:text-red-400",
  info: "bg-blue-500/15 text-blue-700 dark:text-blue-400",
  special: "bg-purple-500/15 text-purple-700 dark:text-purple-400",
  brand: "bg-ak-accent-subtle text-ak-accent-text",
};

/** Coloured text on a plain surface. */
export const toneText: Record<Tone, string> = {
  neutral: "text-ak-heading",
  success: "text-green-700 dark:text-green-400",
  warning: "text-amber-700 dark:text-amber-400",
  danger: "text-red-600 dark:text-red-400",
  info: "text-blue-600 dark:text-blue-400",
  special: "text-purple-600 dark:text-purple-400",
  brand: "text-ak-accent-text",
};
