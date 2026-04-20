import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="font-heading text-8xl font-extrabold gradient-text md:text-9xl">
        404
      </h1>
      <h2 className="mt-4 font-heading text-2xl font-bold text-[var(--text-primary)] md:text-3xl">
        Page Not Found
      </h2>
      <p className="mt-3 max-w-md text-[var(--text-muted)]">
        Looks like this page went on a coding break 🧑‍💻
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-full bg-gradient-to-r from-brand-500 to-indigo-500 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:from-brand-600 hover:to-indigo-600 hover:scale-[1.03] hover:shadow-lg hover:shadow-brand-500/25"
      >
        Go Back Home
      </Link>
    </div>
  );
}
