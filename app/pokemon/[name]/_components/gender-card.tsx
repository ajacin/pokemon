import type { PokemonGender } from "@/lib/pokemon";

const GenderCard = ({ gender }: { gender: PokemonGender | null }) => {
  if (!gender) {
    return (
      <div className="flex items-center justify-between rounded-2xl border border-border bg-white p-4">
        <span className="text-sm font-medium text-stone-500">Gender</span>
        <span className="text-sm text-stone-500">Genderless</span>
      </div>
    );
  }

  const female = Math.round(gender.female);
  const male = Math.round(gender.male);

  return (
    <div className="rounded-2xl border border-border bg-white p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-stone-500">Gender</span>
        <div className="flex gap-4 text-sm font-medium">
          <span className="text-pink-600">♀ {female}%</span>
          <span className="text-blue-600">♂ {male}%</span>
        </div>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-blue-500">
        <div
          className="h-full rounded-full bg-pink-500"
          style={{ width: `${female}%` }}
        />
      </div>
    </div>
  );
};

export default GenderCard;
