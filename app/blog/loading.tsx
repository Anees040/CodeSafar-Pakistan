export default function BlogLoading() {
  return (
    <div className="min-h-screen animate-pulse">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="h-10 w-56 rounded-lg bg-[var(--border-light)] skeleton" />
        <div className="mt-3 h-1 w-12 rounded-full bg-[var(--border-light)] skeleton" />

        {/* Filter pills skeleton */}
        <div className="mt-8 flex gap-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-10 w-28 rounded-full bg-[var(--border-light)] skeleton" />
          ))}
        </div>

        {/* Posts grid skeleton */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-2xl border border-[var(--border-light)] p-5">
              <div className="aspect-[16/9] rounded-xl bg-[var(--border-light)] skeleton" />
              <div className="mt-4 h-3 w-20 rounded-full bg-[var(--border-light)] skeleton" />
              <div className="mt-3 h-5 w-full rounded-lg bg-[var(--border-light)] skeleton" />
              <div className="mt-2 h-5 w-3/4 rounded-lg bg-[var(--border-light)] skeleton" />
              <div className="mt-4 h-3 w-1/2 rounded-full bg-[var(--border-light)] skeleton" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
