"use client";

import { X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { busyProps } from "./busy.js";
import { BottomStackItem } from "./ui/bottom-stack.js";
import { cn } from "./ui/cn.js";

export interface BulkAction {
  key: string;
  label: string;
  icon: LucideIcon;
  /** `danger` for actions that cannot be undone. */
  variant?: "default" | "danger";
  onClick: () => void;
}

interface BulkActionBarProps {
  selectedCount: number;
  itemName: string;
  itemNamePlural?: string;
  actions: BulkAction[];
  /** A bulk run is in flight: every action is unavailable but stays focusable. */
  pending?: boolean;
  onClear: () => void;
}

const variantStyles: Record<NonNullable<BulkAction["variant"]>, string> = {
  default: "border border-ak-border-hover bg-ak-surface text-ak-heading hover:bg-ak-surface-muted",
  danger: "bg-ak-danger text-white hover:bg-ak-danger/90",
};

/**
 * Floats over the bottom of the viewport, so it never pushes the table down
 * when the first row is ticked and stays reachable on a long page. It goes
 * through the host's `#bottom-stack` element when there is one, so a cookie
 * banner or install prompt stacks with it instead of covering it, and floats
 * in its own fixed container when there is not.
 */
export function BulkActionBar({
  selectedCount,
  itemName,
  itemNamePlural,
  actions,
  pending,
  onClear,
}: BulkActionBarProps) {
  if (selectedCount === 0) return null;

  const label = selectedCount === 1 ? itemName : (itemNamePlural ?? `${itemName}s`);

  return (
    <BottomStackItem className="ml-4 sm:self-center lg:ml-64">
      <div
        role="region"
        aria-label="Bulk actions"
        className="flex max-w-full flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-ak-border-hover bg-ak-surface px-4 py-2.5 shadow-[0_8px_30px_rgba(15,23,42,0.16)]"
      >
        <span aria-live="polite" className="text-sm font-semibold text-ak-heading tabular-nums">
          {selectedCount} {label} selected
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.key}
                type="button"
                onClick={action.onClick}
                {...busyProps(pending ?? false)}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ak-accent aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
                  variantStyles[action.variant ?? "default"],
                )}
              >
                <Icon size={14} aria-hidden />
                {action.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onClear}
          className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-ak-label transition-colors hover:bg-ak-surface-muted hover:text-ak-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ak-accent"
        >
          <X size={14} aria-hidden />
          Clear
        </button>
      </div>
    </BottomStackItem>
  );
}
