"use client";
import { createContext, useContext } from "react";
export const ToastContext = createContext(null);
export function useAdminKitToast() {
    const toast = useContext(ToastContext);
    if (!toast)
        throw new Error("admin-kit hooks must be used within <AdminKitProvider>");
    return toast;
}
