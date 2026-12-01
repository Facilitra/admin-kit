import { describe, expect, it } from "vitest";
import { ORDERS, PAGE_SIZE, queryOrders } from "./orders";

const ids = (rows: { id: string }[]) => rows.map((r) => r.id);

describe("queryOrders", () => {
  it("opens on the first page, newest first", () => {
    const result = queryOrders({});
    expect(result.total).toBe(42);
    expect(result.rows).toHaveLength(PAGE_SIZE);
    expect(result.page).toBe(1);
    expect(result.totalPages).toBe(6);
    const dates = result.rows.map((r) => r.createdAt);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("filters by status, and the tab count matches", () => {
    const result = queryOrders({ status: "paid" });
    expect(result.rows.length).toBeGreaterThan(0);
    expect(result.rows.every((r) => r.status === "paid")).toBe(true);
    expect(result.total).toBe(result.counts.paid);
  });

  it("searches the customer without caring about case", () => {
    const customer = ORDERS[0].customer;
    const result = queryOrders({ q: customer.toUpperCase() });
    expect(result.total).toBeGreaterThan(0);
    expect(result.rows.every((r) => r.customer === customer)).toBe(true);
  });

  it("returns an empty first page when nothing matches", () => {
    const result = queryOrders({ q: "zzz" });
    expect(result).toMatchObject({ total: 0, rows: [], page: 1, totalPages: 1 });
  });

  it("sorts by total ascending", () => {
    const totals = queryOrders({ sortBy: "total", order: "asc" }).rows.map((r) => r.total);
    expect(totals).toEqual([...totals].sort((a, b) => a - b));
  });

  it("clamps a page past the end to the last page", () => {
    const result = queryOrders({ page: "99" });
    expect(result.page).toBe(result.totalPages);
    expect(result.rows.length).toBeGreaterThan(0);
  });

  it("ignores an unknown sort column", () => {
    expect(ids(queryOrders({ sortBy: "nope" }).rows)).toEqual(ids(queryOrders({}).rows));
  });

  it("queries the list it is given, so the demo can change its rows", () => {
    const three = ORDERS.slice(0, 3);
    expect(queryOrders({}, three).total).toBe(3);
    expect(queryOrders({}, three).counts.all).toBe(3);
  });

  it("sums each status's totals over the searched rows", () => {
    const paid = ORDERS.filter((o) => o.status === "paid").reduce((sum, o) => sum + o.total, 0);
    expect(queryOrders({}).sums.paid).toBe(paid);
    expect(queryOrders({ status: "failed" }).sums.paid).toBe(paid);
    expect(queryOrders({ q: "zzz" }).sums).toEqual({ paid: 0, pending: 0, refunded: 0, failed: 0 });
  });

  it("counts every status, and all is their sum", () => {
    const { counts } = queryOrders({});
    expect(counts.all).toBe(counts.paid + counts.pending + counts.refunded + counts.failed);
    expect(counts.all).toBe(42);
  });
});
