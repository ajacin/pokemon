export const API_URL = "https://pokeapi.co/api/v2";

type namedApiResource = {
  name: string;
  url: string;
};

export type PokemonResponse = {
  id: number;
  name: string;
  sprites: {
    front_default: string | null;
    other?: {
      "official-artwork"?: {
        front_default: string | null;
      };
    };
  };
  types: { slot: number; type: namedApiResource }[];
  abilities: { is_hidden: boolean; slot: number; ability: namedApiResource }[];
  stats: { base_stat: number; effort: number; stat: namedApiResource }[];
};
