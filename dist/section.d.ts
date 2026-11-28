type Tone = "default" | "danger";
/**
 * A titled part of an admin page. Pages are a `PageHeader` followed by
 * sections, so the heading outline is always h1 then h2.
 */
export declare function Section({ title, description, tone, className, children, }: {
    title: React.ReactNode;
    /** One line under the title: what this part is for. */
    description?: React.ReactNode;
    /** `danger` is for the part of a page that holds irreversible actions. */
    tone?: Tone;
    className?: string;
    children: React.ReactNode;
}): import("react").JSX.Element;
/** A bordered list of `Setting` rows. */
export declare function SettingsList({ tone, children, }: {
    tone?: Tone;
    children: React.ReactNode;
}): import("react").JSX.Element;
/**
 * One thing an admin can change: what it is on the left, the control on the
 * right. Stacks on narrow screens.
 */
export declare function Setting({ title, description, children, }: {
    title: React.ReactNode;
    /** What changing it does. Say the consequence, not the mechanics. */
    description?: React.ReactNode;
    children: React.ReactNode;
}): import("react").JSX.Element;
export {};
