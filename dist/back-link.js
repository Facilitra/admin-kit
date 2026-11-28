"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Suspense, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
const key = (pathname) => `admin-kit:list:${pathname}`;
/**
 * Remembers the query string of every admin page for this tab, so a back link
 * can return to the list as it was: same filter, search, sort and page.
 * Rendered once, in the admin layout.
 */
export function ListUrlMemory() {
    return (_jsx(Suspense, { fallback: null, children: _jsx(ListUrlMemoryInner, {}) }));
}
function ListUrlMemoryInner() {
    const pathname = usePathname();
    const query = useSearchParams().toString();
    useEffect(() => {
        try {
            if (query)
                sessionStorage.setItem(key(pathname), query);
            else
                sessionStorage.removeItem(key(pathname));
        }
        catch {
            // Storage can be blocked. The back link then goes to the plain list.
        }
    }, [pathname, query]);
    return null;
}
/** A link back to a list that restores the filters the admin left it with. */
export function BackLink({ href, children }) {
    const router = useRouter();
    return (_jsxs(Link, { href: href, onClick: (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0)
                return;
            let query = null;
            try {
                query = sessionStorage.getItem(key(href));
            }
            catch {
                // fall through to the plain href
            }
            if (!query)
                return;
            e.preventDefault();
            router.push(`${href}?${query}`);
        }, className: "mb-4 inline-flex items-center gap-1.5 rounded text-sm font-medium text-ak-label transition-colors hover:text-ak-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ak-accent", children: [_jsx(ArrowLeft, { size: 14, "aria-hidden": true }), children] }));
}
