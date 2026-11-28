/** The part of `ActionResult` these helpers read. */
type Result = {
    success: boolean;
    error?: string;
};
export interface BulkOutcome {
    succeeded: number;
    failed: number;
}
/**
 * Runs one action per id and counts what actually happened. A thrown request
 * counts as a failure instead of aborting the rest.
 */
export declare function runBulk(ids: string[], action: (id: string) => Promise<Result>): Promise<BulkOutcome>;
/**
 * The toast for a bulk run: success only when every row succeeded. `done` is a
 * lowercase past participle: "deleted", "set live".
 */
export declare function bulkMessage({ succeeded, failed }: BulkOutcome, done: string, noun: string): {
    type: "success" | "error";
    message: string;
};
/** Runs a single admin action and always reports the result in a toast. */
export declare function useAdminAction(): {
    pending: boolean;
    run: (action: () => Promise<Result>, successMessage: string) => void;
};
/** Runs an action over the selected rows, then clears the selection and reports. */
export declare function useBulkAction(selection: {
    selectedIds: Set<string>;
    clearSelection: () => void;
}, noun: string): {
    pending: boolean;
    run: (action: (id: string) => Promise<Result>, done: string) => void;
};
export {};
