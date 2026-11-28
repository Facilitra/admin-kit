/**
 * The top of every admin page: where you are, what it is, and what you can do
 * here. One heading style, so pages stop inventing their own.
 */
export declare function PageHeader({ title, description, back, actions, }: {
    title: React.ReactNode;
    /** One line under the title: a count, or what the page is for. */
    description?: React.ReactNode;
    /** The list this page belongs to. The link restores that list's filters. */
    back?: {
        href: string;
        label: string;
    };
    /** Search, or the page's primary action. */
    actions?: React.ReactNode;
}): import("react").JSX.Element;
