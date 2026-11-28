/** The two toasts the kit raises. Both apps' `useToast()` already satisfies it. */
export interface AdminKitToast {
    success(message: string): void;
    error(message: string): void;
}
export declare const ToastContext: import("react").Context<AdminKitToast | null>;
export declare function useAdminKitToast(): AdminKitToast;
