import { getPokemonDetail } from "@/lib/pokemon-api";
import { typeColor } from "@/lib/pokemon-colors";
import Image from "next/image";
import Pill from "@/app/_components/pill";
import GenderCard from "./gender-card";
import AbilitiesCard from "./abilities-card";
import { notFound } from "next/navigation";

const PokemonDetail = async ({
  params,
}: {
  params: Promise<{ name: string }>;
}) => {
  const { name } = await params;
  if (!/^[a-z0-9-]+$/i.test(name)) {
    notFound();
  }
  const pokemon = await getPokemonDetail(name);
  if (!pokemon) {
    notFound();
  }

  const tint = typeColor(pokemon.types[0]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div
        className="relative aspect-square overflow-hidden rounded-3xl border border-border p-4"
        style={{ backgroundColor: `${tint}33` }}
      >
        <Image
          src={pokemon.image}
          alt={`${pokemon.name} artwork`}
          fill
          preload
          sizes="(min-width: 1024px) 45vw, 92vw"
          className="m:p-10 object-contain p-8 sm:p-10"
        />
        {/* <p className="text-sm font-medium text-stone-500">{pokemon.id}</p> */}
      </div>

      <div className="flex flex-col justify-center gap-4">
        <span className="text-sm font-medium text-primary">{pokemon.id}</span>
        <h1 className="mt-1 text-4xl font-bold tracking-tight sm:text-5xl">
          {pokemon.name}
        </h1>
        <p>{pokemon.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {pokemon.types.map((type) => (
            <Pill key={type} type={type} className="capitalize">
              {type}
            </Pill>
          ))}
        </div>
      </div>
      <GenderCard gender={pokemon.gender} />
      <AbilitiesCard ability={pokemon.ability} />
    </div>
  );
};

export default PokemonDetail;
