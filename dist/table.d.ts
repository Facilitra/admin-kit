/** A card-framed, horizontally scrollable table. `caption` is read by screen readers. */
export declare function Table({ caption, children, className, }: {
    caption: string;
    children: React.ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function TableHead({ children }: {
    children: React.ReactNode;
}): import("react").JSX.Element;
export declare function TableBody({ children }: {
    children: React.ReactNode;
}): import("react").JSX.Element;
/** A column header. Pass `srOnly` for a column whose header is not shown, such as row actions. */
export declare function Th({ children, alignRight, srOnly, className, }: {
    children: React.ReactNode;
    alignRight?: boolean;
    srOnly?: boolean;
    className?: string;
}): import("react").JSX.Element;
/**
 * What a list shows when it has no rows. Say why it is empty, and give the way
 * out as `action`: clear the filters, or create the first one.
 */
export declare function EmptyState({ title, hint, action, }: {
    title: string;
    hint?: string;
    action?: React.ReactNode;
}): import("react").JSX.Element;
