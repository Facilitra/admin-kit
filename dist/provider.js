"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { ConfirmProvider } from "./confirm.js";
import { ToastContext } from "./toast-context.js";
/**
 * Mount once around the admin pages. Gives the kit's hooks the app's toasts
 * (`useAdminAction`, `useBulkAction`) and mounts `ConfirmProvider` for
 * `useConfirm`. It is a Client Component, and `toast` comes from a hook, so
 * build it in a client wrapper: see the README.
 */
export function AdminKitProvider({ toast, children, }) {
    return (_jsx(ToastContext, { value: toast, children: _jsx(ConfirmProvider, { children: children }) }));
}
