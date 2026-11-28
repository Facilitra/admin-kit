import { cn } from "./ui/cn.js";
import { toneFill, type Tone } from "./tone.js";

/** `past_due` becomes `Past due`. */
export function statusLabel(status: string): string {
  const words = status.replace(/[_-]+/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/**
 * The one pill for a status, plan or type. Pass the raw `status` with the
 * page's `tones` map and the label and colour follow, or pass `tone` and your
 * own children. A status the map does not know is neutral, never unstyled.
 */
export function StatusBadge({
  status,
  tones,
  tone,
  className,
  children,
}: {
  /** The raw value from the data, such as `past_due`. */
  status?: string | null;
  /** What each status means on this page. */
  tones?: Record<string, Tone>;
  /** Overrides the lookup. */
  tone?: Tone;
  className?: string;
  /** Defaults to a readable form of `status`. */
  children?: React.ReactNode;
}) {
  const resolved = tone ?? (status ? tones?.[status] : undefined) ?? "neutral";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap",
        toneFill[resolved],
        className,
      )}
    >
      {children ?? (status ? statusLabel(status) : "–")}
    </span>
  );
}
