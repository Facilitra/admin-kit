"use client";

import type { ReactNode } from "react";
import { ConfirmProvider } from "./confirm.js";
import { ToastContext, type AdminKitToast } from "./toast-context.js";

export type { AdminKitToast };

/**
 * Mount once around the admin pages. Gives the kit's hooks the app's toasts
 * (`useAdminAction`, `useBulkAction`) and mounts `ConfirmProvider` for
 * `useConfirm`. It is a Client Component, and `toast` comes from a hook, so
 * build it in a client wrapper: see the README.
 */
export function AdminKitProvider({
  toast,
  children,
}: {
  toast: AdminKitToast;
  children: ReactNode;
}) {
  return (
    <ToastContext value={toast}>
      <ConfirmProvider>{children}</ConfirmProvider>
    </ToastContext>
  );
}
