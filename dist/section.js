import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from "react";
import { cn } from "./ui/cn.js";
/**
 * A titled part of an admin page. Pages are a `PageHeader` followed by
 * sections, so the heading outline is always h1 then h2.
 */
export function Section({ title, description, tone = "default", className, children, }) {
    const id = useId();
    return (_jsxs("section", { "aria-labelledby": id, className: cn("mt-10 first:mt-0", className), children: [_jsx("h2", { id: id, className: cn("text-base font-bold", tone === "danger" ? "text-red-700 dark:text-red-400" : "text-ak-heading"), children: title }), description && _jsx("p", { className: "mt-0.5 text-sm text-ak-label text-pretty", children: description }), _jsx("div", { className: "mt-3", children: children })] }));
}
/** A bordered list of `Setting` rows. */
export function SettingsList({ tone = "default", children, }) {
    return (_jsx("div", { className: cn("divide-y rounded-xl border bg-ak-surface", tone === "danger"
            ? "divide-red-200 border-red-300 dark:divide-red-900/60 dark:border-red-900"
            : "divide-ak-border-hover border-ak-border-hover"), children: children }));
}
/**
 * One thing an admin can change: what it is on the left, the control on the
 * right. Stacks on narrow screens.
 */
export function Setting({ title, description, children, }) {
    return (_jsxs("div", { className: "grid gap-x-8 gap-y-3 p-4 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:p-5", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-sm font-semibold text-ak-heading", children: title }), description && _jsx("p", { className: "mt-1 text-sm text-ak-label text-pretty", children: description })] }), _jsx("div", { className: "min-w-0", children: children })] }));
}
