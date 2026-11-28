"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createContext, useCallback, useContext, useId, useState } from "react";
import { Button } from "./ui/button.js";
import { Dialog } from "./ui/dialog.js";
/** Whether the confirm button is enabled for what has been typed so far. */
export function canConfirm(options, typed, reason) {
    if (options.typeToConfirm && typed.trim() !== options.typeToConfirm)
        return false;
    if (options.reasonLabel && !reason.trim())
        return false;
    return true;
}
const ConfirmContext = createContext(null);
/**
 * Replaces `window.confirm()` and `window.prompt()`. Resolves to `null` when
 * cancelled, so call sites read `if (!(await confirm({...}))) return;`.
 */
export function useConfirm() {
    const confirm = useContext(ConfirmContext);
    if (!confirm) {
        throw new Error("useConfirm must be used within <AdminKitProvider> or <ConfirmProvider>");
    }
    return confirm;
}
export function ConfirmProvider({ children }) {
    const [request, setRequest] = useState(null);
    const confirm = useCallback((options) => new Promise((resolve) => setRequest({ ...options, resolve })), []);
    function settle(result) {
        request?.resolve(result);
        setRequest(null);
    }
    return (_jsxs(ConfirmContext, { value: confirm, children: [children, request && _jsx(ConfirmDialog, { request: request, onSettle: settle })] }));
}
const inputClass = "mt-1.5 w-full rounded-lg border border-ak-border-input bg-ak-surface px-3 py-2 text-sm text-ak-heading placeholder:text-ak-muted focus:border-ak-accent focus:outline-none focus:ring-1 focus:ring-ak-accent";
function ConfirmDialog({ request, onSettle, }) {
    const titleId = useId();
    const descriptionId = useId();
    const [typed, setTyped] = useState("");
    const [reason, setReason] = useState("");
    const ready = canConfirm(request, typed, reason);
    // Cancel comes first in the DOM, so with no input it takes the initial focus
    // and a stray Enter never confirms.
    return (_jsx(Dialog, { open: true, onClose: () => onSettle(null), "aria-labelledby": titleId, "aria-describedby": request.description ? descriptionId : undefined, children: _jsxs("form", { onSubmit: (e) => {
                e.preventDefault();
                if (ready)
                    onSettle({ reason: reason.trim() });
            }, children: [_jsx("h2", { id: titleId, className: "text-base font-bold text-ak-heading text-balance", children: request.title }), request.description && (_jsx("div", { id: descriptionId, className: "mt-2 space-y-1.5 text-sm leading-relaxed text-ak-body", children: request.description })), request.reasonLabel && (_jsxs("label", { className: "mt-4 block text-sm font-medium text-ak-heading", children: [request.reasonLabel, _jsx("textarea", { value: reason, onChange: (e) => setReason(e.target.value), rows: 2, required: true, className: inputClass })] })), request.typeToConfirm && (_jsxs("label", { className: "mt-4 block text-sm font-medium text-ak-heading", children: ["Type ", _jsx("span", { className: "font-mono font-semibold", children: request.typeToConfirm }), " to confirm", _jsx("input", { value: typed, onChange: (e) => setTyped(e.target.value), autoComplete: "off", autoCapitalize: "characters", spellCheck: false, className: `${inputClass} font-mono` })] })), _jsxs("div", { className: "mt-6 flex justify-end gap-2", children: [_jsx(Button, { type: "button", variant: "secondary", onClick: () => onSettle(null), children: "Cancel" }), _jsx(Button, { type: "submit", variant: request.tone === "danger" ? "danger" : "primary", disabled: !ready, children: request.confirmLabel })] })] }) }));
}
