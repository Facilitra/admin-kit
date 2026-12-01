import { StatusBadge, statusLabel } from "@facilitra/admin-kit/status-badge";
import type { Tone } from "@facilitra/admin-kit/tone";

const TONE_NAMES: Tone[] = ["neutral", "success", "warning", "danger", "info", "special", "brand"];

const SUBSCRIPTION_TONES: Record<string, Tone> = {
  active: "success",
  trialing: "info",
  past_due: "warning",
  canceled: "neutral",
  in_review: "special",
};

export function BadgesDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-2 text-xs font-medium text-ak-label">Every tone</p>
        <div className="flex flex-wrap gap-2">
          {TONE_NAMES.map((tone) => (
            <StatusBadge key={tone} tone={tone}>
              {tone}
            </StatusBadge>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-ak-label">Raw values, through a page&apos;s tones map</p>
        <ul className="divide-y divide-ak-border rounded-xl border border-ak-border-hover bg-ak-surface">
          {[...Object.keys(SUBSCRIPTION_TONES), "legacy_plan"].map((status) => (
            <li key={status} className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm">
              <code className="font-mono text-xs text-ak-label">{status}</code>
              <StatusBadge status={status} tones={SUBSCRIPTION_TONES} />
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-ak-label">
          <code className="font-mono">legacy_plan</code> is not in the map, so it reads “
          {statusLabel("legacy_plan")}” in neutral: never unstyled.
        </p>
      </div>
    </div>
  );
}
