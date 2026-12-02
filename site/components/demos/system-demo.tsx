"use client";

import { LogViewer, logLevelFilter, logRangeFilter, type LogEntry } from "@facilitra/admin-kit/log-viewer";
import { Section } from "@facilitra/admin-kit/section";
import {
  CacheHealthPanel,
  PurgeCacheButton,
  SystemHealthPanel,
  type CacheHealth,
} from "@facilitra/admin-kit/system";

/*
 * The health check and the log viewer fetch an app endpoint, and this site is
 * static files on GitHub Pages. The demo answers those two URLs in the browser
 * instead; every other request goes to the network as usual.
 */

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const between = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));

let healthRuns = 0;

function healthReport() {
  healthRuns++;
  // Every second run, Redis is down: the panel's degraded state.
  const redisDown = healthRuns % 2 === 0;
  return {
    status: redisDown ? "degraded" : "ok",
    checks: {
      database: { status: "ok", latencyMs: between(2, 9) },
      redis: redisDown
        ? { status: "error", error: "connect ECONNREFUSED 10.0.3.14:6379" }
        : { status: "ok", latencyMs: between(1, 3) },
      storage: { status: "ok", latencyMs: between(18, 40) },
    },
    timestamp: new Date().toISOString(),
  };
}

const PODS = ["shop-web-7d9f8-x2k4p", "shop-web-7d9f8-q8m1z", "shop-worker-5c6b4-n7v2d"];
const LINES = [
  "GET /orders 200 in 84ms",
  "GET /products?page=2 200 in 41ms",
  "POST /api/checkout 201 in 312ms",
  "[auth] sign-in succeeded for user_8812",
  "[auth] magic link sent to a***@example.com",
  "[auth] sign-in failed: code expired",
  "WARN slow query (1204ms): select * from orders where status = $1",
  "WARN cache miss storm: 48 misses in 10s on products:list",
  "ERROR TypeError: Cannot read properties of undefined (reading 'total') at OrderSummary",
  'ERROR stripe webhook rejected: {"type":"invoice.payment_failed","reason":"signature"}',
  "job digest.send done in 2.4s (812 emails)",
  "revalidated tag products",
];

// A day of entries, newest first, made once per visit.
const LOG: LogEntry[] = Array.from({ length: 160 }, (_, i) => ({
  timestamp: new Date(Date.now() - i * 9 * 60_000 - between(0, 50_000)).toISOString(),
  pod: PODS[i % 7 === 0 ? 2 : i % 2]!,
  line: LINES[(i * 7) % LINES.length]!,
}));

const SINCE_MS: Record<string, number> = { "15m": 15, "1h": 60, "6h": 360, "24h": 1440 };

function logAnswer(params: URLSearchParams) {
  const level = params.get("level") ?? "all";
  const search = (params.get("search") ?? "").toLowerCase();
  const from = Date.now() - (SINCE_MS[params.get("since") ?? "1h"] ?? 60) * 60_000;
  const pattern = { error: /error/i, warn: /warn/i, auth: /\[auth\]/ }[level];
  const matches = LOG.filter(
    (e) =>
      Date.parse(e.timestamp) >= from &&
      (!pattern || pattern.test(e.line)) &&
      (!search || e.line.toLowerCase().includes(search)),
  );
  const filter = level === "all" ? "" : ` |~ "(?i)${level}"`;
  return {
    success: true,
    data: {
      entries: matches.slice(0, Number(params.get("limit") ?? 200)),
      query: `{app="shop"}${filter}${search ? ` |= "${search}"` : ""}`,
      total: matches.length,
    },
  };
}

if (typeof window !== "undefined" && !("demoApi" in window.fetch)) {
  const network = window.fetch.bind(window);
  window.fetch = Object.assign(
    async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = new URL(input instanceof Request ? input.url : input, location.href);
      if (url.pathname === "/demo-api/health") {
        await wait(500);
        const report = healthReport();
        return Response.json(report, { status: report.status === "ok" ? 200 : 503 });
      }
      if (url.pathname === "/demo-api/logs") {
        await wait(250);
        return Response.json(logAnswer(url.searchParams));
      }
      return network(input, init);
    },
    { demoApi: true },
  );
}

// The cache demo's stand-ins for the app's server actions. A purge empties it,
// and each refresh finds a few pages cached again.
let cachedEntries = 1842;

function reading(): CacheHealth {
  return {
    connected: true,
    version: "v2.14.0",
    prefix: "shop:usecache:v2.14.0:",
    keyCount: cachedEntries,
    latencyMs: between(1, 3),
  };
}

async function refreshCacheHealth() {
  await wait(400);
  cachedEntries += cachedEntries === 0 ? 0 : between(3, 20);
  return { success: true, data: reading() };
}

async function purgeCaches() {
  await wait(700);
  cachedEntries = 0;
  return { success: true, data: { purged: ["orders", "products", "layout"] } };
}

// Fixed, not random: the page is prerendered, and the browser must render the same.
const initialReading = { ...reading(), latencyMs: 2 };

export function SystemDemo() {
  return (
    <>
      <Section title="Health status" description="Run it twice: the second run finds Redis down.">
        <Panel>
          <SystemHealthPanel endpoint="/demo-api/health" />
        </Panel>
      </Section>
      <Section
        title="Cache health"
        description="Shared Redis cache for “use cache” data, namespaced per release."
      >
        <Panel>
          <CacheHealthPanel initial={initialReading} refresh={refreshCacheHealth} />
        </Panel>
      </Section>
      <Section
        title="Cache management"
        description="Purge, then refresh the cache health above: it starts again from zero."
      >
        <Panel>
          <PurgeCacheButton purge={purgeCaches} />
        </Panel>
      </Section>
    </>
  );
}

export function LogsDemo() {
  return (
    <LogViewer
      endpoint="/demo-api/logs"
      filters={[logLevelFilter, { ...logRangeFilter, defaultValue: "6h" }]}
    />
  );
}

/** What an app's Card does around each panel. The kit's own Card is internal. */
function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-ak-border-hover bg-ak-surface p-4 md:p-5">{children}</div>
  );
}
