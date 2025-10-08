import { pokemons } from "./pokemons.js";

const pokemonsWrapper = document.querySelector(".pokemons");
const sortSelect = document.querySelector("#sortingselect");
const searchInput = document.querySelector("#searchInput");
const favPanel = document.querySelector(".favorites");
const favList = document.querySelector("#favList");
const favCount = document.querySelector("#favCount");
const closeFav = document.querySelector("#closeFav");

let favorites = [];

// --- drawCards ---
const drawCards = (arr) => {
  pokemonsWrapper.innerHTML = "";

  arr.forEach((pokemon) => {
    const isFav = favorites.some((f) => f.id === pokemon.id);
    pokemonsWrapper.innerHTML += `
      <div class="pokemon-card">
        <span class="star ${isFav ? "active" : ""}" data-id="${pokemon.id}">★</span>
        <span class="num-tag">${pokemon.num}</span>
        <p><b>${pokemon.name}</b></p>
        <img src="${pokemon.img}" alt="${pokemon.name}">
        <p class="type">${pokemon.type.join(" ")}</p>
        <p>Candy count: ${pokemon.candy_count ?? "undefined"}</p>
        <p>${pokemon.weight}</p>
        <p>${pokemon.weaknesses.join(" ")}</p>
        <p style="background:cyan;padding:2px;border-radius:5px;display:inline-block;">${pokemon.spawn_time}</p>
      </div>
    `;
  });

  // Yulduzchani bosish hodisasi
  document.querySelectorAll(".star").forEach((star) => {
    star.addEventListener("click", () => {
      const id = Number(star.dataset.id);
      toggleFavorite(id);
    });
  });
};

drawCards(pokemons);

// --- Sortlash ---
sortSelect.addEventListener("change", (e) => {
  const val = e.target.value;
  let sorted = [...pokemons];
  if (val === "a-z") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (val === "z-a") {
    sorted.sort((a, b) => b.name.localeCompare(a.name));
  }
  drawCards(sorted);
});

// --- Search ---
document.querySelector("#searchBtn").addEventListener("click", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = pokemons.filter((p) =>
    p.name.toLowerCase().includes(value)
  );
  drawCards(filtered);
});

// --- Favoritega qo‘shish/olib tashlash ---
function toggleFavorite(id) {
  const pokemon = pokemons.find((p) => p.id === id);
  const index = favorites.findIndex((f) => f.id === id);

  if (index === -1) {
    favorites.push(pokemon);
  } else {
    favorites.splice(index, 1);
  }

  favCount.textContent = favorites.length;
  drawFavorites();
  drawCards(pokemons);

  favPanel.classList.add("active");
}

// --- Favorite panelni chizish ---
function drawFavorites() {
  favList.innerHTML = favorites
    .map(
      (p) => `
      <div class="pokemon-card">
        <p><b>${p.name}</b></p>
        <img src="${p.img}" alt="${p.name}">
        <p class="type">${p.type.join(" ")}</p>
        <p>Candy count: ${p.candy_count ?? "undefined"}</p>
      </div>
    `
    )
    .join("");
}

// --- Panelni yopish ---
closeFav.addEventListener("click", () => {
  favPanel.classList.remove("active");
});
