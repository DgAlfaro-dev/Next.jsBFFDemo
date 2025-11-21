import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';
import path from 'path';
import { fileURLToPath } from 'url';

const packageDefinition = protoLoader.loadSync(
  path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../proto/pokemon.proto')
);
const { pokemon } = grpc.loadPackageDefinition(packageDefinition);

const client = new pokemon.PokemonService(
  'localhost:50051',
  grpc.credentials.createInsecure()
);

export function listPokemonGrpc(limit = 20) {
  return new Promise((resolve, reject) => {
    client.ListPokemon({ limit }, (err, response) => {
      if (err) return reject(err);
      resolve(response);
    });
  });
}
