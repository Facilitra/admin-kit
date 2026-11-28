import { cn } from "./cn.js";

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn("rounded-xl border border-ak-border-hover bg-ak-surface p-4 md:p-5", className)}
    >
      {children}
    </div>
  );
}
