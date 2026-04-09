async function cargarPokemon() {
  const contenedor = document.getElementById("contenedor");
  contenedor.innerHTML = "Cargando...";

  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
  const data = await res.json();

  contenedor.innerHTML = "";

  for (let p of data.results) {
    const res2 = await fetch(p.url);
    const detalle = await res2.json();

    // 🔹 columna Bootstrap
    const col = document.createElement("div");
    col.className = "col-4 col-md-2 mb-3";

    // 🔹 card
    const card = document.createElement("div");
    card.className = "card p-2 text-center h-100 shadow-sm";

    card.innerHTML = `
      <h6 class="text-capitalize">${detalle.name}</h6>
      <img src="${detalle.sprites.front_default}" class="img-fluid"/>
    `;

    // click
    card.style.cursor = "pointer";
    card.addEventListener("click", () => {
      window.location.href = `item.html?name=${detalle.name}`;
    });

    // 🔥 importante: meter card dentro de col
    col.appendChild(card);

    // 🔥 y col dentro del contenedor
    contenedor.appendChild(col);
  }
}

document.addEventListener("DOMContentLoaded", cargarPokemon);