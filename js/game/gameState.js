//Esse seria o estado atual do jogo.

//A ideia é separar:
//dados do jogo de interface que mostra os dados

export const gameState = {
    player: {
        name: "Player",
        pokemon: []
    },

    enemy: {
        pokemon: []
    },

    currentPokemon: null,

    currentEnemy: null
};