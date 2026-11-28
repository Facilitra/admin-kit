export type Tone = "neutral" | "success" | "warning" | "danger" | "info" | "special" | "brand";
/** A tinted pill: the tone's hue at 15% behind text of the same hue. `brand` is the accent tint. */
export declare const toneFill: Record<Tone, string>;
/** Coloured text on a plain surface. */
export declare const toneText: Record<Tone, string>;
