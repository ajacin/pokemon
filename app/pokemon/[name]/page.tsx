import { Suspense } from "react";
import PokemonLoading from "./loading";
import PokemonDetail from "./_components/pokemon-detail";

const PokemonPage = ({ params }: { params: Promise<{ name: string }> }) => {
  return (
    <Suspense fallback={<PokemonLoading />}>
      <PokemonDetail params={params}></PokemonDetail>
    </Suspense>
  );
};

export default PokemonPage;
