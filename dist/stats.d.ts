import type { LucideIcon } from "lucide-react";
import { type Tone } from "./tone.js";
export interface Stat {
    label: string;
    /** Already formatted: `1,204`, `$310.00`, `42%`. */
    value: React.ReactNode;
    /** Colours the value. Leave it out unless the colour says something. */
    tone?: Tone;
    icon?: LucideIcon;
    /** A short qualifier under the value, such as `last 30 days`. */
    hint?: React.ReactNode;
}
/**
 * A row of headline numbers. Use it for numbers the page does not show
 * anywhere else: if every number is also a tab count, the tabs are enough.
 */
export declare function Stats({ items, className }: {
    items: Stat[];
    className?: string;
}): import("react").JSX.Element;
