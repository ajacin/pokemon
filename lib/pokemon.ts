export type PokemonCardData = {
  id: number;
  name: string;
  image: string;
  types: string[];
};

export type PokemonAbility = {
  name: string;
  isHidden: boolean;
};

export type PokemonStats = {
  label: string;
  value: number;
};

export type PokemonGender = {
  female: number;
  male: number;
};

export type PokemonDetailData = PokemonCardData & {
  ability: PokemonAbility[];
  description: string;
  genus: string | null;
  stats: PokemonStats[];
  gender: PokemonGender | null;
};
