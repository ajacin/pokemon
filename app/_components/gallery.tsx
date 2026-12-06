import type { PokemonCardData } from "@/lib/pokemon";
import { API_URL, type PokemonResponse } from "@/lib/pokemon-api";
import type { HomeProps } from "../page";
import { io } from "next/cache";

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

  return <div>{JSON.stringify(selection)}</div>;
}
