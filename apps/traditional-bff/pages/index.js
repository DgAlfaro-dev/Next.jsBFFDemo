import { useEffect, useState } from 'react';

export default function Home() {
  const [pokemon, setPokemon] = useState([]);

  useEffect(() => {
    fetch('/api/pokemon')
      .then((r) => r.json())
      .then((data) => setPokemon(data.results));
  }, []);

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Pokémon (API Route BFF)</h1>
      <ul className="grid grid-cols-2 gap-2">
        {pokemon.map((p) => (
          <li key={p.name} className="p-2 bg-green-100 rounded">
            {p.name}
          </li>
        ))}
      </ul>
    </main>
  );
}
