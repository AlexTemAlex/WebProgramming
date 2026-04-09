const params = new URLSearchParams(window.location.search);
const nombre = params.get("name");

async function cargarDetalle() {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
  const data = await res.json();

  const contenedor = document.getElementById("detalle");

  contenedor.innerHTML = `
    <h1>${data.name}</h1>
    <img src="${data.sprites.front_default}" />
    <p>Altura: ${data.height}</p>
    <p>Peso: ${data.weight}</p>
    <p>Tipos: ${data.types.map(t => t.type.name).join(", ")}</p>
  `;
}

cargarDetalle();