"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { CircleAlert, CircleCheck, X } from "lucide-react";
import { AdminKitProvider, type AdminKitToast } from "@facilitra/admin-kit/provider";
import { toneText } from "@facilitra/admin-kit/tone";

type ToastItem = { id: number; type: "success" | "error"; message: string };

const ToastApi = createContext<AdminKitToast | null>(null);

/** The demos' own handle on the toasts the kit reports through. */
export function useToast(): AdminKitToast {
  const toast = useContext(ToastApi);
  if (!toast) throw new Error("useToast needs DemoProviders");
  return toast;
}

/**
 * What an app wires up once: AdminKitProvider with the app's toasts. This site
 * has no toast library, so it is a list in state that clears itself: 4s for a
 * success, 8s for an error, and either can be dismissed sooner.
 */
export function DemoProviders({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const dismiss = (id: number) => setToasts((list) => list.filter((t) => t.id !== id));

  const toast = useMemo<AdminKitToast>(() => {
    let nextId = 0;
    const push = (type: ToastItem["type"]) => (message: string) => {
      const id = ++nextId;
      setToasts((list) => [...list, { id, type, message }]);
      setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), type === "error" ? 8000 : 4000);
    };
    return { success: push("success"), error: push("error") };
  }, []);

  return (
    <ToastApi value={toast}>
      <AdminKitProvider toast={toast}>{children}</AdminKitProvider>
      <div
        role="status"
        aria-live="polite"
        // Below the sticky header and palette bar, so a toast never covers the switch.
        className="pointer-events-none fixed top-30 right-4 z-50 flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2"
      >
        {toasts.map((t) => {
          const Icon = t.type === "success" ? CircleCheck : CircleAlert;
          return (
            <div
              key={t.id}
              className="pointer-events-auto flex items-start gap-2.5 rounded-xl border border-ak-border-hover bg-ak-surface px-4 py-3 text-sm text-ak-heading shadow-[0_8px_30px_rgba(15,23,42,0.12)]"
            >
              <Icon
                size={16}
                aria-hidden
                className={`mt-0.5 shrink-0 ${toneText[t.type === "success" ? "success" : "danger"]}`}
              />
              <span className="flex-1">{t.message}</span>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss"
                className="-m-1 cursor-pointer rounded-md p-1 text-ak-label hover:bg-ak-surface-muted hover:text-ak-heading focus-visible:outline-2 focus-visible:outline-ak-accent"
              >
                <X size={14} aria-hidden />
              </button>
            </div>
          );
        })}
      </div>
    </ToastApi>
  );
}
