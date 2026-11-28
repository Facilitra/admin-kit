interface DialogProps {
    open: boolean;
    /** Called on Escape and on a backdrop click. The parent decides whether to close. */
    onClose: () => void;
    children: React.ReactNode;
    className?: string;
    /** id of the element that titles the dialog, announced when it opens. */
    "aria-labelledby"?: string;
    "aria-describedby"?: string;
}
/**
 * Modal dialog on the native `<dialog>` element. `showModal()` gives the focus
 * trap, the inert page behind it and the top layer, so none of that is
 * hand-rolled here. `open` stays the single source of truth: the browser is
 * never allowed to close the dialog without the parent agreeing.
 */
export declare function Dialog({ open, onClose, children, className, ...aria }: DialogProps): import("react").ReactPortal | null;
export {};
