export async function listPokemon(limit = 20) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);
  if (!res.ok) throw new Error('PokéAPI error');
  return res.json(); // { results: [...] }
}
