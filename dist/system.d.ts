/** The part of an app's `ActionResult` these panels read. */
type Result<T> = {
    success: boolean;
    data?: T;
    error?: string;
};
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
/** Runs the app's health check on demand and shows each dependency's answer. */
export declare function SystemHealthPanel({ endpoint }: {
    endpoint?: string;
}): import("react").JSX.Element;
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
/**
 * Whether the pods share the Redis cache, and how much is in it for this
 * release. Render it with the server's first reading; Refresh asks again.
 */
export declare function CacheHealthPanel({ initial, refresh, }: {
    initial: CacheHealth;
    /** A server action that reads the cache health again. */
    refresh: () => Promise<Result<CacheHealth>>;
}): import("react").JSX.Element;
/** Asks first, then drops every server-side cache and says which ones went. */
export declare function PurgeCacheButton({ purge, }: {
    /** A server action that purges and returns the names of what it purged. */
    purge: () => Promise<Result<{
        purged: string[];
    }>>;
}): import("react").JSX.Element;
export {};
