
'use client';

import { Button } from '@/components/ui/button';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <div className="flex items-center justify-center min-h-screen bg-background text-foreground">
          <div className="text-center p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-destructive mb-4">Something went wrong!</h2>
            <p className="text-muted-foreground mb-6">
              An unexpected error occurred. Please try again.
            </p>
            {error?.message && (
              <details className="mb-6 p-4 border rounded-md bg-muted/50 text-left text-sm">
                <summary className="cursor-pointer font-medium">Error Details</summary>
                <pre className="mt-4 whitespace-pre-wrap break-words text-destructive">
                  <code>{error.message}</code>
                </pre>
              </details>
            )}
            <Button onClick={() => reset()}>Try again</Button>
          </div>
        </div>
      </body>
    </html>
  );
}
