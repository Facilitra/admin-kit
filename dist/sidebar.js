"use client";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "./ui/cn.js";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ak-accent";
/** The longest nav href that matches the path wins, so `/admin` is not active on every page. */
function activeHref(pathname, hrefs) {
    return hrefs
        .filter((href) => pathname === href || pathname.startsWith(`${href}/`))
        .sort((a, b) => b.length - a.length)[0];
}
/**
 * Admin navigation: a static column from `lg` up, a top bar with a drawer
 * below it. The top bar is in the page flow, so it never covers the heading.
 */
export function Sidebar({ brand, groups, footer }) {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const current = activeHref(pathname, groups.flatMap((group) => group.items.map((item) => item.href)));
    useEffect(() => {
        if (!open)
            return;
        function onKeyDown(e) {
            if (e.key === "Escape")
                setOpen(false);
        }
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [open]);
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-ak-border-hover bg-ak-surface px-4 lg:hidden", children: [_jsx("button", { type: "button", onClick: () => setOpen(true), "aria-label": "Open menu", "aria-expanded": open, className: cn("rounded-lg p-2 text-ak-label hover:bg-ak-surface-muted", focusRing), children: _jsx(Menu, { size: 20, "aria-hidden": true }) }), brand] }), open && (_jsx("div", { "aria-hidden": true, className: "fixed inset-0 z-40 bg-black/40 lg:hidden", onClick: () => setOpen(false) })), _jsxs("aside", { className: cn("fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-ak-border-hover bg-ak-surface transition-[translate,visibility] duration-200 lg:visible lg:sticky lg:top-0 lg:z-auto lg:h-dvh lg:shrink-0 lg:translate-x-0", 
                // Off-screen links must not be reachable by keyboard.
                open ? "visible translate-x-0" : "invisible -translate-x-full"), children: [_jsxs("div", { className: "flex h-16 shrink-0 items-center justify-between border-b border-ak-border-hover px-6", children: [brand, _jsx("button", { type: "button", onClick: () => setOpen(false), "aria-label": "Close menu", className: cn("rounded-lg p-2 text-ak-label hover:bg-ak-surface-muted lg:hidden", focusRing), children: _jsx(X, { size: 20, "aria-hidden": true }) })] }), _jsx("nav", { "aria-label": "Admin", className: "flex-1 space-y-4 overflow-y-auto px-3 py-4 [scrollbar-width:thin]", children: groups.map((group, index) => (_jsxs("div", { children: [group.label && (_jsx("p", { className: "mb-1 px-3 text-xs font-semibold text-ak-label", children: group.label })), _jsx("ul", { className: "space-y-0.5", children: group.items.map(({ href, label, icon: Icon, badge }) => {
                                        const isActive = href === current;
                                        return (_jsx("li", { children: _jsxs(Link, { href: href, onClick: () => setOpen(false), "aria-current": isActive ? "page" : undefined, className: cn("flex items-center gap-3 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors", focusRing, isActive
                                                    ? "bg-ak-accent-subtle text-ak-accent-text"
                                                    : "text-ak-body hover:bg-ak-surface-muted hover:text-ak-heading"), children: [_jsx(Icon, { size: 18, "aria-hidden": true, className: "shrink-0" }), _jsx("span", { className: "min-w-0 flex-1 truncate", children: label }), badge ? (_jsxs("span", { className: "rounded-full bg-ak-accent px-1.5 py-0.5 text-[11px] font-semibold leading-none text-ak-on-accent tabular-nums", children: [badge > 99 ? "99+" : badge, _jsx("span", { className: "sr-only", children: " waiting" })] })) : null] }) }, href));
                                    }) })] }, group.label ?? index))) }), footer && _jsx("div", { className: "shrink-0 border-t border-ak-border-hover px-6 py-3", children: footer })] })] }));
}
