
/**
 * Ejercicio 1: Buscar y mostrar información del Pokemon con FETCH
 */
/**
 * Función para buscar pokemon ejercicio 1 y 2.
 * 
*/

async function buscarPokemon(){
    
    let inputPokemon = document.getElementById("pokemon-input");
    let infoPokemon = document.getElementById("pokemon-data");

    let nombre = inputPokemon.value.toLowerCase();

    console.log(nombre);

    let pokemon = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
    pokemon = await pokemon.json();

    infoPokemon.innerHTML = `<p>Nombre: ${pokemon.name}</p>
    <p>ID: ${pokemon.id}</p>
    <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}"/>`;   

}

function buscarPokemon2(){
    
    let inputPokemon = document.getElementById("pokemon-input");
    let infoPokemon = document.getElementById("pokemon-data");

    let nombre = inputPokemon.value.toLowerCase();

    console.log("Con Then");

    fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
    .then(response =>{
        if (!response.ok){
            throw new Error("Pokemon no encontrado");
        } 
        return response.json()
    })
    .then(data => {
        infoPokemon.innerHTML = `<p>Nombre: ${data.name}</p>
        <p>ID: ${data.id}</p>
        <img src="${data.sprites.front_default}" alt="${data.name}"/>
        </br>
        <button id="save-btn" class="btn">Agregar a la colección</button>`;
        document.getElementById('save-btn').addEventListener('click', () => {agregarALaColeccion(data)});
    }).catch(error =>{
        console.log(error);
        infoPokemon.innerHTML = `<p>Error: El Pokémon no existe.</p>`;
    })   

}

document.getElementById('search-btn').addEventListener('click',buscarPokemon2);

function agregarALaColeccion(data){
    let listaPokemon = document.getElementById("collection-list");
    let li = document.createElement("li");

    li.innerHTML = 
        `<p>Nombre: ${data.name}</p>
        <p>ID: ${data.id}</p>
        <img src="${data.sprites.front_default}" alt="${data.name}"/>`;

    listaPokemon.appendChild(li);
}


/**
 * Ejercicio 3: buscar pokemon con JQuery AJAX.
 */

function buscarPokemonJQueryAJAX(){
    
    let inputPokemon = document.getElementById("pokemon-input");
    let infoPokemon = document.getElementById("pokemon-data");
    let nombre = inputPokemon.value.toLowerCase();

    console.log("Con Ajax");

    $.ajax({
        url: `https://pokeapi.co/api/v2/pokemon/${nombre}`,
        type: "GET",
        dataType: "json",
        success: function(data){
            infoPokemon.innerHTML = `<p>Nombre: ${data.name}</p>
            <p>ID: ${data.id}</p>
            <img src="${data.sprites.front_default}" alt="${data.name}"/>
            </br>
            <button class="btn">Agregar a la colección</button>`;
        },
        error: function(error){
            console.log("Error: " + error);
            infoPokemon.innerHTML = `<p>Error: El Pokémon no existe.</p>`;
        }
    });

}

/**
 * Haciendo uso de JQuery, descomentar para usar la función buscarPokemonJQueryAJAX
*/

// $(document).ready(function(){
//     $('#search-btn').on('click', buscarPokemonJQueryAJAX);
// }); 


async function filtrarPorTipo(){
    const tipo = document.getElementById("type-filter").value;
    let infoPokemon = document.getElementById("pokemon-data");
    infoPokemon.innerHTML = "cargando...";

    fetch(`https://pokeapi.co/api/v2/type/${tipo}`)
    .then(response => {
        return response.json()
    })
    .then(data => {
        for(let i = 0; i < 5; i++){
            let pokemonInfo = data.pokemon[i].pokemon;
            const urlParts = pokemonInfo.url.split("/");
            const id = urlParts[urlParts.length - 2];

            infoPokemon.innerHTML += `
                <div>
                    <p>Nombre: ${pokemonInfo.name}</p>
                    <p>ID: ${id}</p>
                </div>`;
        }
    })
}


async function filtrarPorTipo2() {
    const tipo = document.getElementById("type-filter").value;
    let infoPokemon = document.getElementById("pokemon-data");
    infoPokemon.innerHTML = "Cargando...";

    const response = await fetch(`https://pokeapi.co/api/v2/type/${tipo}`);
    const data = await response.json();

    // 1. Creamos un arreglo de promesas. 
    // Se toma los datos de los pokemones del tipo que escogimos y se agarran los 5 primeros para hacerles un map
    // a cada uno de estos se le hace un fetch a su url para obtener los datos de estos pokemones y luego se pasa a json.
    // Lo que guarda en la variable promesas son las promesas que devuelve el fetch, promesas que despues ejecutaremos.
    
    //const promesas = data.pokemon.slice(0, 5).map(p => fetch(p.pokemon.url).then(res => res.json()));

    const promesas = []; //Crea el array de promesas
    const seleccionados = data.pokemon.slice(0, 20); //Seleccionamos los 5 primeros pokemon

    for (let i = 0; i < seleccionados.length; i++) {
        const p = seleccionados[i]; //Seleccionamos el pokemon
        const promesa = fetch(p.pokemon.url).then(res => res.json()); //Tomamos la promesa del url del pokemon
        promesas.push(promesa); //La metemos al array de promesas
    }

    // 2. Ejecutamos todas las promesas en paralelo y esperamos los resultados
    try {
        const resultados = await Promise.all(promesas);

        // 3. 'resultados' es un arreglo con los 5 objetos Pokémon completos
        infoPokemon.innerHTML = "";
        resultados.forEach(pokemon => {
            infoPokemon.innerHTML += `
                <div>
                    <p>${pokemon.name}</p>
                    <img src="${pokemon.sprites.front_default}" />
                </div>`;
        });

    } catch (error) {
        console.error("Una de las peticiones falló", error);
    }
}

document.getElementById("filter-btn").addEventListener("click", filtrarPorTipo2);