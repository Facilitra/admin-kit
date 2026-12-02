"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, RefreshCw, Search, TriangleAlert } from "lucide-react";
import { busyProps } from "./busy.js";
import { toneText } from "./tone.js";
import { Button } from "./ui/button.js";
import { cn } from "./ui/cn.js";

export interface LogEntry {
  timestamp: string;
  pod: string;
  line: string;
}

/** What the logs endpoint answers. `query` is the LogQL it ran. */
export interface LogResponse {
  success: boolean;
  data?: { entries: LogEntry[]; query: string; total: number };
  error?: string;
}

/** A row of toggle buttons above the logs. The selected value goes to the endpoint as `param`. */
export interface LogFilter {
  param: string;
  /** Names the group for assistive tech. */
  label: string;
  options: { value: string; label: string }[];
  /** Defaults to the first option. */
  defaultValue?: string;
}

export const logLevelFilter: LogFilter = {
  param: "level",
  label: "Level",
  options: [
    { value: "all", label: "All" },
    { value: "error", label: "Errors" },
    { value: "warn", label: "Warnings" },
    { value: "auth", label: "Auth" },
  ],
};

export const logRangeFilter: LogFilter = {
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

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ak-accent";

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  fractionalSecondDigits: 3,
  hourCycle: "h23",
});

const clockFormat = new Intl.DateTimeFormat("en-GB", { timeStyle: "medium", hourCycle: "h23" });

/** The colour a line's level gets. */
function lineTone(line: string): string {
  // ponytail: a word match, not a parse. Read the level field if the apps log JSON everywhere.
  if (/error|exception|fatal/i.test(line)) return toneText.danger;
  if (/warn/i.test(line)) return toneText.warning;
  return "text-ak-body";
}

function initialValues(filters: LogFilter[]): Record<string, string> {
  return Object.fromEntries(filters.map((f) => [f.param, f.defaultValue ?? f.options[0]!.value]));
}

/**
 * Recent pod logs from the app's Loki endpoint, newest first. Fetches when it
 * mounts and whenever a filter or the search changes, then every 30 seconds
 * while the tab is visible.
 */
