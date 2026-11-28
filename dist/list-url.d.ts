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
export declare function listHref(pathname: string, current: string | URLSearchParams, changes: Changes): string;
/**
 * The sort a click on `column` leads to: flip the order when it is already
 * the active column, otherwise start with `firstOrder` (A to Z for text,
 * newest or largest first for dates and numbers).
 */
export declare function nextSort(current: string | URLSearchParams, column: string, firstOrder?: SortOrder): {
    sortBy: string;
    order: SortOrder;
};
/** Reads the shared list params from a page's `searchParams`. Pages are 1-based. */
export declare function parseListParams(searchParams: Params): {
    page: number;
    q: string | undefined;
    sortBy: string | undefined;
    order: SortOrder | undefined;
};
export {};
