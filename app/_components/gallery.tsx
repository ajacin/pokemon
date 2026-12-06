import type { PokemonCardData } from "@/lib/pokemon";
import { API_URL, type PokemonResponse } from "@/lib/pokemon-api";
import type { HomeProps } from "../page";
import { io } from "next/cache";
import PokemonCard from "./pokemon-card";
import Link from "next/link";

const MAX_GRID_SIZE = 12;
const MAX_POKEMON_ID = 999;

const getJson = async <T,>(url: string): Promise<T> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${url}`);
  }
  return (await response.json()) as T;
};

const fetchPokemonByIds = async (ids: number[]): Promise<PokemonCardData[]> => {
  const responses = await Promise.allSettled(
    ids.map((id) => getJson<PokemonResponse>(`${API_URL}/pokemon/${id}`)),
  );

  return responses.flatMap((result) => {
    if (result.status === "rejected") {
      return [];
    }

    const { id, name, sprites, types } = result.value;
    return [
      {
        id,
        name,
        image:
          sprites.other?.["official-artwork"]?.front_default ??
          sprites.front_default ??
          "",
        types: types.map((entry) => entry.type.name),
      },
    ];
  });
};

const getRandomPokemon = async (): Promise<PokemonCardData[]> => {
  const ids = new Set<number>();
  while (ids.size < MAX_GRID_SIZE) {
    ids.add(1 + Math.floor(Math.random() * MAX_POKEMON_ID));
  }
  return fetchPokemonByIds([...ids]);
};

export default async function Gallery({ searchParams }: HomeProps) {
  await io();
  const selection = await getRandomPokemon();

  return (
    <section>
      <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {selection.map((entry) => {
          return (
            <li key={entry.id}>
              <Link
                href={`/pokemon/${entry.name}`}
                className="group block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <PokemonCard pokemon={entry} />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
