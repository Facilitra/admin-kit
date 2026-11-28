/**
 * Remembers the query string of every admin page for this tab, so a back link
 * can return to the list as it was: same filter, search, sort and page.
 * Rendered once, in the admin layout.
 */
export declare function ListUrlMemory(): import("react").JSX.Element;
/** A link back to a list that restores the filters the admin left it with. */
export declare function BackLink({ href, children }: {
    href: string;
    children: React.ReactNode;
}): import("react").JSX.Element;
