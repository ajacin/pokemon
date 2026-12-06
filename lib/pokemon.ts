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

export type PokemonDetailData = PokemonCardData & {
  ability: PokemonAbility[];
  desription: string;
  genus: string | null;
  stats: PokemonStats[];
};
