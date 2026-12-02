"use client";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, RefreshCw, Search, TriangleAlert } from "lucide-react";
import { busyProps } from "./busy.js";
import { toneText } from "./tone.js";
import { Button } from "./ui/button.js";
import { cn } from "./ui/cn.js";
export const logLevelFilter = {
    param: "level",
    label: "Level",
    options: [
        { value: "all", label: "All" },
        { value: "error", label: "Errors" },
        { value: "warn", label: "Warnings" },
        { value: "auth", label: "Auth" },
    ],
};
export const logRangeFilter = {
    param: "since",
    label: "Time range",
    options: [
        { value: "15m", label: "15m" },
        { value: "1h", label: "1h" },
        { value: "6h", label: "6h" },
        { value: "24h", label: "24h" },
    ],
    defaultValue: "1h",
};
const defaultFilters = [logLevelFilter, logRangeFilter];
const POLL_MS = 30_000;
const LIMIT = 200;
// The endpoint passes on raw errors such as "fetch failed", which tell an admin nothing.
const LOAD_ERROR = "Logs could not be loaded. The log service did not answer.";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ak-accent";
const timeFormat = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    fractionalSecondDigits: 3,
    hourCycle: "h23",
});
const clockFormat = new Intl.DateTimeFormat("en-GB", { timeStyle: "medium", hourCycle: "h23" });
/** The colour a line's level gets. */
function lineTone(line) {
    // ponytail: a word match, not a parse. Read the level field if the apps log JSON everywhere.
    if (/error|exception|fatal/i.test(line))
        return toneText.danger;
    if (/warn/i.test(line))
        return toneText.warning;
    return "text-ak-body";
}
function initialValues(filters) {
    return Object.fromEntries(filters.map((f) => [f.param, f.defaultValue ?? f.options[0].value]));
}
/**
 * Recent pod logs from the app's Loki endpoint, newest first. Fetches when it
 * mounts and whenever a filter or the search changes, then every 30 seconds
 * while the tab is visible.
 */
