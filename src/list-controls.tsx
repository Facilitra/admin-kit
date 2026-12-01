"use client";

import { Suspense, useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  ChevronUp,
  Search,
} from "lucide-react";
import { cn } from "./ui/cn.js";
import { listHref, nextSort, type SortOrder } from "./list-url.js";

/*
 * Every control here reads the current URL and changes it through `listHref`,
 * so search keeps the filters, a filter keeps the sort, and so on. Each one
 * wraps its own Suspense boundary (useSearchParams needs one), so pages do not
 * have to.
 */

const thClass = "px-4 py-3 font-medium text-ak-label";
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ak-accent";

// ─── Sortable column header ─────────────────────────────────────────

interface SortThProps {
  column: string;
  label: string;
  /** Order of the first click: `asc` for text, `desc` (default) for dates and numbers. */
  firstOrder?: SortOrder;
  alignRight?: boolean;
  className?: string;
}

export function SortTh(props: SortThProps) {
  return (
    <Suspense
      fallback={
        <th scope="col" className={cn(thClass, props.alignRight && "text-right", props.className)}>
          {props.label}
        </th>
      }
    >
      <SortThInner {...props} />
    </Suspense>
  );
}

function SortThInner({ column, label, firstOrder, alignRight, className }: SortThProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isActive = searchParams.get("sortBy") === column;
  const activeOrder: SortOrder = searchParams.get("order") === "asc" ? "asc" : "desc";
  const Icon = !isActive ? ChevronsUpDown : activeOrder === "asc" ? ChevronUp : ChevronDown;

  return (
    <th
      scope="col"
      aria-sort={isActive ? (activeOrder === "asc" ? "ascending" : "descending") : undefined}
      className={cn("px-4 py-3", className)}
    >
      <Link
        href={listHref(pathname, searchParams, nextSort(searchParams, column, firstOrder))}
        scroll={false}
        className={cn(
          "inline-flex items-center gap-1 rounded font-medium transition-colors hover:text-ak-heading",
          focusRing,
          alignRight && "float-right",
          isActive ? "text-ak-heading" : "text-ak-label",
        )}
      >
        {label}
        <Icon
          size={13}
          aria-hidden
          className={cn("shrink-0", isActive ? "text-ak-accent-text" : "opacity-40")}
        />
      </Link>
    </th>
  );
}

// ─── Search ─────────────────────────────────────────────────────────

interface SearchBoxProps {
  /** Names what is searched; also the accessible label. */
  placeholder: string;
}

export function SearchBox(props: SearchBoxProps) {
  return (
    <Suspense fallback={<div className="h-[38px] w-full max-w-sm" />}>
      <SearchBoxInner {...props} />
    </Suspense>
  );
}

function SearchBoxInner({ placeholder }: SearchBoxProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(q);
  // Follow the URL when it changes from outside the box (a "clear filters"
  // link, the Back button), without remounting the input under the keyboard.
  const [shownQ, setShownQ] = useState(q);
  if (q !== shownQ) {
    setShownQ(q);
    setQuery(q);
  }
  const [isPending, startTransition] = useTransition();

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        // scroll: false, like SortTh: the results replace the rows under the box.
        startTransition(() =>
          router.push(listHref(pathname, searchParams, { q: query }), { scroll: false }),
        );
      }}
      className="relative w-full max-w-sm"
    >
      <Search
        size={16}
        aria-hidden
        className={cn(
          "absolute left-3 top-1/2 -translate-y-1/2 text-ak-label",
          isPending && "animate-pulse text-ak-accent-text",
        )}
      />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full rounded-lg border border-ak-border-input bg-ak-surface py-2 pl-9 pr-3 text-sm text-ak-heading placeholder:text-ak-label focus:border-ak-accent focus:ring-1 focus:ring-ak-accent focus:outline-none"
      />
    </form>
  );
}

// ─── Filter tabs ────────────────────────────────────────────────────

export interface FilterOption {
  /** `all` (or an empty string) clears the filter. */
  value: string;
  label: string;
  count?: number;
}

interface FilterTabsProps {
  /** What the tabs filter by, for assistive tech: "Filter users by status". */
  label: string;
  options: FilterOption[];
  /** Query param the tabs write. Defaults to `status`. */
  param?: string;
  /**
   * The option shown when the param is absent, and the one that clears it.
   * Defaults to `all`. A queue that opens on its pending items sets it to that.
   */
  defaultValue?: string;
  className?: string;
}

