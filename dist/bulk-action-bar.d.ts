import type { LucideIcon } from "lucide-react";
export interface BulkAction {
    key: string;
    label: string;
    icon: LucideIcon;
    /** `danger` for actions that cannot be undone. */
    variant?: "default" | "danger";
    onClick: () => void;
}
interface BulkActionBarProps {
    selectedCount: number;
    itemName: string;
    itemNamePlural?: string;
    actions: BulkAction[];
    /** A bulk run is in flight: every action is unavailable but stays focusable. */
    pending?: boolean;
    onClear: () => void;
}
/**
 * Floats over the bottom of the viewport, so it never pushes the table down
 * when the first row is ticked and stays reachable on a long page. It goes
 * through the host's `#bottom-stack` element when there is one, so a cookie
 * banner or install prompt stacks with it instead of covering it, and floats
 * in its own fixed container when there is not.
 */
export declare function BulkActionBar({ selectedCount, itemName, itemNamePlural, actions, pending, onClear, }: BulkActionBarProps): import("react").JSX.Element | null;
export {};
