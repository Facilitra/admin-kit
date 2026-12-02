import { afterEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { LogViewer, type LogResponse } from "../log-viewer.js";
import { CacheHealthPanel, SystemHealthPanel, type CacheHealth } from "../system.js";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | undefined;

function render(ui: React.ReactNode) {
  const host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  act(() => root!.render(ui));
  return host;
}

function button(host: HTMLElement, text: string) {
  return [...host.querySelectorAll("button")].find((b) => b.textContent?.includes(text))!;
}

afterEach(() => {
  act(() => root?.unmount());
  document.body.innerHTML = "";
  vi.unstubAllGlobals();
});

const json = (body: unknown, status = 200) =>
  Promise.resolve(new Response(JSON.stringify(body), { status }));

describe("LogViewer", () => {
  const logs = (line: string): LogResponse => ({
    success: true,
    data: { entries: [{ timestamp: "2026-12-02T10:00:00.000Z", pod: "web-1", line }], query: "{}", total: 1 },
  });

  it("asks with each filter's param and drops an answer the filters have moved past", async () => {
    let answerFirst!: (r: Response) => void;
    const fetch = vi
      .fn()
      .mockReturnValueOnce(new Promise<Response>((resolve) => (answerFirst = resolve)))
      .mockReturnValueOnce(json(logs("TypeError: second")));
    vi.stubGlobal("fetch", fetch);

    const host = render(<LogViewer endpoint="/logs" />);
    expect(fetch.mock.calls[0]![0]).toBe("/logs?level=all&since=1h&search=&limit=200");

    await act(async () => button(host, "Errors").click());
    expect(fetch.mock.calls[1]![0]).toBe("/logs?level=error&since=1h&search=&limit=200");

    // The first request answers last: its rows must not replace the second's.
    await act(async () => answerFirst(new Response(JSON.stringify(logs("stale answer")))));
    expect(host.textContent).toContain("TypeError: second");
    expect(host.textContent).not.toContain("stale answer");
    expect(button(host, "Errors").getAttribute("aria-pressed")).toBe("true");
  });

  it("says the logs could not be loaded instead of showing an empty list", async () => {
    vi.stubGlobal("fetch", vi.fn().mockReturnValue(json({ error: "fetch failed" }, 502)));
    const host = render(<LogViewer />);
    await act(async () => {});
    expect(host.querySelector('[role="alert"]')?.textContent).toContain("could not be loaded");
    expect(host.textContent).not.toContain("No log entries");
  });
});

describe("SystemHealthPanel", () => {
  it("reads a degraded app's 503 answer instead of calling it unreachable", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockReturnValue(
        json(
          {
            status: "degraded",
            checks: {
              database: { status: "ok", latencyMs: 4 },
              redis: { status: "error", error: "connect ECONNREFUSED" },
            },
            timestamp: "2026-12-02T10:00:00.000Z",
          },
          503,
        ),
      ),
    );
    const host = render(<SystemHealthPanel />);
    await act(async () => button(host, "Run health check").click());

    expect(host.querySelector('[role="status"]')?.textContent).toBe("Degraded");
    expect(host.textContent).toContain("connect ECONNREFUSED");
    expect(host.querySelector('[role="alert"]')).toBeNull();
  });
});

describe("CacheHealthPanel", () => {
  const reading: CacheHealth = {
    connected: true,
    version: "v1",
    prefix: "app:usecache:v1:",
    keyCount: 1204,
    latencyMs: 2,
  };

  it("keeps the last reading and says so when a refresh fails", async () => {
    const refresh = vi.fn().mockResolvedValue({ success: false, error: "Unauthorized" });
    const host = render(<CacheHealthPanel initial={reading} refresh={refresh} />);
    await act(async () => button(host, "Refresh").click());

    expect(host.textContent).toContain("1,204");
    expect(host.querySelector('[role="alert"]')?.textContent).toBe("Unauthorized");
  });
});
