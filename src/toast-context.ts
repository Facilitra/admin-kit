"use client";

import { createContext, useContext } from "react";

/** The two toasts the kit raises. Both apps' `useToast()` already satisfies it. */
export interface AdminKitToast {
  success(message: string): void;
  error(message: string): void;
}

export const ToastContext = createContext<AdminKitToast | null>(null);

export function useAdminKitToast(): AdminKitToast {
  const toast = useContext(ToastContext);
  if (!toast) throw new Error("admin-kit hooks must be used within <AdminKitProvider>");
  return toast;
}
