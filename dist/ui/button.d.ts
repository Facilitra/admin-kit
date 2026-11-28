type ButtonVariant = "primary" | "secondary" | "danger";
/** The kit's one button size: compact, for dialogs and inline retries. */
export declare function Button({ variant, loading, type, disabled, className, children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
    loading?: boolean;
}): import("react").JSX.Element;
export {};
