"use client";

import { useState, useTransition } from "react";
import { Activity, Check, CircleCheck, CircleX, RefreshCw, Trash2, TriangleAlert } from "lucide-react";
import { busyProps } from "./busy.js";
import { useConfirm } from "./confirm.js";
import { formatDateTime, formatNumber } from "./format.js";
import { Stats } from "./stats.js";
import { StatusBadge, statusLabel } from "./status-badge.js";
import { toneText, type Tone } from "./tone.js";
import { Button } from "./ui/button.js";
import { cn } from "./ui/cn.js";

/*
 * The panels of an admin's System page. They draw the result and own the
 * button; the app owns the endpoint or the server action behind each one.
 */

/** The part of an app's `ActionResult` these panels read. */
type Result<T> = { success: boolean; data?: T; error?: string };

const REQUEST_FAILED = "The request failed. Check your connection and retry.";

// ─── Health check ───────────────────────────────────────────────────

export interface HealthCheck {
  status: "ok" | "error";
  latencyMs?: number;
  error?: string;
}

/** What the health endpoint answers, with 200 when healthy and 503 when degraded. */
export interface HealthReport {
  status: "ok" | "degraded";
  /** One entry per dependency: `database`, `redis`, ... */
  checks: Record<string, HealthCheck>;
  timestamp: string;
}

const healthTones: Record<string, Tone> = { ok: "success", degraded: "danger", error: "danger" };

