//Aqui ficaria tudo relacionado à PokeAPI. Por exemplo:

const API_URL = "https://pokeapi.co/api/v2";

export async function getPokemon(name) {
    const response = await fetch(`${API_URL}/pokemon/${name}`);

    if (!response.ok) {
        throw new Error("Pokémon não encontrado");
    }

    return await response.json();
}

//Depois qualquer parte do jogo pode fazer:
//import { getPokemon } from "./api/pokeapi.js";
//const pokemon = await getPokemon("squirtle");