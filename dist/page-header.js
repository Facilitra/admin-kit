import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BackLink } from "./back-link.js";
/**
 * The top of every admin page: where you are, what it is, and what you can do
 * here. One heading style, so pages stop inventing their own.
 */
export function PageHeader({ title, description, back, actions, }) {
    return (_jsxs("header", { className: "mb-6", children: [back && _jsx(BackLink, { href: back.href, children: back.label }), _jsxs("div", { className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between", children: [_jsxs("div", { className: "min-w-0", children: [_jsx("h1", { className: "text-2xl font-extrabold tracking-[-0.02em] text-ak-heading text-balance", children: title }), description && _jsx("p", { className: "mt-1 text-sm text-ak-label", children: description })] }), actions && (_jsx("div", { className: "flex flex-1 flex-wrap items-center gap-2 sm:justify-end", children: actions }))] })] }));
}
