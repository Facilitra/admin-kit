export interface ConfirmOptions {
    /** A question naming the action and its target: `Delete "Acme"?` */
    title: string;
    /** What happens next and whether it can be undone. */
    description?: React.ReactNode;
    /** Names the action, never "OK": `Delete project`. */
    confirmLabel: string;
    /** `danger` for actions that cannot be undone. */
    tone?: "default" | "danger";
    /**
     * The admin must type this word first. For actions that are irreversible
     * and hit many rows, or that hand records to an unattended timer.
     */
    typeToConfirm?: string;
    /** Ask for a required free-text reason, returned in the result. */
    reasonLabel?: string;
}
export interface ConfirmResult {
    reason: string;
}
/** Whether the confirm button is enabled for what has been typed so far. */
export declare function canConfirm(options: Pick<ConfirmOptions, "typeToConfirm" | "reasonLabel">, typed: string, reason: string): boolean;
type Confirm = (options: ConfirmOptions) => Promise<ConfirmResult | null>;
/**
 * Replaces `window.confirm()` and `window.prompt()`. Resolves to `null` when
 * cancelled, so call sites read `if (!(await confirm({...}))) return;`.
 */
export declare function useConfirm(): Confirm;
export declare function ConfirmProvider({ children }: {
    children: React.ReactNode;
}): import("react").JSX.Element;
export {};
