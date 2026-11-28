import { type Tone } from "./tone.js";
/** `past_due` becomes `Past due`. */
export declare function statusLabel(status: string): string;
/**
 * The one pill for a status, plan or type. Pass the raw `status` with the
 * page's `tones` map and the label and colour follow, or pass `tone` and your
 * own children. A status the map does not know is neutral, never unstyled.
 */
export declare function StatusBadge({ status, tones, tone, className, children, }: {
    /** The raw value from the data, such as `past_due`. */
    status?: string | null;
    /** What each status means on this page. */
    tones?: Record<string, Tone>;
    /** Overrides the lookup. */
    tone?: Tone;
    className?: string;
    /** Defaults to a readable form of `status`. */
    children?: React.ReactNode;
}): import("react").JSX.Element;
