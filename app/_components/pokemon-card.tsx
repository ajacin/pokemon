import { PokemonCardData } from "@/lib/pokemon";

const PokemonCard = ({ pokemon }: { pokemon: PokemonCardData }) => {
  return (
    <div className="rounded-2xl border border-border bg-background p-4 shadow-sm transition group-hover:translate-y-1">
      <p>{pokemon.id}</p>
      <p>{pokemon.name}</p>
      <div className="mt-3 flex flex-wrap gap-1">
        {pokemon.types.map((type) => (
          <span
            key={type}
            className="rounded-full px-2 py-0.5 text-sm text-foreground"
          >
            {type}
          </span>
        ))}
      </div>
    </div>
  );
};

export default PokemonCard;
