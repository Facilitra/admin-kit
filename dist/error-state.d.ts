/**
 * What a page shows when its data could not be loaded. Not the empty state:
 * "no rows" and "we could not ask" must never look the same.
 */
export declare function ErrorState({ title, hint, onRetry, }: {
    title?: string;
    hint?: string;
    /** Defaults to re-fetching the current page. */
    onRetry?: () => void;
}): import("react").JSX.Element;
