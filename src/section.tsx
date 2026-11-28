import { useId } from "react";
import { cn } from "./ui/cn.js";

type Tone = "default" | "danger";

/**
 * A titled part of an admin page. Pages are a `PageHeader` followed by
 * sections, so the heading outline is always h1 then h2.
 */
export function Section({
  title,
  description,
  tone = "default",
  className,
  children,
}: {
  title: React.ReactNode;
  /** One line under the title: what this part is for. */
  description?: React.ReactNode;
  /** `danger` is for the part of a page that holds irreversible actions. */
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={cn("mt-10 first:mt-0", className)}>
      <h2
        id={id}
        className={cn(
          "text-base font-bold",
          tone === "danger" ? "text-red-700 dark:text-red-400" : "text-ak-heading",
        )}
      >
        {title}
      </h2>
      {description && <p className="mt-0.5 text-sm text-ak-label text-pretty">{description}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}

/** A bordered list of `Setting` rows. */
export function SettingsList({
  tone = "default",
  children,
}: {
  tone?: Tone;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "divide-y rounded-xl border bg-ak-surface",
        tone === "danger"
          ? "divide-red-200 border-red-300 dark:divide-red-900/60 dark:border-red-900"
          : "divide-ak-border-hover border-ak-border-hover",
      )}
    >
      {children}
    </div>
  );
}

/**
 * One thing an admin can change: what it is on the left, the control on the
 * right. Stacks on narrow screens.
 */
export function Setting({
  title,
  description,
  children,
}: {
  title: React.ReactNode;
  /** What changing it does. Say the consequence, not the mechanics. */
  description?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-x-8 gap-y-3 p-4 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:p-5">
      <div>
        <h3 className="text-sm font-semibold text-ak-heading">{title}</h3>
        {description && <p className="mt-1 text-sm text-ak-label text-pretty">{description}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