export function LogViewer({ endpoint = "/api/admin/logs", filters = defaultFilters, }) {
    const [values, setValues] = useState(() => initialValues(filters));
    const [search, setSearch] = useState("");
    const [debounced, setDebounced] = useState("");
    const [data, setData] = useState(null);
    const [failed, setFailed] = useState(false);
    const [loading, setLoading] = useState(true);
    const [updatedAt, setUpdatedAt] = useState(null);
    const requestId = useRef(0);
    useEffect(() => {
        const timer = setTimeout(() => setDebounced(search.trim()), 400);
        return () => clearTimeout(timer);
    }, [search]);
    const query = new URLSearchParams({ ...values, search: debounced, limit: String(LIMIT) }).toString();
    const load = useCallback(async (quiet = false) => {
        const id = ++requestId.current;
        if (!quiet)
            setLoading(true);
        try {
            const res = await fetch(`${endpoint}?${query}`, { cache: "no-store" });
            const body = (await res.json());
            if (id !== requestId.current)
                return;
            if (!res.ok || !body.success || !body.data)
                throw new Error("no logs");
            setData(body.data);
            setFailed(false);
            setUpdatedAt(new Date());
        }
        catch {
            if (id !== requestId.current)
                return;
            setData(null);
            setFailed(true);
        }
        finally {
            if (id === requestId.current)
                setLoading(false);
        }
    }, [endpoint, query]);
    useEffect(() => {
        void load();
        const timer = setInterval(() => {
            if (!document.hidden)
                void load(true);
        }, POLL_MS);
        return () => {
            clearInterval(timer);
            // An answer to a query that is no longer on screen is dropped.
            requestId.current++;
        };
    }, [load]);
    const entries = data?.entries ?? [];
    return (_jsxs("div", { children: [_jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [filters.map((filter) => (_jsx("div", { role: "group", "aria-label": filter.label, className: "flex flex-wrap rounded-lg border border-ak-border-hover p-0.5", children: filter.options.map((option) => {
                            const selected = values[filter.param] === option.value;
                            return (_jsx("button", { type: "button", "aria-pressed": selected, onClick: () => setValues((v) => ({ ...v, [filter.param]: option.value })), className: cn("rounded-md px-2.5 py-1 text-xs font-medium transition-colors", focusRing, selected
                                    ? "bg-ak-accent-subtle text-ak-accent-text"
                                    : "text-ak-label hover:bg-ak-surface-muted hover:text-ak-heading"), children: option.label }, option.value));
                        }) }, filter.param))), _jsxs("div", { className: "relative min-w-44 flex-1", children: [_jsx(Search, { size: 14, "aria-hidden": true, className: "pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ak-muted" }), _jsx("input", { type: "search", value: search, onChange: (e) => setSearch(e.target.value), placeholder: "Search logs", "aria-label": "Search logs", className: "w-full rounded-lg border border-ak-border-input bg-ak-surface py-1.5 pr-3 pl-8 text-sm text-ak-heading placeholder:text-ak-label focus:border-ak-accent focus:ring-1 focus:ring-ak-accent focus:outline-none" })] }), _jsxs(Button, { variant: "secondary", onClick: () => void load(), ...busyProps(loading), children: [_jsx(RefreshCw, { size: 14, "aria-hidden": true, className: cn(loading && "animate-spin") }), "Refresh"] })] }), updatedAt && (_jsxs("p", { className: "mt-2 text-xs text-ak-label", children: ["Updated ", clockFormat.format(updatedAt), ", refreshes every 30 seconds"] })), failed && (_jsxs("p", { role: "alert", className: "mt-4 flex items-center gap-1.5 text-sm text-ak-danger-text", children: [_jsx(TriangleAlert, { size: 14, "aria-hidden": true, className: "shrink-0" }), LOAD_ERROR] })), loading && !data && !failed && (_jsxs("p", { className: "mt-4 flex items-center gap-2 py-6 text-sm text-ak-label", children: [_jsx(Loader2, { size: 14, "aria-hidden": true, className: "animate-spin" }), "Loading logs\u2026"] })), data && entries.length === 0 && (_jsx("p", { className: "mt-4 py-6 text-sm text-ak-label", children: "No log entries match these filters." })), entries.length > 0 && (_jsxs(_Fragment, { children: [_jsx("div", { className: "mt-4 max-h-112 overflow-auto rounded-lg border border-ak-border-hover bg-ak-surface-muted", children: _jsxs("table", { className: "w-full text-left font-mono text-xs", children: [_jsx("caption", { className: "sr-only", children: "Log entries, newest first" }), _jsx("thead", { className: "sticky top-0 bg-ak-surface-muted text-ak-label shadow-[0_1px_0_var(--color-ak-border-hover)]", children: _jsxs("tr", { children: [_jsx("th", { scope: "col", className: "px-3 py-2 font-medium", children: "Time" }), _jsx("th", { scope: "col", className: "px-3 py-2 font-medium max-sm:hidden", children: "Pod" }), _jsx("th", { scope: "col", className: "w-full px-3 py-2 font-medium", children: "Message" })] }) }), _jsx("tbody", { children: entries.map((entry, i) => (_jsxs("tr", { className: "border-t border-ak-border align-top", children: [_jsxs("td", { className: "px-3 py-1.5 whitespace-nowrap text-ak-label tabular-nums", children: [_jsx("time", { dateTime: entry.timestamp, children: timeFormat.format(new Date(entry.timestamp)) }), _jsx("span", { className: "block max-w-24 truncate sm:hidden", title: entry.pod, children: entry.pod })] }), _jsx("td", { className: "px-3 py-1.5 text-ak-label max-sm:hidden", children: _jsx("span", { className: "block max-w-40 truncate", title: entry.pod, children: entry.pod }) }), _jsx("td", { className: cn("px-3 py-1.5 whitespace-pre-wrap wrap-anywhere", lineTone(entry.line)), children: entry.line })] }, `${entry.timestamp}-${entry.pod}-${i}`))) })] }) }), _jsxs("div", { className: "mt-2 flex flex-wrap items-start justify-between gap-x-4 gap-y-2 text-xs text-ak-label", children: [_jsx("p", { children: entries.length < (data?.total ?? 0)
                                    ? `${entries.length} of ${data?.total} entries, newest first`
                                    : `${entries.length} ${entries.length === 1 ? "entry" : "entries"}, newest first` }), data?.query && (_jsxs("details", { className: "max-w-full", children: [_jsx("summary", { className: cn("cursor-pointer rounded hover:text-ak-heading", focusRing), children: "LogQL query" }), _jsx("pre", { className: "mt-2 overflow-x-auto rounded-lg bg-ak-surface-muted p-2 font-mono text-ak-body", children: data.query })] }))] })] }))] }));
}
