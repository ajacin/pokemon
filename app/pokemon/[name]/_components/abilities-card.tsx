import type { PokemonAbility } from "@/lib/pokemon";

const AbilitiesCard = ({ ability }: { ability: PokemonAbility[] }) => {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 text-card-foreground">
      <div className="flex items-start justify-between gap-4">
        <span className="text-sm font-medium text-muted-foreground">
          Abilities
        </span>
        {ability.length === 0 ? (
          <span className="text-sm text-muted-foreground">—</span>
        ) : (
          <ul className="flex flex-wrap justify-end gap-2">
            {ability.map((entry) => (
              <li
                key={entry.name}
                className="rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground capitalize"
              >
                {entry.name}
                {entry.isHidden && (
                  <span className="ml-1 text-xs font-normal text-muted-foreground">
                    (hidden)
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default AbilitiesCard;
