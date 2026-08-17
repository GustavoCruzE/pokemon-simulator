async function fetchPokemonFromApi(nameOrId){
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nameOrId}`);
    const data = await response.json();

    return data
}

function parsePokemonFromApiData(data){
    let pokemon = {
        id: data.id,
        name: data.name,
        types: data.types.map(item => item.type.name),
        //Filtra os stats de data e pega o stat que bate com o nome correspondente e depois pega apenas o base_stat
        baseHp: data.stats.find(baseStats => baseStats.stat.name === "hp").base_stat,
        baseAttack: data.stats.find(baseStats => baseStats.stat.name === "attack").base_stat,
        baseDefense: data.stats.find(baseStats => baseStats.stat.name === "defense").base_stat,
        baseSpAttack: data.stats.find(baseStats => baseStats.stat.name === "special-attack").base_stat,
        baseSpDefense: data.stats.find(baseStats => baseStats.stat.name === "special-defense").base_stat,
        baseSpeed: data.stats.find(baseStats => baseStats.stat.name === "speed").base_stat
    }
    return pokemon
}

async function instantiatePokemon(id){
    let data = await fetchPokemonFromApi(id);
    let pokemon = parsePokemonFromApiData(data);

    return pokemon
}

async function instantiateRandomPokemonFromApi(){
    if (MAX_DEX_NUMBER === null) {
        await loadPokemonCount();
    }
    let randomPokemonId = Math.floor(Math.random() * (MAX_DEX_NUMBER - MIN_DEX_NUMBER + 1)) + MIN_DEX_NUMBER
    return instantiatePokemon(randomPokemonId)
}

let MAX_DEX_NUMBER = null
let MIN_DEX_NUMBER = 1

async function loadPokemonCount() {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/");
    const data = await response.json();

    MAX_DEX_NUMBER = data.count;
}

function getLevelUpDetail(moveEntry){
    const levelUpEntries = moveEntry.version_group_details.filter(d => d.move_learn_method.name === "level-up");
    if (levelUpEntries.length === 0){
        return undefined;
    }
    const lastEntry = levelUpEntries[levelUpEntries.length - 1];
    return lastEntry.level_learned_at
}

function getLevelUpMoves(moveList) {
    const filtered = moveList.filter(item => getLevelUpDetail(item) !== undefined)
    const mapped = filtered.map(item => ({move: item.move.name, level: getLevelUpDetail(item)}))
    return mapped
}

async function fetchMoveFromApi(name) {
    const response = await fetch(`https://pokeapi.co/api/v2/move/${name}`)
    const data = await response.json()
    return data
}

function parseMoveFromApiData(data) {
    return{
        name: data.name,
        type: data.type.name,
        power: data.power ?? 0,
        pp: data.pp,
        accuracy: data.accuracy,
        category: data.damage_class.name
    }
}

async function testMoveParsing() {
    const data = await fetchPokemonFromApi(151)
    const moves = getLevelUpMoves(data.moves)

    for (const m of moves){
        const fetchedMove = await fetchMoveFromApi(m.move)
        const parsedmoves = parseMoveFromApiData(fetchedMove)
        console.log(parsedmoves)
    }
}

async function main() {
    await loadPokemonCount(); // espera terminar antes de continuar
    //console.log(`Total de Pokémon disponíveis: ${MAX_DEX_NUMBER}`);
  
    testMoveParsing()

    //const pokemon = await instantiateRandomPokemonFromApi();
    //console.log(pokemon);
}

main()