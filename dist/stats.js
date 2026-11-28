import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "./ui/cn.js";
import { toneText } from "./tone.js";
/**
 * A row of headline numbers. Use it for numbers the page does not show
 * anywhere else: if every number is also a tab count, the tabs are enough.
 */
export function Stats({ items, className }) {
    return (_jsx("dl", { className: cn("mb-6 grid grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))] gap-3", className), children: items.map(({ label, value, tone = "neutral", icon: Icon, hint }) => (_jsxs("div", { className: "rounded-xl border border-ak-border-hover bg-ak-surface px-4 py-3", children: [_jsxs("dt", { className: "flex items-center gap-1.5 text-xs font-medium text-ak-label", children: [Icon && _jsx(Icon, { size: 14, "aria-hidden": true, className: "shrink-0 text-ak-muted" }), label] }), _jsx("dd", { className: cn("mt-1 text-xl font-bold tabular-nums", toneText[tone]), children: value }), hint && _jsx("dd", { className: "mt-0.5 text-xs text-ak-muted", children: hint })] }, label))) }));
}
