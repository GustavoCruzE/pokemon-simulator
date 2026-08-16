function getBaseStatsTotal(pokemon) {
    return pokemon.baseHp + pokemon.baseAttack + pokemon.baseDefense + pokemon.baseSpAttack + pokemon.baseSpDefense + pokemon.baseSpeed
}

function getPokemonById(id) {
    return POKEMON_DATA.find(pokemon => pokemon.id === id) 
    //Procura o pokémon dentro de POKEMON_DATA que tenha o mesmo id na variável que o passado pela função
}

function getMoveByName(name) {
    return MOVES_DATA[name]
    //Procura as informações do ataque dentro de MOVES_DATA
}

function getPokemonMoves(pokemon) {
    return pokemon.moves.map(moveName => getMoveByName(moveName))
    //Olha os ataques dentro do pokémon recebido e mapeia, salva os nomes na novavariável (movelist) e getMoveByName recebe 
    // individualmente cada ataque na lista para pegar as informações
}

const bulbasaur= {
    id: 1,
    name: "Bulbasaur",
    types: ["Grass", "Poison"],
    level: 5,
    baseHp: 45,
    baseAttack: 49,
    baseDefense: 49,
    baseSpAttack: 65,
    baseSpDefense: 65,
    baseSpeed: 45,
    moves: ["Vine Whip", "Sleep Powder", "Toxic", "Solar Beam"]
}

const snom = {
    id: 872,
    name: "Snom",
    types: ["Ice", "Bug"],
    level: 3,
    baseHp: 30,
    baseAttack: 25,
    baseDefense: 35,
    baseSpAttack: 45,
    baseSpDefense: 30,
    baseSpeed: 20,
    moves: ["Powder Snow", "Struggle Bug", "Icy Wind", "Protect"]
}
const POKEMON_DATA = [bulbasaur, snom]

const MOVES_DATA = {
    "Vine Whip": {
        type: "Grass",
        category: "Physical",
        power: 45,
        accuracy: 100
    },
    "Sleep Powder": {
        type: "Grass",
        category: "Status",
        power: 0,
        accuracy: 75
    },
    "Toxic": {
        type: "Poison",
        category: "Status",
        power: 0,
        accuracy: 90
    },
    "Solar Beam": {
        type: "Grass",
        category: "Special",
        power: 120,
        accuracy: 100
    }
}


module.exports = { getPokemonById, getMoveByName, getPokemonMoves, getBaseStatsTotal, POKEMON_DATA, MOVES_DATA };