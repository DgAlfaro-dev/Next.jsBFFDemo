// AUTO-GENERATED FILE: pokemon_pb.js
'use strict';
var jspb = require('google-protobuf');
var goog = jspb;
var global = Function('return this')();

goog.exportSymbol('proto.pokemon.ListRequest', null, global);
goog.exportSymbol('proto.pokemon.ListResponse', null, global);
goog.exportSymbol('proto.pokemon.Pokemon', null, global);

/** @constructor */
proto.pokemon.ListRequest = function(opt_data) {};
/** @constructor */
proto.pokemon.Pokemon = function(opt_data) {
  this.name = '';
  this.url = '';
};
/** @constructor */
proto.pokemon.ListResponse = function(opt_data) {
  this.results = [];
};
module.exports = proto.pokemon;
