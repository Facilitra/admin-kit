type DateInput = Date | string | null | undefined;
/** `Nov 24, 2026`, or a dash when there is no date. */
export declare function formatDate(date: DateInput): string;
/** `Nov 24, 2026, 2:05 PM`, or a dash when there is no date. */
export declare function formatDateTime(date: DateInput): string;
/** `1,204`. */
export declare function formatNumber(value: number): string;
/** `$12.50` from an amount in cents. */
export declare function formatCurrency(cents: number, currency?: string): string;
export {};
