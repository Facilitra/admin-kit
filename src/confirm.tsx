"use client";

import { createContext, useCallback, useContext, useId, useState } from "react";
import { Button } from "./ui/button.js";
import { Dialog } from "./ui/dialog.js";

export interface ConfirmOptions {
  /** A question naming the action and its target: `Delete "Acme"?` */
  title: string;
  /** What happens next and whether it can be undone. */
  description?: React.ReactNode;
  /** Names the action, never "OK": `Delete project`. */
  confirmLabel: string;
  /** `danger` for actions that cannot be undone. */
  tone?: "default" | "danger";
  /**
   * The admin must type this word first. For actions that are irreversible
   * and hit many rows, or that hand records to an unattended timer.
   */
  typeToConfirm?: string;
  /** Ask for a required free-text reason, returned in the result. */
  reasonLabel?: string;
}

export interface ConfirmResult {
  reason: string;
}

/** Whether the confirm button is enabled for what has been typed so far. */
export function canConfirm(
  options: Pick<ConfirmOptions, "typeToConfirm" | "reasonLabel">,
  typed: string,
  reason: string,
): boolean {
  if (options.typeToConfirm && typed.trim() !== options.typeToConfirm) return false;
  if (options.reasonLabel && !reason.trim()) return false;
  return true;
}

type Confirm = (options: ConfirmOptions) => Promise<ConfirmResult | null>;

const ConfirmContext = createContext<Confirm | null>(null);

/**
 * Replaces `window.confirm()` and `window.prompt()`. Resolves to `null` when
 * cancelled, so call sites read `if (!(await confirm({...}))) return;`.
 */
export function useConfirm(): Confirm {
  const confirm = useContext(ConfirmContext);
  if (!confirm) {
    throw new Error("useConfirm must be used within <AdminKitProvider> or <ConfirmProvider>");
  }
  return confirm;
}

type Request = ConfirmOptions & { resolve: (result: ConfirmResult | null) => void };

export function ConfirmProvider({ children }: { children: React.ReactNode }) {
  const [request, setRequest] = useState<Request | null>(null);

  const confirm = useCallback<Confirm>(
    (options) => new Promise((resolve) => setRequest({ ...options, resolve })),
    [],
  );

  function settle(result: ConfirmResult | null) {
    request?.resolve(result);
    setRequest(null);
  }

  return (
    <ConfirmContext value={confirm}>
      {children}
      {request && <ConfirmDialog request={request} onSettle={settle} />}
    </ConfirmContext>
  );
}

const inputClass =
  "mt-1.5 w-full rounded-lg border border-ak-border-hover bg-ak-surface px-3 py-2 text-sm text-ak-heading placeholder:text-ak-muted focus:border-ak-accent focus:outline-none focus:ring-1 focus:ring-ak-accent";

function ConfirmDialog({
  request,
  onSettle,
}: {
  request: Request;
  onSettle: (result: ConfirmResult | null) => void;
}) {
  const titleId = useId();
  const descriptionId = useId();
  const [typed, setTyped] = useState("");
  const [reason, setReason] = useState("");
  const ready = canConfirm(request, typed, reason);

  // Cancel comes first in the DOM, so with no input it takes the initial focus
  // and a stray Enter never confirms.
  return (
    <Dialog
      open
      onClose={() => onSettle(null)}
      aria-labelledby={titleId}
      aria-describedby={request.description ? descriptionId : undefined}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (ready) onSettle({ reason: reason.trim() });
        }}
      >
        <h2 id={titleId} className="text-base font-bold text-ak-heading text-balance">
          {request.title}
        </h2>
        {request.description && (
          <div id={descriptionId} className="mt-2 space-y-1.5 text-sm leading-relaxed text-ak-body">
            {request.description}
          </div>
        )}

        {request.reasonLabel && (
          <label className="mt-4 block text-sm font-medium text-ak-heading">
            {request.reasonLabel}
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={2}
              required
              className={inputClass}
            />
          </label>
        )}

        {request.typeToConfirm && (
          <label className="mt-4 block text-sm font-medium text-ak-heading">
            Type <span className="font-mono font-semibold">{request.typeToConfirm}</span> to confirm
            <input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              className={`${inputClass} font-mono`}
            />
          </label>
        )}

        <div className="mt-6 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={() => onSettle(null)}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant={request.tone === "danger" ? "danger" : "primary"}
           
            disabled={!ready}
          >
            {request.confirmLabel}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
