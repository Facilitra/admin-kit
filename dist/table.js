import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Inbox } from "lucide-react";
import { Card } from "./ui/card.js";
import { cn } from "./ui/cn.js";
/*
 * Thin table parts that carry the semantics every admin table was missing:
 * a caption, column scopes, and one look. They render plain elements, so a
 * table still reads as a table in the page that uses it.
 */
/** A card-framed, horizontally scrollable table. `caption` is read by screen readers. */
export function Table({ caption, children, className, }) {
    return (_jsx(Card, { className: "overflow-hidden p-0 md:p-0", children: _jsx("div", { className: "relative overflow-x-auto", children: _jsxs("table", { className: cn("w-full text-left text-sm", className), children: [_jsx("caption", { className: "sr-only", children: caption }), children] }) }) }));
}
export function TableHead({ children }) {
    return (_jsx("thead", { children: _jsx("tr", { className: "border-b border-ak-border-hover bg-ak-surface-muted", children: children }) }));
}
export function TableBody({ children }) {
    return _jsx("tbody", { className: "divide-y divide-ak-border", children: children });
}
/** A column header. Pass `srOnly` for a column whose header is not shown, such as row actions. */
export function Th({ children, alignRight, srOnly, className, }) {
    return (_jsx("th", { scope: "col", className: cn("px-4 py-3 font-medium text-ak-label", alignRight && "text-right", className), children: srOnly ? _jsx("span", { className: "sr-only", children: children }) : children }));
}
/**
 * What a list shows when it has no rows. Say why it is empty, and give the way
 * out as `action`: clear the filters, or create the first one.
 */
export function EmptyState({ title, hint, action, }) {
    return (_jsxs(Card, { className: "flex flex-col items-center px-6 py-12 text-center", children: [_jsx(Inbox, { size: 22, "aria-hidden": true, className: "text-ak-label" }), _jsx("p", { className: "mt-3 text-sm font-semibold text-ak-heading", children: title }), hint && _jsx("p", { className: "mt-1 max-w-sm text-sm text-ak-label text-pretty", children: hint }), action && _jsx("div", { className: "mt-4", children: action })] }));
}
