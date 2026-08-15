const { getPokemonById, getMoveByName, getPokemonMoves, POKEMON_DATA, MOVES_DATA } = require("./data.js");

function calculateDamage(attacker, defender, move) {
    let hit;
    let damage = 0;
    let result;
    var atkAccuracy = Math.floor(Math.random() * (100 - 0 + 1))
    if (atkAccuracy <= move.accuracy){
        hit = true
        if (move.category === "Special") {
            damage = Math.floor(((((2 *attacker.level / 5) + 2) * (move.power * (attacker.baseSpAttack / defender.baseSpDefense))) / 50) + 2)
        }
        else if (move.category === "Physical") {
            damage = Math.floor(((((2 *attacker.level / 5) + 2) * (move.power * (attacker.baseAttack / defender.baseDefense))) / 50) + 2)
        }
        else if (move.category === "Status") {
            console.log("Você infligiu o oponente com status.")
        }
    }
    else if (atkAccuracy > move.accuracy){
        hit = false
        console.log("Você errou o ataque.")
    }
    result = {hit, damage}
    return result
}
let resultado;
resultado = calculateDamage(POKEMON_DATA[0], POKEMON_DATA[1], MOVES_DATA["Vine Whip"])
console.log("hit: " + resultado.hit + " dano: " + resultado.damage)
resultado = calculateDamage(POKEMON_DATA[0], POKEMON_DATA[1], MOVES_DATA["Sleep Powder"])
console.log("hit: " + resultado.hit + " dano: " + resultado.damage)
resultado = calculateDamage(POKEMON_DATA[0], POKEMON_DATA[1], MOVES_DATA["Toxic"])
console.log("hit: " + resultado.hit + " dano: " + resultado.damage)