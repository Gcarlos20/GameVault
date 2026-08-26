const storageKey = "gamevault.games";

const starterGames = [
  {
    id: 1,
    title: "Red Dead Redemption 2",
    genre: "Accion / Aventura",
    rating: 4.9,
    progress: 70,
    status: "PLAYING",
    favorite: true,
  },
  {
    id: 2,
    title: "Elden Ring",
    genre: "RPG",
    rating: 4.9,
    progress: 100,
    status: "COMPLETED",
    favorite: true,
  },
  {
    id: 3,
    title: "Cyberpunk 2077",
    genre: "RPG",
    rating: 4.7,
    progress: 45,
    status: "PLAYING",
    favorite: false,
  },
  {
    id: 4,
    title: "Hollow Knight",
    genre: "Metroidvania",
    rating: 4.8,
    progress: 20,
    status: "BACKLOG",
    favorite: true,
  },
];

const statusLabels = {
  PLAYING: "Jugando",
  COMPLETED: "Completado",
  BACKLOG: "Pendiente",
};

const coverClasses = ["amber", "violet", "cyan", "green", "rose", "blue"];

const state = {
  games: loadGames(),
  filter: "all",
  query: "",
};

const elements = {
  sidebar: document.querySelector("#sidebar"),
  menuButton: document.querySelector("#menuButton"),
  searchInput: document.querySelector("#searchInput"),
  resetButton: document.querySelector("#resetButton"),
  showPlayingButton: document.querySelector("#showPlayingButton"),
  addGameButton: document.querySelector("#addGameButton"),
  filterTabs: document.querySelectorAll(".filter-tab"),
  gamesGrid: document.querySelector("#gamesGrid"),
  timeline: document.querySelector("#timeline"),
  gamesCount: document.querySelector("#gamesCount"),
  completedCount: document.querySelector("#completedCount"),
  completedText: document.querySelector("#completedText"),
  favoritesCount: document.querySelector("#favoritesCount"),
  averageProgress: document.querySelector("#averageProgress"),
  sideProgress: document.querySelector("#sideProgress"),
  gameDialog: document.querySelector("#gameDialog"),
  gameForm: document.querySelector("#gameForm"),
  closeDialogButton: document.querySelector("#closeDialogButton"),
  cancelDialogButton: document.querySelector("#cancelDialogButton"),
  dialogTitle: document.querySelector("#dialogTitle"),
  gameId: document.querySelector("#gameId"),
  titleInput: document.querySelector("#titleInput"),
  genreInput: document.querySelector("#genreInput"),
  ratingInput: document.querySelector("#ratingInput"),
  progressInput: document.querySelector("#progressInput"),
  statusInput: document.querySelector("#statusInput"),
  favoriteInput: document.querySelector("#favoriteInput"),
};

function loadGames() {
  const savedGames = localStorage.getItem(storageKey);

  if (!savedGames) {
    return starterGames;
  }

  try {
    const parsedGames = JSON.parse(savedGames);
    return Array.isArray(parsedGames) ? parsedGames : starterGames;
  } catch {
    return starterGames;
  }
}

function saveGames() {
  localStorage.setItem(storageKey, JSON.stringify(state.games));
}

function getVisibleGames() {
  const query = state.query.trim().toLowerCase();

  return state.games.filter((game) => {
    const matchesFilter = state.filter === "all" || game.status === state.filter;
    const matchesQuery =
      !query ||
      game.title.toLowerCase().includes(query) ||
      game.genre.toLowerCase().includes(query);

    return matchesFilter && matchesQuery;
  });
}

function render() {
  renderStats();
  renderGames();
  renderTimeline();
}

function renderStats() {
  const total = state.games.length;
  const completed = state.games.filter((game) => game.status === "COMPLETED").length;
  const favorites = state.games.filter((game) => game.favorite).length;
  const average = total
    ? Math.round(state.games.reduce((sum, game) => sum + Number(game.progress), 0) / total)
    : 0;

  elements.gamesCount.textContent = total;
  elements.completedCount.textContent = completed;
  elements.completedText.textContent = `${total ? Math.round((completed / total) * 100) : 0}% de tu coleccion`;
  elements.favoritesCount.textContent = favorites;
  elements.averageProgress.textContent = `${average}%`;
  elements.sideProgress.textContent = `${average}%`;
}

