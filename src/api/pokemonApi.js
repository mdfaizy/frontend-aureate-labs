import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const searchPokemon = (name) =>
  API.get(`/pokemons?name=${name}`);
