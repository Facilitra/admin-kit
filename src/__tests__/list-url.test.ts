import { describe, expect, it } from "vitest";
import { listHref, nextSort, parseListParams } from "../list-url.js";

describe("listHref", () => {
  it("keeps the other params when one changes", () => {
    expect(listHref("/admin/emails", "status=failed&category=digest", { q: "ana" })).toBe(
      "/admin/emails?status=failed&category=digest&q=ana",
    );
  });

  it("goes back to page 1 when a filter, search or sort changes", () => {
    expect(listHref("/admin/users", "status=active&page=4", { status: "banned" })).toBe(
      "/admin/users?status=banned",
    );
    expect(listHref("/admin/users", "page=4", { sortBy: "joined", order: "asc" })).toBe(
      "/admin/users?sortBy=joined&order=asc",
    );
  });

  it("keeps the page when the change is a no-op", () => {
    expect(listHref("/admin/users", "status=active&page=4", { status: "active" })).toBe(
      "/admin/users?status=active&page=4",
    );
  });

  it("changes only the page for pagination, and never writes page=1", () => {
    expect(listHref("/admin/users", "status=active&q=ana&page=2", { page: 3 })).toBe(
      "/admin/users?status=active&q=ana&page=3",
    );
    expect(listHref("/admin/users", "q=ana&page=2", { page: 1 })).toBe("/admin/users?q=ana");
  });

  it("removes a param for empty, blank, null and undefined", () => {
    expect(listHref("/admin/users", "q=ana&status=active", { q: "  " })).toBe(
      "/admin/users?status=active",
    );
    expect(listHref("/admin/users", "status=active", { status: null })).toBe("/admin/users");
  });
});

describe("nextSort", () => {
  it("starts a new column with its first order", () => {
    expect(nextSort("", "joined")).toEqual({ sortBy: "joined", order: "desc" });
    expect(nextSort("sortBy=joined", "username", "asc")).toEqual({
      sortBy: "username",
      order: "asc",
    });
  });

  it("flips the active column, treating a missing order as desc", () => {
    expect(nextSort("sortBy=joined", "joined")).toEqual({ sortBy: "joined", order: "asc" });
    expect(nextSort("sortBy=joined&order=asc", "joined")).toEqual({
      sortBy: "joined",
      order: "desc",
    });
  });
});

describe("parseListParams", () => {
  it("falls back to page 1 for missing, zero, negative and junk pages", () => {
    for (const page of [undefined, "0", "-3", "abc", ""]) {
      expect(parseListParams({ page }).page).toBe(1);
    }
    expect(parseListParams({ page: "7" }).page).toBe(7);
  });

  it("accepts only asc or desc and trims the query", () => {
    expect(parseListParams({ order: "sideways", q: "  ana " })).toMatchObject({
      order: undefined,
      q: "ana",
    });
    expect(parseListParams({ order: "asc", sortBy: ["joined", "x"] })).toMatchObject({
      order: "asc",
      sortBy: "joined",
    });
  });
});
