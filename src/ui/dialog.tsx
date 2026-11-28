"use client";

import { useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { cn } from "./cn.js";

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
export function Dialog({ open, onClose, children, className, ...aria }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!open || !el) return;
    const opener = document.activeElement;
    el.showModal();
    return () => {
      el.close();
      // The element is unmounted with the dialog, so hand focus back explicitly.
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <dialog
      ref={ref}
      {...aria}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={(e) => {
        // The close event is queued, so it can arrive after the dialog was
        // reopened (Strict Mode replays the effect above). That one is stale.
        if (e.currentTarget.open) return;
        // A second Escape closes the dialog even after a prevented cancel.
        // Tell the parent, and reopen if it chose to stay open (mid-request).
        onClose();
        requestAnimationFrame(() => {
          if (ref.current && !ref.current.open) ref.current.showModal();
        });
      }}
      onClick={(e) => {
        if (e.target !== e.currentTarget) return;
        // A click on the backdrop targets the dialog but lands outside its box.
        const box = e.currentTarget.getBoundingClientRect();
        const inside =
          e.clientX >= box.left &&
          e.clientX <= box.right &&
          e.clientY >= box.top &&
          e.clientY <= box.bottom;
        if (!inside) onClose();
      }}
      className={cn(
        "m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl border border-ak-border bg-ak-surface p-6 text-ak-body shadow-xl backdrop:bg-black/50 backdrop:backdrop-blur-sm",
        className,
      )}
    >
      {children}
    </dialog>,
    document.body,
  );
}
