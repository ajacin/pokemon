import "server-only";

import { cacheLife } from "next/cache";
import type { PokemonCardData, PokemonDetailData } from "./pokemon";

export const API_URL = "https://pokeapi.co/api/v2";

export const MAX_GRID_SIZE = 12;
export const MAX_POKEMON_ID = 999;
export const MIN_GRID_SIZE = 3;

type NamedApiResource = {
  name: string;
  url: string;
};

export type PokemonResponse = {
  id: number;
  name: string;
  species: NamedApiResource;
  sprites: {
    front_default: string | null;
    other?: {
      "official-artwork"?: {
        front_default: string | null;
      };
    };
  };
  types: { slot: number; type: NamedApiResource }[];
  abilities: { is_hidden: boolean; slot: number; ability: NamedApiResource }[];
  stats: { base_stat: number; effort: number; stat: NamedApiResource }[];
  gender: { female: number; male: number };
};

type SpeciesResponse = {
  gender_rate: number;
  genera: Array<{ genus: string; language: NamedApiResource }>;
  flavor_text_entries: Array<{
    flavor_text: string;
    language: NamedApiResource;
  }>;
};

export function parsePokemonIds(
  value: string | string[] | undefined,
): number[] {
  const raw = Array.isArray(value) ? value.join(",") : value;
  if (!raw) {
    return [];
  }

  const ids = raw
    .split(",")
    .map((part) => Number(part.trim()))
    .filter((id) => Number.isInteger(id) && id >= 1 && id <= MAX_POKEMON_ID);

  return [...new Set(ids)].slice(0, MAX_GRID_SIZE);
}

async function getJsonOrNull<T>(url: string): Promise<T | null> {
  const response = await fetch(url);
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${url}`);
  }
  return (await response.json()) as T;
}

function artworkFor(pokemon: PokemonResponse): string {
  return (
    pokemon.sprites.other?.["official-artwork"]?.front_default ??
    pokemon.sprites.front_default ??
    ""
  );
}

const toCardData = (pokemon: PokemonResponse): PokemonCardData => {
  return {
    id: pokemon.id,
    name: pokemon.name,
    image: artworkFor(pokemon),
    types: pokemon.types.map((entry) => entry.type.name),
  };
};

const getPokemonResponse = async (
  idOrName: string,
): Promise<PokemonResponse | null> => {
  "use cache";
  cacheLife("max");

  return getJsonOrNull<PokemonResponse>(`${API_URL}/pokemon/${idOrName}`);
};

export const fetchPokemonByIds = async (
  ids: number[],
): Promise<PokemonCardData[]> => {
  const responses = await Promise.allSettled(
    ids.map((id) => getPokemonResponse(String(id))),
  );

  const pokemon = responses.flatMap((result) =>
    result.status === "fulfilled" && result.value
      ? [toCardData(result.value)]
      : [],
  );

  if (pokemon.length < MIN_GRID_SIZE) {
    throw new Error(
      `PokeAPI returned ${pokemon.length} Pokemon, minimum ${MIN_GRID_SIZE}.`,
    );
  }

  return pokemon;
};

export async function getPokemon(
  name: string,
): Promise<PokemonCardData | null> {
  const pokemon = await getJsonOrNull<PokemonResponse>(
    `${API_URL}/pokemon/${name}`,
  );
  return pokemon ? toCardData(pokemon) : null;
}

export async function getPokemonDetail(
  idOrName: string,
): Promise<PokemonDetailData | null> {
  const pokemon = await getPokemonResponse(idOrName);
  if (!pokemon) {
    return null;
  }

  const species = await getJsonOrNull<SpeciesResponse>(
    `${API_URL}/pokemon-species/${pokemon.species.name}`,
  );
  if (!species) {
    return null;
  }

  const description =
    species.flavor_text_entries
      .find((entry) => entry.language.name === "en")
      ?.flavor_text.replace(/[\n\f\r]+/g, " ")
      .trim() ?? "";

  const genus =
    species.genera.find((entry) => entry.language.name === "en")?.genus ?? null;

  const gender =
    species.gender_rate < 0
      ? null
      : {
          female: (species.gender_rate / 8) * 100,
          male: ((8 - species.gender_rate) / 8) * 100,
        };

  return {
    ...toCardData(pokemon),
    ability: pokemon.abilities.map((entry) => ({
      name: entry.ability.name,
      isHidden: entry.is_hidden,
    })),
    gender,
    description: description,
    genus,
    stats: pokemon.stats.map((entry) => ({
      label: entry.stat.name,
      value: entry.base_stat,
    })),
  };
}
