"use client";

import { ErrorState } from "@facilitra/admin-kit/error-state";
import { useToast } from "../demo-providers";

export function ErrorDemo() {
  const toast = useToast();
  return (
    <ErrorState onRetry={() => toast.success("Retried. In an app, this re-fetches the page.")} />
  );
}
