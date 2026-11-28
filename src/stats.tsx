import type { LucideIcon } from "lucide-react";
import { cn } from "./ui/cn.js";
import { toneText, type Tone } from "./tone.js";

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
export function Stats({ items, className }: { items: Stat[]; className?: string }) {
  return (
    <dl
      className={cn("mb-6 grid grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))] gap-3", className)}
    >
      {items.map(({ label, value, tone = "neutral", icon: Icon, hint }) => (
        <div key={label} className="rounded-xl border border-ak-border-hover bg-ak-surface px-4 py-3">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-ak-label">
            {Icon && <Icon size={14} aria-hidden className="shrink-0 text-ak-muted" />}
            {label}
          </dt>
          <dd className={cn("mt-1 text-xl font-bold tabular-nums", toneText[tone])}>{value}</dd>
          {hint && <dd className="mt-0.5 text-xs text-ak-muted">{hint}</dd>}
        </div>
      ))}
    </dl>
  );
}
