import fetch from "node-fetch";

//Obtener el nombre del pokémon desde los argumentos de la línea de comandos
const nombrePokemon = process.argv[2];

if (!nombrePokemon) {
  console.error('Por favor, proporciona el nombre de un pokémon como argumento.');
  process.exit(1);
}

async function obtenerPokemon(nombre) {
  try {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon/' + nombre);
    if (!response.ok) {
      throw new Error('Error, no se encontró el pokémon: ' + nombre);
    }
    const data = await response.json();
    return {
      nombre: data.name,
      id: data.id,
      peso: data.weight,
      tipos: data.types.map(tipo => tipo.type.name)
    };
  } catch (error) {
    throw new Error(error.message);
  }
}

obtenerPokemon(nombrePokemon)
  .then(pokemon => {
    console.log('Nombre:', pokemon.nombre);
    console.log('Número de Pokédex: ', pokemon.id);
    console.log('Peso:', pokemon.peso);
    console.log('Tipos:', pokemon.tipos.join(', '));
  })
  .catch(error => {
    console.error('Error: ', error.message);
  });