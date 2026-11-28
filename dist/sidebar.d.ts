import { type LucideIcon } from "lucide-react";
export interface NavItem {
    href: string;
    label: string;
    icon: LucideIcon;
    /** Work waiting behind this link. Hidden when zero or missing. */
    badge?: number;
}
export interface NavGroup {
    /** Omit for the ungrouped items at the top. */
    label?: string;
    items: NavItem[];
}
interface SidebarProps {
    /** Shown at the top of the sidebar and in the mobile bar. */
    brand: React.ReactNode;
    groups: NavGroup[];
    footer?: React.ReactNode;
}
/**
 * Admin navigation: a static column from `lg` up, a top bar with a drawer
 * below it. The top bar is in the page flow, so it never covers the heading.
 */
export declare function Sidebar({ brand, groups, footer }: SidebarProps): import("react").JSX.Element;
export {};
