"use client";

import { useState } from "react";
import { useConfirm } from "@facilitra/admin-kit/confirm";
import { button } from "../demo-frame";

export function ConfirmDemo() {
  const confirm = useConfirm();
  const [last, setLast] = useState("Nothing yet");

  async function ask(options: Parameters<typeof confirm>[0], done: (reason: string) => string) {
    const result = await confirm(options);
    setLast(result ? done(result.reason) : "Cancelled");
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className={button.primary}
          onClick={() =>
            ask(
              {
                title: "Publish this post?",
                description: "It goes live on the blog straight away.",
                confirmLabel: "Publish post",
              },
              () => "Published",
            )
          }
        >
          Publish
        </button>
        <button
          type="button"
          className={button.secondary}
          onClick={() =>
            ask(
              {
                title: "Refund order ORD-1042?",
                description: "The customer gets the full amount back in 5 to 10 days.",
                confirmLabel: "Refund order",
                reasonLabel: "Reason for the refund",
              },
              (reason) => `Refunded. Reason: “${reason}”`,
            )
          }
        >
          Refund, with a reason
        </button>
        <button
          type="button"
          className={button.danger}
          onClick={() =>
            ask(
              {
                title: "Delete the Northwind workspace?",
                description: "Every order, customer and setting in it is removed. This cannot be undone.",
                confirmLabel: "Delete workspace",
                tone: "danger",
                typeToConfirm: "delete",
              },
              () => "Deleted (not really)",
            )
          }
        >
          Delete, type to confirm
        </button>
      </div>
      <p className="text-sm text-ak-label">
        Result:{" "}
        <output aria-live="polite" className="font-medium text-ak-heading">
          {last}
        </output>
      </p>
    </div>
  );
}
