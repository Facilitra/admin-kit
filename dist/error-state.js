"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { TriangleAlert } from "lucide-react";
import { Button } from "./ui/button.js";
import { Card } from "./ui/card.js";
/**
 * What a page shows when its data could not be loaded. Not the empty state:
 * "no rows" and "we could not ask" must never look the same.
 */
export function ErrorState({ title = "This could not be loaded", hint = "The data did not come back. Nothing was changed. Try again in a moment.", onRetry, }) {
    const router = useRouter();
    const [pending, startTransition] = useTransition();
    return (_jsx("div", { role: "alert", children: _jsxs(Card, { className: "flex flex-col items-center px-6 py-12 text-center", children: [_jsx(TriangleAlert, { size: 22, "aria-hidden": true, className: "text-red-600 dark:text-red-400" }), _jsx("p", { className: "mt-3 text-sm font-semibold text-ak-heading", children: title }), _jsx("p", { className: "mt-1 max-w-sm text-sm text-ak-label text-pretty", children: hint }), _jsx(Button, { variant: "secondary", className: "mt-4", loading: pending, onClick: () => startTransition(() => (onRetry ? onRetry() : router.refresh())), children: "Try again" })] }) }));
}