export function LogViewer({
  endpoint = "/api/admin/logs",
  filters = defaultFilters,
}: {
  /** Answers `GET ?<each filter's param>=…&search=…&limit=…` with a `LogResponse`. */
  endpoint?: string;
  /** Defaults to level and time range. Extend them with the endpoint's own params. */
  filters?: LogFilter[];
}) {
  const [values, setValues] = useState(() => initialValues(filters));
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [data, setData] = useState<LogResponse["data"] | null>(null);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const requestId = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(search.trim()), 400);
    return () => clearTimeout(timer);
  }, [search]);

  const query = new URLSearchParams({ ...values, search: debounced, limit: String(LIMIT) }).toString();

  const load = useCallback(
    async (quiet = false) => {
      const id = ++requestId.current;
      if (!quiet) setLoading(true);
      try {
        const res = await fetch(`${endpoint}?${query}`, { cache: "no-store" });
        const body = (await res.json()) as LogResponse;
        if (id !== requestId.current) return;
        if (!res.ok || !body.success || !body.data) throw new Error("no logs");
        setData(body.data);
        setFailed(false);
        setUpdatedAt(new Date());
      } catch {
        if (id !== requestId.current) return;
        setData(null);
        setFailed(true);
      } finally {
        if (id === requestId.current) setLoading(false);
      }
    },
    [endpoint, query],
  );

  useEffect(() => {
    void load();
    const timer = setInterval(() => {
      if (!document.hidden) void load(true);
    }, POLL_MS);
    return () => {
      clearInterval(timer);
      // An answer to a query that is no longer on screen is dropped.
      requestId.current++;
    };
  }, [load]);

  const entries = data?.entries ?? [];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {filters.map((filter) => (
          <div
            key={filter.param}
            role="group"
            aria-label={filter.label}
            className="flex flex-wrap rounded-lg border border-ak-border-hover p-0.5"
          >
            {filter.options.map((option) => {
              const selected = values[filter.param] === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setValues((v) => ({ ...v, [filter.param]: option.value }))}
                  className={cn(
                    "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                    focusRing,
                    selected
                      ? "bg-ak-accent-subtle text-ak-accent-text"
                      : "text-ak-label hover:bg-ak-surface-muted hover:text-ak-heading",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        ))}

        <div className="relative min-w-44 flex-1">
          <Search
            size={14}
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ak-muted"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search logs"
            aria-label="Search logs"
            className="w-full rounded-lg border border-ak-border-input bg-ak-surface py-1.5 pr-3 pl-8 text-sm text-ak-heading placeholder:text-ak-label focus:border-ak-accent focus:ring-1 focus:ring-ak-accent focus:outline-none"
          />
        </div>

        <Button variant="secondary" onClick={() => void load()} {...busyProps(loading)}>
          <RefreshCw size={14} aria-hidden className={cn(loading && "animate-spin")} />
          Refresh
        </Button>
      </div>

      {updatedAt && (
        <p className="mt-2 text-xs text-ak-label">
          Updated {clockFormat.format(updatedAt)}, refreshes every 30 seconds
        </p>
      )}

      {failed && (
        <p role="alert" className="mt-4 flex items-center gap-1.5 text-sm text-ak-danger-text">
          <TriangleAlert size={14} aria-hidden className="shrink-0" />
          {LOAD_ERROR}
        </p>
      )}

      {loading && !data && !failed && (
        <p className="mt-4 flex items-center gap-2 py-6 text-sm text-ak-label">
          <Loader2 size={14} aria-hidden className="animate-spin" />
          Loading logs…
        </p>
      )}

      {data && entries.length === 0 && (
        <p className="mt-4 py-6 text-sm text-ak-label">No log entries match these filters.</p>
      )}

      {entries.length > 0 && (
        <>
          <div className="mt-4 max-h-112 overflow-auto rounded-lg border border-ak-border-hover bg-ak-surface-muted">
            <table className="w-full text-left font-mono text-xs">
              <caption className="sr-only">Log entries, newest first</caption>
              <thead className="sticky top-0 bg-ak-surface-muted text-ak-label shadow-[0_1px_0_var(--color-ak-border-hover)]">
                <tr>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Time
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium max-sm:hidden">
                    Pod
                  </th>
                  <th scope="col" className="w-full px-3 py-2 font-medium">
                    Message
                  </th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, i) => (
                  <tr key={`${entry.timestamp}-${entry.pod}-${i}`} className="border-t border-ak-border align-top">
                    <td className="px-3 py-1.5 whitespace-nowrap text-ak-label tabular-nums">
                      <time dateTime={entry.timestamp}>{timeFormat.format(new Date(entry.timestamp))}</time>
                      {/* On a phone the message needs the width: the pod goes under the time. */}
                      <span className="block max-w-24 truncate sm:hidden" title={entry.pod}>
                        {entry.pod}
                      </span>
                    </td>
                    <td className="px-3 py-1.5 text-ak-label max-sm:hidden">
                      <span className="block max-w-40 truncate" title={entry.pod}>
                        {entry.pod}
                      </span>
                    </td>
                    <td className={cn("px-3 py-1.5 whitespace-pre-wrap wrap-anywhere", lineTone(entry.line))}>
                      {entry.line}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-2 flex flex-wrap items-start justify-between gap-x-4 gap-y-2 text-xs text-ak-label">
            <p>
              {entries.length < (data?.total ?? 0)
                ? `${entries.length} of ${data?.total} entries, newest first`
                : `${entries.length} ${entries.length === 1 ? "entry" : "entries"}, newest first`}
            </p>
            {data?.query && (
              <details className="max-w-full">
                <summary className={cn("cursor-pointer rounded hover:text-ak-heading", focusRing)}>
                  LogQL query
                </summary>
                <pre className="mt-2 overflow-x-auto rounded-lg bg-ak-surface-muted p-2 font-mono text-ak-body">
                  {data.query}
                </pre>
              </details>
            )}
          </div>
        </>
      )}
    </div>
  );
}
