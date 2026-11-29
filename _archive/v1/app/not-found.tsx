import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="surface-card max-w-xl rounded-[32px] p-10 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-slate-500">404</p>
        <h1 className="mt-4 font-display text-3xl font-semibold text-white">This page does not exist.</h1>
        <p className="mt-4 text-base leading-7 text-slate-300">
          The route may have changed while the portfolio was being rebuilt. Head back to the main page to view the latest version.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
