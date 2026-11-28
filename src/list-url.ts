/**
 * URL state for admin list pages. Filters, search, sort and page all live in
 * the query string, and every control changes it through `listHref`, so one
 * control can never drop what another one set.
 */

export type SortOrder = "asc" | "desc";

type Params = Record<string, string | string[] | undefined>;
type Changes = Record<string, string | number | null | undefined>;

/**
 * The current URL with `changes` applied. Empty, null and undefined values
 * remove the param. Changing anything other than the page goes back to page 1,
 * because page 4 of the old result set means nothing in the new one.
 */
export function listHref(
  pathname: string,
  current: string | URLSearchParams,
  changes: Changes,
): string {
  const params = new URLSearchParams(current);
  let resetPage = false;

  for (const [key, value] of Object.entries(changes)) {
    const next = value === null || value === undefined ? "" : String(value).trim();
    if (key !== "page" && next !== (params.get(key) ?? "")) resetPage = true;
    if (next) params.set(key, next);
    else params.delete(key);
  }

  if (resetPage || params.get("page") === "1") params.delete("page");

  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}

/**
 * The sort a click on `column` leads to: flip the order when it is already
 * the active column, otherwise start with `firstOrder` (A to Z for text,
 * newest or largest first for dates and numbers).
 */
export function nextSort(
  current: string | URLSearchParams,
  column: string,
  firstOrder: SortOrder = "desc",
): { sortBy: string; order: SortOrder } {
  const params = new URLSearchParams(current);
  if (params.get("sortBy") !== column) return { sortBy: column, order: firstOrder };
  const active = params.get("order") === "asc" ? "asc" : "desc";
  return { sortBy: column, order: active === "asc" ? "desc" : "asc" };
}

/** Reads the shared list params from a page's `searchParams`. Pages are 1-based. */
export function parseListParams(searchParams: Params): {
  page: number;
  q: string | undefined;
  sortBy: string | undefined;
  order: SortOrder | undefined;
} {
  const one = (key: string) => {
    const value = searchParams[key];
    return (Array.isArray(value) ? value[0] : value)?.trim() || undefined;
  };
  const page = Number.parseInt(one("page") ?? "1", 10);
  const order = one("order");
  return {
    page: Number.isFinite(page) && page >= 1 ? page : 1,
    q: one("q"),
    sortBy: one("sortBy"),
    order: order === "asc" || order === "desc" ? order : undefined,
  };
}
