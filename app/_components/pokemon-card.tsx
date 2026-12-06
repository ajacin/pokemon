import { PokemonCardData } from "@/lib/pokemon";
import { typeColor } from "@/lib/pokemon-colors";
import Image from "next/image";

const PokemonCard = ({ pokemon }: { pokemon: PokemonCardData }) => {
  return (
    <div className="flex flex-col items-center justify-between overflow-hidden rounded-2xl border-2 bg-background">
      <div className="flex w-full flex-col items-center p-4">
        <Image
          src={pokemon.image}
          alt={`${pokemon.name} image`}
          className="flex items-center justify-center border object-contain p-6"
          width={200}
          height={200}
        ></Image>
      </div>
      <div className="flex w-full flex-col items-center justify-between gap-2 border-t border-border bg-white p-4">
        <p>{pokemon.id}</p>
        <span className="text-lg">{pokemon.name}</span>
        <div className="mt-3 flex flex-wrap gap-1 border border-r-4 border-border">
          {pokemon.types.map((type) => (
            <span
              key={type}
              className="rounded-full px-2 py-0.5 text-sm text-foreground"
            >
              {type} {typeColor(type)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
