"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { TriangleAlert } from "lucide-react";
import { Button } from "./ui/button.js";
import { Card } from "./ui/card.js";

/**
 * What a page shows when its data could not be loaded. Not the empty state:
 * "no rows" and "we could not ask" must never look the same.
 */
export function ErrorState({
  title = "This could not be loaded",
  hint = "The data did not come back. Nothing was changed. Try again in a moment.",
  onRetry,
}: {
  title?: string;
  hint?: string;
  /** Defaults to re-fetching the current page. */
  onRetry?: () => void;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div role="alert">
      <Card className="flex flex-col items-center px-6 py-12 text-center">
        <TriangleAlert size={22} aria-hidden className="text-red-600 dark:text-red-400" />
        <p className="mt-3 text-sm font-semibold text-ak-heading">{title}</p>
        <p className="mt-1 max-w-sm text-sm text-ak-label text-pretty">{hint}</p>
        <Button
          variant="secondary"
         
          className="mt-4"
          loading={pending}
          onClick={() => startTransition(() => (onRetry ? onRetry() : router.refresh()))}
        >
          Try again
        </Button>
      </Card>
    </div>
  );
}
