import Link from "next/link";
import { ReactNode } from "react";

export default function PokemonDetailLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col font-sans text-foreground">
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <Link
          href="/"
          aria-label="Back to gallery"
          className="inline-flex size-9 items-center justify-center rounded-full border border-stone-300/70 bg-white/70 text-lg leading-none text-stone-700 transition hover:bg-white hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          <span aria-hidden>&larr;</span>
        </Link>
        <div className="mt-5">{children}</div>
      </main>
    </div>
  );
}
