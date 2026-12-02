export interface LogEntry {
    timestamp: string;
    pod: string;
    line: string;
}
/** What the logs endpoint answers. `query` is the LogQL it ran. */
export interface LogResponse {
    success: boolean;
    data?: {
        entries: LogEntry[];
        query: string;
        total: number;
    };
    error?: string;
}
/** A row of toggle buttons above the logs. The selected value goes to the endpoint as `param`. */
export interface LogFilter {
    param: string;
    /** Names the group for assistive tech. */
    label: string;
    options: {
        value: string;
        label: string;
    }[];
    /** Defaults to the first option. */
    defaultValue?: string;
}
export declare const logLevelFilter: LogFilter;
export declare const logRangeFilter: LogFilter;
/**
 * Recent pod logs from the app's Loki endpoint, newest first. Fetches when it
 * mounts and whenever a filter or the search changes, then every 30 seconds
 * while the tab is visible.
 */
export declare function LogViewer({ endpoint, filters, }: {
    /** Answers `GET ?<each filter's param>=…&search=…&limit=…` with a `LogResponse`. */
    endpoint?: string;
    /** Defaults to level and time range. Extend them with the endpoint's own params. */
    filters?: LogFilter[];
}): import("react").JSX.Element;
