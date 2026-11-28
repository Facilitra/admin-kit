"use client";

import { createPortal } from "react-dom";
import { cn } from "./cn.js";

/**
 * Where a bulk action bar sits so it does not cover other widgets pinned to
 * the bottom of the viewport (cookie banner, install prompt).
 *
 * If the host renders an element with id `bottom-stack` (a flex column that
 * orders its children with CSS `order`), the bar portals into it, on top of the
 * stack. Without one, the bar gets its own fixed container.
 */
const STACK_ID = "bottom-stack";
const ORDER = 5;

export function BottomStackItem({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  if (typeof document === "undefined") return null;

  const item = (
    <div
      style={{ order: ORDER }}
      className={cn("pointer-events-auto mb-4 mr-4 sm:mb-6 sm:mr-6", className)}
    >
      {children}
    </div>
  );
  const stack = document.getElementById(STACK_ID);
  if (stack) return createPortal(item, stack);

  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex flex-col items-stretch sm:items-end">
      {item}
    </div>,
    document.body,
  );
}
