const btn = document.getElementById("btn");
const salida = document.getElementById("resultado");

const url = "https://pokeapi.co/api/v2/pokemon?limit=50";

const traducirTipo = (tipo) => {
  const traducciones = {
    fire: "Fuego",
    water: "Agua",
    grass: "Planta",
    electric: "Eléctrico",
    ice: "Hielo",
    fighting: "Lucha",
    poison: "Veneno",
    ground: "Tierra",
    flying: "Volador",
    psychic: "Psíquico",
    bug: "Bicho",
    rock: "Roca",
    ghost: "Fantasma",
    dragon: "Dragón",
    dark: "Siniestro",
    steel: "Acero",
    fairy: "Hada",
    normal: "Normal"
  };
  return traducciones[tipo] || tipo;
};

function renderPokemon(pokemones) {
  const html = pokemones.map(p => `
    <div class="col-md-4 col-lg-3">
      <div class="card text-center h-100">
        <img src="${p.sprites.front_default}" class="card-img-top" alt="${p.name}">
        <div class="card-body">
          <h5 class="card-title text-primary">${p.name.toUpperCase()}</h5>
          <p class="card-text">
            <strong>Altura:</strong> ${(p.height / 10).toFixed(1)} m<br>
            <strong>Peso:</strong> ${(p.weight / 10).toFixed(1)} kg<br>
            <strong>Tipo:</strong> ${p.types.map(t => traducirTipo(t.type.name)).join(", ")}
          </p>
        </div>
      </div>
    </div>
  `).join("");

  salida.innerHTML = html;
}

btn.addEventListener("click", async () => {
  salida.classList.add("loading");
  salida.innerHTML = `<p class="text-center">Cargando Pokémon...</p>`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();

    const detalles = await Promise.all(
      data.results.map(p => fetch(p.url).then(r => r.json()))
    );

    renderPokemon(detalles);
  } catch (err) {
    console.error("Error al obtener datos:", err);
    salida.innerHTML = `<p class="error">Ocurrió un error al cargar los Pokémon.</p>`;
  } finally {
    salida.classList.remove("loading");
  }
});
