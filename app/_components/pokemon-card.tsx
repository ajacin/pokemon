import { PokemonCardData } from "@/lib/pokemon";
import { typeColor } from "@/lib/pokemon-colors";
import Image from "next/image";
import Pill from "./pill";

const PokemonCard = ({ pokemon }: { pokemon: PokemonCardData }) => {
  return (
    <div className="flex flex-col items-center justify-between overflow-hidden rounded-2xl border-2 border-border bg-background hover:border-primary">
      <div className="flex w-full flex-col items-center p-4">
        <Image
          src={pokemon.image}
          alt={`${pokemon.name} image`}
          className="flex items-center justify-center border object-contain p-6"
          width={300}
          height={300}
        ></Image>
      </div>
      <div className="flex w-full items-center justify-between gap-2 border-t border-border bg-white p-4">
        <div className="flex flex-col">
          <span className="text-sm text-muted-foreground">{pokemon.id}</span>
          <span className="text-b">{pokemon.name}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1">
          {pokemon.types.map((type) => (
            <div key={type}>
              <Pill type={type}>{type}</Pill>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
