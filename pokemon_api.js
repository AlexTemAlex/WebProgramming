async function cargarPokemon() {
  const contenedor = document.getElementById("contenedor");
  contenedor.innerHTML = "Cargando...";

  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
  const data = await res.json();

  const detalles = await Promise.all(
    data.results.map(p => fetch(p.url).then(r => r.json()))
  );

  listaPokemon = detalles;

  render(listaPokemon);
}

function render(lista) {
  const contenedor = document.getElementById("contenedor");
  contenedor.innerHTML = "";

  lista.forEach(detalle => {
    const col = document.createElement("div");
    col.className = "col-4 col-md-2 mb-3";

    const card = document.createElement("div");
    card.className = "card p-2 text-center h-100 shadow-sm";

    card.innerHTML = `
      <h6 class="text-capitalize">${detalle.name}</h6>
      <img src="${detalle.sprites.front_default}" class="img-fluid"/>
    `;

    card.style.cursor = "pointer";
    card.addEventListener("click", () => {
      window.location.href = `item.html?name=${detalle.name}`;
    });

    col.appendChild(card);
    contenedor.appendChild(col);
  });
}

function buscar() {
  const texto = document.getElementById("inp_search").value.toLowerCase();

  const filtrados = listaPokemon.filter(p =>
    p.name.toLowerCase().includes(texto)
  );

  render(filtrados);
}

let listaPokemon = [];

document.addEventListener("DOMContentLoaded", () => {

  cargarPokemon();

  // evitar recarga del form
  document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    buscar();
  });

  document.getElementById("bttn_search").addEventListener("click", buscar);

});

