# Pokemon Gallery

A small Next.js app that shows 12 random Pokemon from PokeAPI in a grid. Clicking a card opens a page with the Pokemon's details.

## Running

Needs Node 20.9 or newer.

    npm install
    npm run dev

Open http://localhost:3000.

vercel URL: https://pokemon-plum-eight.vercel.app/

## Experiment

Each visitor is assigned control or variant on their first request, 50/50. The choice is stored in the `pokemon_experiment` cookie for 30 days, so the grid people see and the events they send always match.

- control: grid in normal order
- variant: last card moved to the first spot

To force one, visit `/?exp=control` or `/?exp=variant`. The override sticks in the cookie after that, so clear the cookie to get a fresh random assignment.

To visually test with the AI use urls like http://localhost:3000/?exp=control&ids=1,2,3,4 and http://localhost:3000/?exp=variant&&ids=1,2,3,4 to see the UI shift in action and easy to understand

live versions : https://pokemon-plum-eight.vercel.app/?exp=variant&ids=1,2,3,4 and https://pokemon-plum-eight.vercel.app/?exp=control&ids=1,2,3,4

The assignment happens in `proxy.ts` on the server and gets passed down through a request header.

## Event tracking

Clicking a card logs this to the browser console:

    [analytics] {
      event: "pokemon_card_click",
      experiment: "control",
      pokemon: "pikachu",
      timestamp: "2026-12-06T18:00:00.000Z"
    }

## How it works

- `app/page.tsx` renders the grid. It picks 12 unique random IDs and fetches them in parallel. The grid is regenerated on every load.
- `app/pokemon/[name]/page.tsx` is the detail route. It fetches the Pokemon and its species record, then shows the flavor text, gender split, and abilities.
- All PokeAPI calls live in `lib/pokemon-api.ts`.
- `proxy.ts` does the experiment assignment. `lib/experiments.ts` holds the shared types and constants, `lib/analytics.ts` is the mock tracker.

## Notes

- Automated tests were omitted to keep the scope focused on the core exercise.
- A page reload gets the new list
