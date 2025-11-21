// AUTO-GENERATED FILE: pokemon_grpc_pb.js
'use strict';
var grpc = require('@grpc/grpc-js');
var pokemon_pb = require('./pokemon_pb.js');

function serialize_pokemon_ListRequest(arg) {
  return Buffer.from([]);
}

function deserialize_pokemon_ListRequest(buffer_arg) {
  return {};
}

function serialize_pokemon_ListResponse(arg) {
  return Buffer.from([]);
}

function deserialize_pokemon_ListResponse(buffer_arg) {
  return {};
}

var PokemonService = exports.PokemonService = {
  listPokemon: {
    path: '/pokemon.PokemonService/ListPokemon',
    requestStream: false,
    responseStream: false,
    requestType: 'proto.pokemon.ListRequest',
    responseType: 'proto.pokemon.ListResponse',
    requestSerialize: serialize_pokemon_ListRequest,
    requestDeserialize: deserialize_pokemon_ListRequest,
    responseSerialize: serialize_pokemon_ListResponse,
    responseDeserialize: deserialize_pokemon_ListResponse,
  },
};

exports.PokemonServiceClient = grpc.makeGenericClientConstructor(PokemonService);
