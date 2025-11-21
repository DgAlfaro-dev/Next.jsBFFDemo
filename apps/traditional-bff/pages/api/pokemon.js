import { listPokemon } from 'shared/sdk';

export default async function handler(req, res) {
  try {
    const data = await listPokemon(30); // REST
    res.status(200).json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
