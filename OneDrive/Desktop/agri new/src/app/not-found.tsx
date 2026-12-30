import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="honeycomb-surface-light mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-grape-red" aria-hidden="true" />
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-grape-red">
          404
        </p>
        <span className="h-px w-8 bg-grape-red" aria-hidden="true" />
      </div>
      <h1 className="mt-5 font-display text-4xl text-charcoal sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-charcoal/70 sm:text-base">
        The page you are looking for does not exist or may have moved.
      </p>
      <Link
        href="/"
        className="group mt-9 inline-flex items-center gap-2.5 rounded-full bg-burgundy px-8 py-4 text-sm font-semibold text-ivory transition-colors hover:bg-grape-red"
      >
        <ArrowLeft
          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
          aria-hidden="true"
        />
        Return to Home
      </Link>
    </section>
  );
}
