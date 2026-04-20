"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
        <span className="text-4xl">⚠️</span>
      </div>
      <h1 className="mt-6 font-heading text-3xl font-bold text-[var(--text-primary)]">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-[var(--text-muted)]">
        An unexpected error occurred. Don&apos;t worry — try refreshing the page.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-8 inline-flex items-center rounded-full bg-gradient-to-r from-brand-500 to-indigo-500 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:from-brand-600 hover:to-indigo-600 hover:scale-[1.03] hover:shadow-lg hover:shadow-brand-500/25"
      >
        Try Again
      </button>
    </div>
  );
}
