"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { useAdminKitToast } from "./toast-context.js";

/** The part of `ActionResult` these helpers read. */
type Result = { success: boolean; error?: string };

export interface BulkOutcome {
  succeeded: number;
  failed: number;
}

const count = (n: number, noun: string) => `${n} ${noun}${n === 1 ? "" : "s"}`;

/**
 * Runs one action per id and counts what actually happened. A thrown request
 * counts as a failure instead of aborting the rest.
 */
export async function runBulk(
  ids: string[],
  action: (id: string) => Promise<Result>,
): Promise<BulkOutcome> {
  let succeeded = 0;
  // ponytail: sequential, one request per row. Selection is capped at one page
  // of rows; add a batch server action if page sizes grow.
  for (const id of ids) {
    try {
      if ((await action(id)).success) succeeded++;
    } catch {
      // counted as failed
    }
  }
  return { succeeded, failed: ids.length - succeeded };
}

/**
 * The toast for a bulk run: success only when every row succeeded. `done` is a
 * lowercase past participle: "deleted", "set live".
 */
export function bulkMessage(
  { succeeded, failed }: BulkOutcome,
  done: string,
  noun: string,
): { type: "success" | "error"; message: string } {
  const total = succeeded + failed;
  if (failed === 0) return { type: "success", message: `${count(succeeded, noun)} ${done}` };
  if (succeeded === 0) {
    return { type: "error", message: `0 of ${count(total, noun)} ${done}. Nothing was changed.` };
  }
  return {
    type: "error",
    message: `${succeeded} of ${count(total, noun)} ${done}. ${failed} failed.`,
  };
}

/** Runs a single admin action and always reports the result in a toast. */
export function useAdminAction() {
  const router = useRouter();
  const toast = useAdminKitToast();
  const [pending, startTransition] = useTransition();

  function run(action: () => Promise<Result>, successMessage: string) {
    startTransition(async () => {
      let result: Result;
      try {
        result = await action();
      } catch {
        result = { success: false, error: "The request failed. Check your connection and retry." };
      }
      if (result.success) {
        toast.success(successMessage);
        router.refresh();
      } else {
        toast.error(result.error ?? "Something went wrong");
      }
    });
  }

  return { pending, run };
}

/** Runs an action over the selected rows, then clears the selection and reports. */
export function useBulkAction(
  selection: { selectedIds: Set<string>; clearSelection: () => void },
  noun: string,
) {
  const router = useRouter();
  const toast = useAdminKitToast();
  const [pending, startTransition] = useTransition();

  function run(action: (id: string) => Promise<Result>, done: string) {
    startTransition(async () => {
      const outcome = await runBulk([...selection.selectedIds], action);
      selection.clearSelection();
      router.refresh();
      const { type, message } = bulkMessage(outcome, done, noun);
      toast[type](message);
    });
  }

  return { pending, run };
}
