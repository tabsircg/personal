"use client";

import { useEffect } from "react";
import { Button } from "@zyncat/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-svh flex-col items-start justify-center gap-6 px-6 md:px-16">
      <h1 className="max-w-prose head text-display">This page didn’t load</h1>
      <p className="max-w-prose text-body-lg text-secondary">
        Nothing you saved is lost. {error.message}
      </p>
      <Button size="lg" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
