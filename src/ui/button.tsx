import { Loader2 } from "lucide-react";
import { cn } from "./cn.js";

type ButtonVariant = "primary" | "secondary" | "danger";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ak-accent text-ak-on-accent hover:bg-ak-accent-hover focus-visible:ring-ak-accent",
  secondary:
    "border border-ak-border bg-ak-surface-muted text-ak-label hover:border-ak-border-hover hover:bg-ak-surface-hover focus-visible:ring-ak-accent",
  danger: "bg-ak-danger text-white hover:bg-ak-danger/90 focus-visible:ring-ak-danger-text",
};

/** The kit's one button size: compact, for dialogs and inline retries. */
export function Button({
  variant = "primary",
  loading,
  type = "button",
  disabled,
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  loading?: boolean;
}) {
  return (
    <button
      type={type}
      disabled={loading || disabled}
      className={cn(
        "inline-flex h-8 items-center justify-center gap-1.5 rounded-[10px] px-3 text-sm font-semibold transition-all duration-200",
        "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ak-surface focus-visible:outline-none",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        // busyProps: still focusable, so no pointer-events-none.
        "aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
        variants[variant],
        loading && "cursor-wait opacity-80",
        className,
      )}
      {...props}
    >
      {loading && <Loader2 size={16} aria-hidden className="animate-spin" />}
      {children}
    </button>
  );
}
