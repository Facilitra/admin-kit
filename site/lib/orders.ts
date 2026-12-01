import { parseListParams } from "@facilitra/admin-kit/list-url";

/** Fake data for the live demos. Deterministic, so the static build and the browser agree. */

export type OrderStatus = "paid" | "pending" | "refunded" | "failed";

export interface Order {
  id: string;
  customer: string;
  email: string;
  status: OrderStatus;
  /** Cents. */
  total: number;
  /** ISO timestamp. */
  createdAt: string;
}

const FIRST = ["Ana", "Bruno", "Carla", "Diego", "Elena", "Fábio", "Greta", "Hugo", "Inés", "Jonas", "Karin", "Luis", "Marta", "Nico"];
const LAST = ["Silva", "Ahmed", "Okafor", "Novak", "Rossi", "Tanaka", "Moreau"];
const STATUS_CYCLE: OrderStatus[] = ["paid", "paid", "pending", "paid", "refunded", "paid", "failed"];
const NEWEST = Date.UTC(2026, 10, 30, 15, 0);

const plain = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** 42 orders, newest first. */
export const ORDERS: Order[] = Array.from({ length: 42 }, (_, i) => {
  const first = FIRST[i % FIRST.length];
  const last = LAST[(i * 3) % LAST.length];
  return {
    id: `ORD-${1042 - i}`,
    customer: `${first} ${last}`,
    email: `${plain(first)}.${plain(last)}@example.com`,
    status: STATUS_CYCLE[i % STATUS_CYCLE.length],
    total: 1900 + ((i * 7919) % 48000),
    createdAt: new Date(NEWEST - i * 9 * 3_600_000 - (i % 5) * 47 * 60_000).toISOString(),
  };
});

export const PAGE_SIZE = 8;

const SORTABLE = ["createdAt", "total", "customer"] as const;
type SortKey = (typeof SORTABLE)[number];

/**
 * What a server page would do with its searchParams: search, count, filter,
 * sort, page. `orders` is the demo's current rows, which its actions change.
 */
export function queryOrders(
  params: Record<string, string | undefined>,
  orders: Order[] = ORDERS,
): {
  rows: Order[];
  total: number;
  page: number;
  totalPages: number;
  counts: Record<"all" | OrderStatus, number>;
  /** Cents per status, over the same rows as `counts`. */
  sums: Record<OrderStatus, number>;
} {
  const { page, q, sortBy, order } = parseListParams(params);

  const needle = q?.toLowerCase();
  const found = needle
    ? orders.filter((o) => [o.customer, o.email, o.id].some((f) => f.toLowerCase().includes(needle)))
    : orders;

  // Counted after the search and before the status filter, so each tab says
  // how many rows it would show.
  const counts = { all: found.length, paid: 0, pending: 0, refunded: 0, failed: 0 };
  const sums = { paid: 0, pending: 0, refunded: 0, failed: 0 };
  for (const o of found) {
    counts[o.status]++;
    sums[o.status] += o.total;
  }

  const status = params.status;
  const filtered = !status || status === "all" ? found : found.filter((o) => o.status === status);

  const known = SORTABLE.includes(sortBy as SortKey);
  const key: SortKey = known ? (sortBy as SortKey) : "createdAt";
  const dir = known && order === "asc" ? 1 : -1;
  const sorted = [...filtered].sort((a, b) => {
    const x = a[key];
    const y = b[key];
    return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y))) * dir;
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  return {
    rows: sorted.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    total: sorted.length,
    page: current,
    totalPages,
    counts,
    sums,
  };
}

/** A pretend "mark paid" server action: succeeds after a beat, except on an order whose payment failed. */
export function fakeAction(order: Order): Promise<{ success: boolean; error?: string }> {
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve(
          order.status === "failed"
            ? { success: false, error: "The card was declined again." }
            : { success: true },
        ),
      400,
    ),
  );
}
