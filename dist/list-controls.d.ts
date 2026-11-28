import { type SortOrder } from "./list-url.js";
interface SortThProps {
    column: string;
    label: string;
    /** Order of the first click: `asc` for text, `desc` (default) for dates and numbers. */
    firstOrder?: SortOrder;
    alignRight?: boolean;
    className?: string;
}
export declare function SortTh(props: SortThProps): import("react").JSX.Element;
interface SearchBoxProps {
    /** Names what is searched; also the accessible label. */
    placeholder: string;
}
export declare function SearchBox(props: SearchBoxProps): import("react").JSX.Element;
export interface FilterOption {
    /** `all` (or an empty string) clears the filter. */
    value: string;
    label: string;
    count?: number;
}
interface FilterTabsProps {
    /** What the tabs filter by, for assistive tech: "Filter users by status". */
    label: string;
    options: FilterOption[];
    /** Query param the tabs write. Defaults to `status`. */
    param?: string;
    /**
     * The option shown when the param is absent, and the one that clears it.
     * Defaults to `all`. A queue that opens on its pending items sets it to that.
     */
    defaultValue?: string;
    className?: string;
}
export declare function FilterTabs(props: FilterTabsProps): import("react").JSX.Element;
interface PaginationProps {
    /** 1-based. */
    page: number;
    totalPages: number;
    /** With `pageSize`, shows "26 to 50 of 103" instead of "Page 2 of 5". */
    total?: number;
    pageSize?: number;
}
export declare function Pagination(props: PaginationProps): import("react").JSX.Element | null;
/** Header checkbox: ticks every row on the page, and shows a dash when only some are. */
export declare function SelectAllCheckbox({ checked, indeterminate, onChange, itemNamePlural, }: {
    checked: boolean;
    indeterminate: boolean;
    onChange: () => void;
    itemNamePlural: string;
}): import("react").JSX.Element;
export declare function RowCheckbox({ checked, onChange, label, }: {
    checked: boolean;
    onChange: () => void;
    /** Names the row: `Select Zara Ahmed`. */
    label: string;
}): import("react").JSX.Element;
export {};
