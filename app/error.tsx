"use client";

export default function Error({ retry }: { retry: () => void }) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center gap-3">
      <p className="text-muted-foreground">Something went wrong.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Try again
      </button>
    </div>
  );
}
