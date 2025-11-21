import PokemonList from './components/PokemonList';

export default function Home() {
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Pokémon (Server Components BFF)</h1>
      <PokemonList />
    </main>
  );
}
