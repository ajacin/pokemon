import { Suspense } from "react";
import Gallery from "./_components/gallery";
import PokemonListLoading from "./loading";

export type HomeProps = {
  searchParams: Promise<{ ids?: string | string[] }>;
};

export default function Home({ searchParams }: HomeProps) {
  return (
    <div className="flex min-h-full flex-1 flex-col gap-1 text-foreground">
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Pick a Pokemon
          </h1>
          <span>A random selection from PokeAPI</span>
        </div>
        <Suspense fallback={<PokemonListLoading />}>
          <Gallery searchParams={searchParams}></Gallery>
        </Suspense>
      </main>
      <footer className="border-t border-border px-4 py-6 text-center">
        Pokemon list
      </footer>
    </div>
  );
}