/** Runs the app's health check on demand and shows each dependency's answer. */
export function SystemHealthPanel({ endpoint = "/api/health" }: { endpoint?: string }) {
  const [report, setReport] = useState<HealthReport | null>(null);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();

  function runCheck() {
    startTransition(async () => {
      try {
        // A degraded app answers 503 with the same body, so read it whatever the status.
        const res = await fetch(endpoint, { cache: "no-store" });
        const body = (await res.json()) as HealthReport;
        if (!body?.checks) throw new Error("not a health report");
        setReport(body);
        setFailed(false);
      } catch {
        setFailed(true);
      }
    });
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={runCheck} {...busyProps(pending)}>
          <Activity size={14} aria-hidden />
          {pending ? "Checking…" : "Run health check"}
        </Button>
        <div role="status">
          {report && !pending && (
            <StatusBadge status={report.status} tones={healthTones}>
              {report.status === "ok" ? "All checks pass" : "Degraded"}
            </StatusBadge>
          )}
        </div>
      </div>

      {failed && (
        <p role="alert" className="mt-3 flex items-center gap-1.5 text-sm text-ak-danger-text">
          <TriangleAlert size={14} aria-hidden className="shrink-0" />
          The health check did not answer. The app may be down or restarting.
        </p>
      )}

      {report && (
        <>
          <ul className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(12rem,1fr))] gap-3">
            {Object.entries(report.checks).map(([name, check]) => (
              <li key={name} className="rounded-lg border border-ak-border-hover px-3 py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-ak-heading">{statusLabel(name)}</span>
                  <StatusBadge status={check.status} tones={healthTones}>
                    {check.status === "ok" ? "OK" : "Error"}
                  </StatusBadge>
                </div>
                {check.latencyMs !== undefined && (
                  <p className="mt-1 text-xs text-ak-label tabular-nums">{check.latencyMs} ms</p>
                )}
                {check.error && (
                  <p className={cn("mt-1 text-xs wrap-anywhere", toneText.danger)}>{check.error}</p>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-ak-label">Checked {formatDateTime(report.timestamp)}</p>
        </>
      )}
    </div>
  );
}

// ─── Cache health ───────────────────────────────────────────────────

/** The shared "use cache" store, as `@facilitra/next-cache-handler`'s health read reports it. */
export interface CacheHealth {
  connected: boolean;
  /** The release the keys belong to. */
  version: string | null;
  prefix: string;
  keyCount: number;
  latencyMs: number | null;
  error?: string;
}

/** A long value cut to its tile, whole on hover. */
function Clipped({ children }: { children: string }) {
  return (
    <span className="block truncate font-mono text-sm" title={children}>
      {children}
    </span>
  );
}

/**
 * Whether the pods share the Redis cache, and how much is in it for this
 * release. Render it with the server's first reading; Refresh asks again.
 */
export function CacheHealthPanel({
  initial,
  refresh,
}: {
  initial: CacheHealth;
  /** A server action that reads the cache health again. */
  refresh: () => Promise<Result<CacheHealth>>;
}) {
  const [health, setHealth] = useState(initial);
  const [failed, setFailed] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function check() {
    startTransition(async () => {
      try {
        const res = await refresh();
        if (res.success && res.data) {
          setHealth(res.data);
          setFailed(null);
        } else {
          setFailed(res.error ?? "The cache could not be checked.");
        }
      } catch {
        setFailed(REQUEST_FAILED);
      }
    });
  }

  const Icon = health.connected ? CircleCheck : CircleX;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <p
          className={cn(
            "flex items-center gap-1.5 text-sm font-medium",
            toneText[health.connected ? "success" : "danger"],
          )}
        >
          <Icon size={16} aria-hidden className="shrink-0" />
          {health.connected
            ? "Redis connected"
            : "Redis unreachable: each pod is caching in its own memory"}
        </p>
        <Button variant="secondary" onClick={check} {...busyProps(pending)}>
          <RefreshCw size={14} aria-hidden className={cn(pending && "animate-spin")} />
          {pending ? "Checking…" : "Refresh"}
        </Button>
      </div>

      <Stats
        className="mt-4 mb-0"
        items={[
          { label: "Cached entries", value: formatNumber(health.keyCount) },
          {
            label: "Ping latency",
            value: health.latencyMs === null ? "–" : `${health.latencyMs} ms`,
          },
          { label: "Release", value: <Clipped>{health.version ?? "unversioned"}</Clipped> },
          { label: "Key namespace", value: <Clipped>{health.prefix}</Clipped> },
        ]}
      />

      {health.error && (
        <p className={cn("mt-3 text-xs wrap-anywhere", toneText.danger)}>{health.error}</p>
      )}
      {health.connected && health.keyCount === 0 && (
        <p className="mt-3 text-xs text-ak-label">
          Connected, but nothing is cached for this release yet. Open a few cached pages, then
          refresh.
        </p>
      )}
      {failed && (
        <p role="alert" className="mt-3 text-sm text-ak-danger-text">
          {failed}
        </p>
      )}
    </div>
  );
}

// ─── Purge ──────────────────────────────────────────────────────────

/** Asks first, then drops every server-side cache and says which ones went. */
export function PurgeCacheButton({
  purge,
}: {
  /** A server action that purges and returns the names of what it purged. */
  purge: () => Promise<Result<{ purged: string[] }>>;
}) {
  const confirm = useConfirm();
  const [pending, startTransition] = useTransition();
  const [outcome, setOutcome] = useState<{ ok: boolean; text: string } | null>(null);

  async function handleClick() {
    const ok = await confirm({
      title: "Purge every cache?",
      description:
        "All cached pages and queries are dropped. The site rebuilds them on the next visits and is slower until it has.",
      confirmLabel: "Purge caches",
    });
    if (!ok) return;
    setOutcome(null);
    startTransition(async () => {
      try {
        const res = await purge();
        const purged = res.data?.purged ?? [];
        setOutcome(
          res.success
            ? { ok: true, text: purged.length ? `Purged: ${purged.join(", ")}` : "Purged" }
            : { ok: false, text: `Not purged: ${res.error ?? "something went wrong"}` },
        );
      } catch {
        setOutcome({ ok: false, text: `Not purged: ${REQUEST_FAILED}` });
      }
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="secondary" onClick={handleClick} {...busyProps(pending)}>
        <Trash2 size={14} aria-hidden />
        {pending ? "Purging…" : "Purge all caches"}
      </Button>
      <p role="status" className="text-xs">
        {outcome && (
          <span
            className={cn(
              "flex items-center gap-1",
              outcome.ok ? toneText.success : "text-ak-danger-text",
            )}
          >
            {outcome.ok ? (
              <Check size={12} aria-hidden className="shrink-0" />
            ) : (
              <TriangleAlert size={12} aria-hidden className="shrink-0" />
            )}
            {outcome.text}
          </span>
        )}
      </p>
    </div>
  );
}
