"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Suspense, useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronsUpDown, ChevronUp, Search, } from "lucide-react";
import { cn } from "./ui/cn.js";
import { listHref, nextSort } from "./list-url.js";
/*
 * Every control here reads the current URL and changes it through `listHref`,
 * so search keeps the filters, a filter keeps the sort, and so on. Each one
 * wraps its own Suspense boundary (useSearchParams needs one), so pages do not
 * have to.
 */
const thClass = "px-4 py-3 font-medium text-ak-label";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ak-accent";
export function SortTh(props) {
    return (_jsx(Suspense, { fallback: _jsx("th", { scope: "col", className: cn(thClass, props.alignRight && "text-right", props.className), children: props.label }), children: _jsx(SortThInner, { ...props }) }));
}
function SortThInner({ column, label, firstOrder, alignRight, className }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const isActive = searchParams.get("sortBy") === column;
    const activeOrder = searchParams.get("order") === "asc" ? "asc" : "desc";
    const Icon = !isActive ? ChevronsUpDown : activeOrder === "asc" ? ChevronUp : ChevronDown;
    return (_jsx("th", { scope: "col", "aria-sort": isActive ? (activeOrder === "asc" ? "ascending" : "descending") : undefined, className: cn("px-4 py-3", className), children: _jsxs(Link, { href: listHref(pathname, searchParams, nextSort(searchParams, column, firstOrder)), scroll: false, className: cn("inline-flex items-center gap-1 rounded font-medium transition-colors hover:text-ak-heading", focusRing, alignRight && "float-right", isActive ? "text-ak-heading" : "text-ak-label"), children: [label, _jsx(Icon, { size: 13, "aria-hidden": true, className: cn("shrink-0", isActive ? "text-ak-accent-text" : "opacity-40") })] }) }));
}
export function SearchBox(props) {
    return (_jsx(Suspense, { fallback: _jsx("div", { className: "h-[38px] w-full max-w-sm" }), children: _jsx(SearchBoxInner, { ...props }) }));
}
function SearchBoxInner({ placeholder }) {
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
    return (_jsxs("form", { role: "search", onSubmit: (e) => {
            e.preventDefault();
            // scroll: false, like SortTh: the results replace the rows under the box.
            startTransition(() => router.push(listHref(pathname, searchParams, { q: query }), { scroll: false }));
        }, className: "relative w-full max-w-sm", children: [_jsx(Search, { size: 16, "aria-hidden": true, className: cn("absolute left-3 top-1/2 -translate-y-1/2 text-ak-label", isPending && "animate-pulse text-ak-accent-text") }), _jsx("input", { type: "search", value: query, onChange: (e) => setQuery(e.target.value), placeholder: placeholder, "aria-label": placeholder, className: "w-full rounded-lg border border-ak-border-input bg-ak-surface py-2 pl-9 pr-3 text-sm text-ak-heading placeholder:text-ak-label focus:border-ak-accent focus:ring-1 focus:ring-ak-accent focus:outline-none" })] }));
}
export function FilterTabs(props) {
    return (_jsx(Suspense, { fallback: _jsx("div", { className: cn("mb-4 h-8", props.className) }), children: _jsx(FilterTabsInner, { ...props }) }));
}
function FilterTabsInner({ label, options, param = "status", defaultValue = "all", className, }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const active = searchParams.get(param) ?? defaultValue;
    return (_jsx("nav", { "aria-label": label, className: cn("mb-4 flex gap-1 overflow-x-auto", className), children: options.map((option) => {
            const value = option.value || defaultValue;
            const isActive = value === active;
            return (_jsxs(Link, { href: listHref(pathname, searchParams, {
                    [param]: value === defaultValue ? null : value,
                }), "aria-current": isActive ? "true" : undefined, scroll: false, className: cn("shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors", focusRing, isActive
                    ? "bg-ak-accent-subtle text-ak-accent-text"
                    : "text-ak-label hover:bg-ak-surface-muted hover:text-ak-heading"), children: [option.label, option.count !== undefined && (_jsxs("span", { className: "ml-1 text-xs font-normal tabular-nums", children: ["(", option.count.toLocaleString("en-US"), ")"] }))] }, option.value));
        }) }));
}
export function Pagination(props) {
    if (props.totalPages <= 1)
        return null;
    return (_jsx(Suspense, { fallback: _jsx("div", { className: "h-14" }), children: _jsx(PaginationInner, { ...props }) }));
}
const pageButton = "flex h-8 w-8 items-center justify-center rounded-lg border border-ak-border-hover text-ak-label";
function PaginationInner({ page, totalPages, total, pageSize }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const href = (target) => listHref(pathname, searchParams, { page: target });
    const range = total !== undefined && pageSize
        ? `${((page - 1) * pageSize + 1).toLocaleString("en-US")} to ${Math.min(page * pageSize, total).toLocaleString("en-US")} of ${total.toLocaleString("en-US")}`
        : `Page ${page} of ${totalPages}`;
    return (_jsxs("nav", { "aria-label": "Pagination", className: "flex items-center justify-center gap-3 pt-6", children: [page > 1 ? (_jsx(Link, { href: href(page - 1), "aria-label": "Previous page", className: cn(pageButton, focusRing, "transition-colors hover:bg-ak-surface-muted"), children: _jsx(ChevronLeft, { size: 16, "aria-hidden": true }) })) : (_jsx("span", { "aria-hidden": true, className: cn(pageButton, "opacity-40"), children: _jsx(ChevronLeft, { size: 16 }) })), _jsx("span", { className: "text-sm text-ak-label tabular-nums", children: range }), page < totalPages ? (_jsx(Link, { href: href(page + 1), "aria-label": "Next page", className: cn(pageButton, focusRing, "transition-colors hover:bg-ak-surface-muted"), children: _jsx(ChevronRight, { size: 16, "aria-hidden": true }) })) : (_jsx("span", { "aria-hidden": true, className: cn(pageButton, "opacity-40"), children: _jsx(ChevronRight, { size: 16 }) }))] }));
}
// ─── Row selection ──────────────────────────────────────────────────
/** Header checkbox: ticks every row on the page, and shows a dash when only some are. */
export function SelectAllCheckbox({ checked, indeterminate, onChange, itemNamePlural, }) {
    return (_jsx("th", { scope: "col", className: "w-10 px-3 py-3", children: _jsx("input", { type: "checkbox", checked: checked, ref: (el) => {
                if (el)
                    el.indeterminate = indeterminate;
            }, onChange: onChange, "aria-label": `Select all ${itemNamePlural} on this page`, className: "size-4 accent-ak-accent" }) }));
}
export function RowCheckbox({ checked, onChange, label, }) {
    return (_jsx("td", { className: "px-3 py-3", children: _jsx("input", { type: "checkbox", checked: checked, onChange: onChange, "aria-label": label, className: "size-4 accent-ak-accent" }) }));
}
