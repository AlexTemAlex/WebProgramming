const params = new URLSearchParams(window.location.search);
const nombre = params.get("name");

async function cargarDetalle() {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
  const data = await res.json();

  const contenedor = document.getElementById("detalle");

  contenedor.innerHTML = `
    <h2 class="text-capitalize">${data.name}</h2>
    <img src="${data.sprites.front_default}" class="d-block mx-auto img-fluid mb-3" style="width:150px;">
    
    <p><strong>Altura:</strong> ${data.height}</p>
    <p><strong>Peso:</strong> ${data.weight}</p>
    <p><strong>Tipos:</strong> ${data.types.map(t => t.type.name).join(", ")}</p>
  `;
}

cargarDetalle();