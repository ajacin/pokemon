import type { PokemonCardData } from "@/lib/pokemon";
import {
  fetchPokemonByIds,
  MAX_GRID_SIZE,
  MAX_POKEMON_ID,
  MIN_GRID_SIZE,
  parsePokemonIds,
} from "@/lib/pokemon-api";
import type { HomeProps } from "../page";
import { io } from "next/cache";
import PokemonCard from "./pokemon-card";
import { Experiment, EXPERIMENT_HEADER } from "@/lib/experiments";
import { headers } from "next/headers";
import { TrackedLink } from "./tracked-link";
import Pill from "./pill";

const getRandomPokemon = async (): Promise<PokemonCardData[]> => {
  const ids = new Set<number>();
  while (ids.size < MAX_GRID_SIZE) {
    ids.add(1 + Math.floor(Math.random() * MAX_POKEMON_ID));
  }
  return fetchPokemonByIds([...ids]);
};

export default async function Gallery({ searchParams }: HomeProps) {
  await io();
  const experiment: Experiment =
    (await headers()).get(EXPERIMENT_HEADER) === "variant"
      ? "variant"
      : "control";

  const savedIds = parsePokemonIds((await searchParams).ids);
  const selection =
    savedIds.length >= MIN_GRID_SIZE
      ? await fetchPokemonByIds(savedIds)
      : await getRandomPokemon();

  const ordered =
    experiment === "variant" && selection.length > 1
      ? [selection[selection.length - 1], ...selection.slice(0, -1)]
      : selection;

  return (
    <section>
      <Pill className="bg-foreground text-white">
        {experiment === "variant" ? "variant" : "control"}
      </Pill>
      <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {ordered.map((entry) => {
          return (
            <li key={entry.id}>
              <TrackedLink
                href={`/pokemon/${entry.name}`}
                pokemon={entry.name}
                experiment={experiment}
              >
                <PokemonCard pokemon={entry} />
              </TrackedLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