function renderGames() {
  const visibleGames = getVisibleGames();

  if (!visibleGames.length) {
    elements.gamesGrid.innerHTML = `<p class="empty-state">No hay juegos que coincidan con tu busqueda.</p>`;
    return;
  }

  elements.gamesGrid.innerHTML = visibleGames
    .map((game, index) => {
      const coverClass = coverClasses[index % coverClasses.length];
      const favoriteLabel = game.favorite ? "Quitar favorito" : "Marcar favorito";

      return `
        <article class="game-card ${coverClass}">
          <div class="game-cover">
            <div class="card-toolbar">
              <span class="status">${statusLabels[game.status]}</span>
              <button class="mini-button" data-action="favorite" data-id="${game.id}" aria-label="${favoriteLabel}">
                ${game.favorite ? "♥" : "♡"}
              </button>
            </div>
            <strong>${escapeHtml(game.title)}</strong>
          </div>

          <div class="game-info">
            <h3>${escapeHtml(game.title)}</h3>
            <p>★ ${Number(game.rating).toFixed(1)} · ${escapeHtml(game.genre)}</p>

            <div class="progress-row">
              <span>${game.progress}%</span>
              <div class="progress-track">
                <span style="width: ${game.progress}%;"></span>
              </div>
            </div>

            <div class="card-actions">
              <button class="secondary-button small-button" data-action="edit" data-id="${game.id}">Editar</button>
              <button class="secondary-button small-button danger-button" data-action="delete" data-id="${game.id}">Eliminar</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderTimeline() {
  const latest = [...state.games]
    .sort((first, second) => second.id - first.id)
    .slice(0, 4);

  elements.timeline.innerHTML = latest
    .map(
      (game) => `
        <article>
          <span></span>
          <div>
            <strong>${escapeHtml(game.title)}</strong>
            <p>${statusLabels[game.status]} · ${game.progress}% completado</p>
          </div>
        </article>
      `
    )
    .join("");
}

function openForm(game = null) {
  elements.gameForm.reset();
  elements.dialogTitle.textContent = game ? "Editar juego" : "Agregar juego";
  elements.gameId.value = game?.id ?? "";
  elements.titleInput.value = game?.title ?? "";
  elements.genreInput.value = game?.genre ?? "";
  elements.ratingInput.value = game?.rating ?? 4;
  elements.progressInput.value = game?.progress ?? 0;
  elements.statusInput.value = game?.status ?? "BACKLOG";
  elements.favoriteInput.checked = Boolean(game?.favorite);
  elements.gameDialog.showModal();
}

function handleSubmit(event) {
  event.preventDefault();

  const id = Number(elements.gameId.value);
  const game = {
    id: id || Date.now(),
    title: elements.titleInput.value.trim(),
    genre: elements.genreInput.value.trim(),
    rating: clamp(Number(elements.ratingInput.value), 0, 5),
    progress: clamp(Number(elements.progressInput.value), 0, 100),
    status: elements.statusInput.value,
    favorite: elements.favoriteInput.checked,
  };

  if (!game.title || !game.genre) {
    return;
  }

  state.games = id
    ? state.games.map((currentGame) => (currentGame.id === id ? game : currentGame))
    : [game, ...state.games];

  saveGames();
  render();
  elements.gameDialog.close();
}

function handleGameAction(event) {
  const button = event.target.closest("[data-action]");

  if (!button) {
    return;
  }

  const id = Number(button.dataset.id);
  const game = state.games.find((currentGame) => currentGame.id === id);

  if (!game) {
    return;
  }

  if (button.dataset.action === "favorite") {
    game.favorite = !game.favorite;
  }

  if (button.dataset.action === "edit") {
    openForm(game);
    return;
  }

  if (button.dataset.action === "delete") {
    state.games = state.games.filter((currentGame) => currentGame.id !== id);
  }

  saveGames();
  render();
}

function setFilter(filter) {
  state.filter = filter;
  elements.filterTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.filter === filter);
  });
  render();
  document.querySelector("#biblioteca").scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetLibrary() {
  state.games = starterGames.map((game) => ({ ...game }));
  state.filter = "all";
  state.query = "";
  elements.searchInput.value = "";
  saveGames();
  setFilter("all");
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function escapeHtml(value) {
  const container = document.createElement("span");
  container.textContent = value;
  return container.innerHTML;
}

elements.menuButton.addEventListener("click", () => {
  elements.sidebar.classList.toggle("open");
});

elements.searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderGames();
});

elements.addGameButton.addEventListener("click", () => openForm());
elements.showPlayingButton.addEventListener("click", () => setFilter("BACKLOG"));
elements.resetButton.addEventListener("click", resetLibrary);
elements.closeDialogButton.addEventListener("click", () => elements.gameDialog.close());
elements.cancelDialogButton.addEventListener("click", () => elements.gameDialog.close());
elements.gameForm.addEventListener("submit", handleSubmit);
elements.gamesGrid.addEventListener("click", handleGameAction);

elements.filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => setFilter(tab.dataset.filter));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    elements.sidebar.classList.remove("open");
  }
});

render();
