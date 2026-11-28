/*
 * One date shape for every admin page. The locale is fixed so the server and
 * the browser render the same string.
 */
const dateFormat = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
});
const dateTimeFormat = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
});
/** `Nov 24, 2026`, or a dash when there is no date. */
export function formatDate(date) {
    return date ? dateFormat.format(new Date(date)) : "–";
}
/** `Nov 24, 2026, 2:05 PM`, or a dash when there is no date. */
export function formatDateTime(date) {
    return date ? dateTimeFormat.format(new Date(date)) : "–";
}
const numberFormat = new Intl.NumberFormat("en-US");
/** `1,204`. */
export function formatNumber(value) {
    return numberFormat.format(value);
}
/** `$12.50` from an amount in cents. */
export function formatCurrency(cents, currency = "USD") {
    return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100);
}
