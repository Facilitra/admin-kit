import { Inbox } from "lucide-react";
import { Card } from "./ui/card.js";
import { cn } from "./ui/cn.js";

/*
 * Thin table parts that carry the semantics every admin table was missing:
 * a caption, column scopes, and one look. They render plain elements, so a
 * table still reads as a table in the page that uses it.
 */

/** A card-framed, horizontally scrollable table. `caption` is read by screen readers. */
export function Table({
  caption,
  children,
  className,
}: {
  caption: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    // Both of Card's paddings (`p-4 md:p-5`), so the rows reach its edges.
    <Card className="overflow-hidden p-0 md:p-0">
      {/* `relative` keeps the absolutely positioned `sr-only` header text inside the scroller. */}
      <div className="relative overflow-x-auto">
        <table className={cn("w-full text-left text-sm", className)}>
          <caption className="sr-only">{caption}</caption>
          {children}
        </table>
      </div>
    </Card>
  );
}

export function TableHead({ children }: { children: React.ReactNode }) {
  return (
    <thead>
      <tr className="border-b border-ak-border-hover bg-ak-surface-muted">{children}</tr>
    </thead>
  );
}

export function TableBody({ children }: { children: React.ReactNode }) {
  return <tbody className="divide-y divide-ak-border">{children}</tbody>;
}

/** A column header. Pass `srOnly` for a column whose header is not shown, such as row actions. */
export function Th({
  children,
  alignRight,
  srOnly,
  className,
}: {
  children: React.ReactNode;
  alignRight?: boolean;
  srOnly?: boolean;
  className?: string;
}) {
  return (
    <th
      scope="col"
      className={cn("px-4 py-3 font-medium text-ak-label", alignRight && "text-right", className)}
    >
      {srOnly ? <span className="sr-only">{children}</span> : children}
    </th>
  );
}

/**
 * What a list shows when it has no rows. Say why it is empty, and give the way
 * out as `action`: clear the filters, or create the first one.
 */
export function EmptyState({
  title,
  hint,
  action,
}: {
  title: string;
  hint?: string;
  action?: React.ReactNode;
}) {
  return (
    <Card className="flex flex-col items-center px-6 py-12 text-center">
      <Inbox size={22} aria-hidden className="text-ak-label" />
      <p className="mt-3 text-sm font-semibold text-ak-heading">{title}</p>
      {hint && <p className="mt-1 max-w-sm text-sm text-ak-label text-pretty">{hint}</p>}
      {action && <div className="mt-4">{action}</div>}
    </Card>
  );
}
