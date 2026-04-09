async function cargarPokemon() {
  const contenedor = document.getElementById("contenedor");
  contenedor.innerHTML = "Cargando...";

  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10");
  const data = await res.json();

  contenedor.innerHTML = "";

  for (let p of data.results) {
    const res2 = await fetch(p.url);
    const detalle = await res2.json();

    const card = document.createElement("div");

    card.innerHTML = `
      <h3>${detalle.name}</h3>
      <img src="${detalle.sprites.front_default}" />
    `;

    card.style.cursor = "pointer";

    card.addEventListener("click", () => {
    window.location.href = `item.html?name=${detalle.name}`;
    });

    contenedor.appendChild(card);
  }
}

document.addEventListener("DOMContentLoaded", cargarPokemon);