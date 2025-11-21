import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';
import fetch from 'node-fetch';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROTO_PATH = path.resolve(__dirname, '../../proto/pokemon.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});
const proto = grpc.loadPackageDefinition(packageDefinition).pokemon;

function listPokemon(call, callback) {
  const limit = call.request.limit || 10;

  fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`)
    .then((res) => res.json())
    .then((data) => {
      callback(null, { results: data.results });
    })
    .catch((err) => {
      callback(err);
    });
}

const server = new grpc.Server();
server.addService(proto.PokemonService.service, {
  ListPokemon: listPokemon,
});

const PORT = '0.0.0.0:50051';
server.bindAsync(PORT, grpc.ServerCredentials.createInsecure(), () => {
  console.log(`✅ gRPC server running at ${PORT}`);
  server.start();
});
