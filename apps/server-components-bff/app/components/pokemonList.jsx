import { listPokemonGrpc } from 'shared/sdk';

// 💡 COMPONENTE DE SERVIDOR (no "use client")
export default async function PokemonList() {
  const { results } = await listPokemonGrpc(30); // gRPC
  return (
    <ul className="grid grid-cols-2 gap-2">
      {results.map((p) => (
        <li key={p.name} className="p-2 bg-blue-100 rounded">
          {p.name}
        </li>
      ))}
    </ul>
  );
}
