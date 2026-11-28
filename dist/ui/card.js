import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from "./cn.js";
export function Card({ children, className, }) {
    return (_jsx("div", { className: cn("rounded-xl border border-ak-border-hover bg-ak-surface p-4 md:p-5", className), children: children }));
}
