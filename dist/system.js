"use client";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useTransition } from "react";
import { Activity, Check, CircleCheck, CircleX, RefreshCw, Trash2, TriangleAlert } from "lucide-react";
import { busyProps } from "./busy.js";
import { useConfirm } from "./confirm.js";
import { formatDateTime, formatNumber } from "./format.js";
import { Stats } from "./stats.js";
import { StatusBadge, statusLabel } from "./status-badge.js";
import { toneText } from "./tone.js";
import { Button } from "./ui/button.js";
import { cn } from "./ui/cn.js";
const REQUEST_FAILED = "The request failed. Check your connection and retry.";
const healthTones = { ok: "success", degraded: "danger", error: "danger" };
/** Runs the app's health check on demand and shows each dependency's answer. */
export function SystemHealthPanel({ endpoint = "/api/health" }) {
    const [report, setReport] = useState(null);
    const [failed, setFailed] = useState(false);
    const [pending, startTransition] = useTransition();
    function runCheck() {
        startTransition(async () => {
            try {
                // A degraded app answers 503 with the same body, so read it whatever the status.
                const res = await fetch(endpoint, { cache: "no-store" });
                const body = (await res.json());
                if (!body?.checks)
                    throw new Error("not a health report");
                setReport(body);
                setFailed(false);
            }
            catch {
                setFailed(true);
            }
        });
    }
    return (_jsxs("div", { children: [_jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [_jsxs(Button, { onClick: runCheck, ...busyProps(pending), children: [_jsx(Activity, { size: 14, "aria-hidden": true }), pending ? "Checking…" : "Run health check"] }), _jsx("div", { role: "status", children: report && !pending && (_jsx(StatusBadge, { status: report.status, tones: healthTones, children: report.status === "ok" ? "All checks pass" : "Degraded" })) })] }), failed && (_jsxs("p", { role: "alert", className: "mt-3 flex items-center gap-1.5 text-sm text-ak-danger-text", children: [_jsx(TriangleAlert, { size: 14, "aria-hidden": true, className: "shrink-0" }), "The health check did not answer. The app may be down or restarting."] })), report && (_jsxs(_Fragment, { children: [_jsx("ul", { className: "mt-4 grid grid-cols-[repeat(auto-fit,minmax(12rem,1fr))] gap-3", children: Object.entries(report.checks).map(([name, check]) => (_jsxs("li", { className: "rounded-lg border border-ak-border-hover px-3 py-2.5", children: [_jsxs("div", { className: "flex items-center justify-between gap-2", children: [_jsx("span", { className: "text-sm font-semibold text-ak-heading", children: statusLabel(name) }), _jsx(StatusBadge, { status: check.status, tones: healthTones, children: check.status === "ok" ? "OK" : "Error" })] }), check.latencyMs !== undefined && (_jsxs("p", { className: "mt-1 text-xs text-ak-label tabular-nums", children: [check.latencyMs, " ms"] })), check.error && (_jsx("p", { className: cn("mt-1 text-xs wrap-anywhere", toneText.danger), children: check.error }))] }, name))) }), _jsxs("p", { className: "mt-3 text-xs text-ak-label", children: ["Checked ", formatDateTime(report.timestamp)] })] }))] }));
}
/** A long value cut to its tile, whole on hover. */
function Clipped({ children }) {
    return (_jsx("span", { className: "block truncate font-mono text-sm", title: children, children: children }));
}
/**
 * Whether the pods share the Redis cache, and how much is in it for this
 * release. Render it with the server's first reading; Refresh asks again.
 */
export function CacheHealthPanel({ initial, refresh, }) {
    const [health, setHealth] = useState(initial);
    const [failed, setFailed] = useState(null);
    const [pending, startTransition] = useTransition();
    function check() {
        startTransition(async () => {
            try {
                const res = await refresh();
                if (res.success && res.data) {
                    setHealth(res.data);
                    setFailed(null);
                }
                else {
                    setFailed(res.error ?? "The cache could not be checked.");
                }
            }
            catch {
                setFailed(REQUEST_FAILED);
            }
        });
    }
    const Icon = health.connected ? CircleCheck : CircleX;
    return (_jsxs("div", { children: [_jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [_jsxs("p", { className: cn("flex items-center gap-1.5 text-sm font-medium", toneText[health.connected ? "success" : "danger"]), children: [_jsx(Icon, { size: 16, "aria-hidden": true, className: "shrink-0" }), health.connected
                                ? "Redis connected"
                                : "Redis unreachable: each pod is caching in its own memory"] }), _jsxs(Button, { variant: "secondary", onClick: check, ...busyProps(pending), children: [_jsx(RefreshCw, { size: 14, "aria-hidden": true, className: cn(pending && "animate-spin") }), pending ? "Checking…" : "Refresh"] })] }), _jsx(Stats, { className: "mt-4 mb-0", items: [
                    { label: "Cached entries", value: formatNumber(health.keyCount) },
                    {
                        label: "Ping latency",
                        value: health.latencyMs === null ? "–" : `${health.latencyMs} ms`,
                    },
                    { label: "Release", value: _jsx(Clipped, { children: health.version ?? "unversioned" }) },
                    { label: "Key namespace", value: _jsx(Clipped, { children: health.prefix }) },
                ] }), health.error && (_jsx("p", { className: cn("mt-3 text-xs wrap-anywhere", toneText.danger), children: health.error })), health.connected && health.keyCount === 0 && (_jsx("p", { className: "mt-3 text-xs text-ak-label", children: "Connected, but nothing is cached for this release yet. Open a few cached pages, then refresh." })), failed && (_jsx("p", { role: "alert", className: "mt-3 text-sm text-ak-danger-text", children: failed }))] }));
}
// ─── Purge ──────────────────────────────────────────────────────────
/** Asks first, then drops every server-side cache and says which ones went. */
export function PurgeCacheButton({ purge, }) {
    const confirm = useConfirm();
    const [pending, startTransition] = useTransition();
    const [outcome, setOutcome] = useState(null);
    async function handleClick() {
        const ok = await confirm({
            title: "Purge every cache?",
            description: "All cached pages and queries are dropped. The site rebuilds them on the next visits and is slower until it has.",
            confirmLabel: "Purge caches",
        });
        if (!ok)
            return;
        setOutcome(null);
        startTransition(async () => {
            try {
                const res = await purge();
                const purged = res.data?.purged ?? [];
                setOutcome(res.success
                    ? { ok: true, text: purged.length ? `Purged: ${purged.join(", ")}` : "Purged" }
                    : { ok: false, text: `Not purged: ${res.error ?? "something went wrong"}` });
            }
            catch {
                setOutcome({ ok: false, text: `Not purged: ${REQUEST_FAILED}` });
            }
        });
    }
    return (_jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [_jsxs(Button, { variant: "secondary", onClick: handleClick, ...busyProps(pending), children: [_jsx(Trash2, { size: 14, "aria-hidden": true }), pending ? "Purging…" : "Purge all caches"] }), _jsx("p", { role: "status", className: "text-xs", children: outcome && (_jsxs("span", { className: cn("flex items-center gap-1", outcome.ok ? toneText.success : "text-ak-danger-text"), children: [outcome.ok ? (_jsx(Check, { size: 12, "aria-hidden": true, className: "shrink-0" })) : (_jsx(TriangleAlert, { size: 12, "aria-hidden": true, className: "shrink-0" })), outcome.text] })) })] }));
}