export function FilterTabs(props: FilterTabsProps) {
  return (
    <Suspense fallback={<div className={cn("mb-4 h-8", props.className)} />}>
      <FilterTabsInner {...props} />
    </Suspense>
  );
}

function FilterTabsInner({
  label,
  options,
  param = "status",
  defaultValue = "all",
  className,
}: FilterTabsProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const active = searchParams.get(param) ?? defaultValue;

  return (
    <nav aria-label={label} className={cn("mb-4 flex gap-1 overflow-x-auto", className)}>
      {options.map((option) => {
        const value = option.value || defaultValue;
        const isActive = value === active;
        return (
          <Link
            key={option.value}
            href={listHref(pathname, searchParams, {
              [param]: value === defaultValue ? null : value,
            })}
            aria-current={isActive ? "true" : undefined}
            scroll={false}
            className={cn(
              "shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              focusRing,
              isActive
                ? "bg-ak-accent-subtle text-ak-accent-text"
                : "text-ak-label hover:bg-ak-surface-muted hover:text-ak-heading",
            )}
          >
            {option.label}
            {option.count !== undefined && (
              <span className="ml-1 text-xs font-normal tabular-nums">
                ({option.count.toLocaleString("en-US")})
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

// ─── Pagination ─────────────────────────────────────────────────────

interface PaginationProps {
  /** 1-based. */
  page: number;
  totalPages: number;
  /** With `pageSize`, shows "26 to 50 of 103" instead of "Page 2 of 5". */
  total?: number;
  pageSize?: number;
}

export function Pagination(props: PaginationProps) {
  if (props.totalPages <= 1) return null;
  return (
    <Suspense fallback={<div className="h-14" />}>
      <PaginationInner {...props} />
    </Suspense>
  );
}

const pageButton =
  "flex h-8 w-8 items-center justify-center rounded-lg border border-ak-border-hover text-ak-label";

function PaginationInner({ page, totalPages, total, pageSize }: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const href = (target: number) => listHref(pathname, searchParams, { page: target });

  const range =
    total !== undefined && pageSize
      ? `${((page - 1) * pageSize + 1).toLocaleString("en-US")} to ${Math.min(page * pageSize, total).toLocaleString("en-US")} of ${total.toLocaleString("en-US")}`
      : `Page ${page} of ${totalPages}`;

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-3 pt-6">
      {page > 1 ? (
        <Link
          href={href(page - 1)}
          aria-label="Previous page"
          className={cn(pageButton, focusRing, "transition-colors hover:bg-ak-surface-muted")}
        >
          <ChevronLeft size={16} aria-hidden />
        </Link>
      ) : (
        <span aria-hidden className={cn(pageButton, "opacity-40")}>
          <ChevronLeft size={16} />
        </span>
      )}

      <span className="text-sm text-ak-label tabular-nums">{range}</span>

      {page < totalPages ? (
        <Link
          href={href(page + 1)}
          aria-label="Next page"
          className={cn(pageButton, focusRing, "transition-colors hover:bg-ak-surface-muted")}
        >
          <ChevronRight size={16} aria-hidden />
        </Link>
      ) : (
        <span aria-hidden className={cn(pageButton, "opacity-40")}>
          <ChevronRight size={16} />
        </span>
      )}
    </nav>
  );
}

// ─── Row selection ──────────────────────────────────────────────────

/** Header checkbox: ticks every row on the page, and shows a dash when only some are. */
export function SelectAllCheckbox({
  checked,
  indeterminate,
  onChange,
  itemNamePlural,
}: {
  checked: boolean;
  indeterminate: boolean;
  onChange: () => void;
  itemNamePlural: string;
}) {
  return (
    <th scope="col" className="w-10 px-3 py-3">
      <input
        type="checkbox"
        checked={checked}
        ref={(el) => {
          if (el) el.indeterminate = indeterminate;
        }}
        onChange={onChange}
        aria-label={`Select all ${itemNamePlural} on this page`}
        className="size-4 accent-ak-accent"
      />
    </th>
  );
}

export function RowCheckbox({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  /** Names the row: `Select Zara Ahmed`. */
  label: string;
}) {
  return (
    <td className="px-3 py-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        aria-label={label}
        className="size-4 accent-ak-accent"
      />
    </td>
  );
}
