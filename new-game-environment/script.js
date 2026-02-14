const sectionsRoot = document.getElementById('gameSections');
const searchInput = document.getElementById('searchInput');
const genreFilter = document.getElementById('genreFilter');
const cardTemplate = document.getElementById('gameCardTemplate');

function populateGenreFilter() {
  gameCatalog.forEach((group) => {
    const option = document.createElement('option');
    option.value = group.genre;
    option.textContent = group.genre;
    genreFilter.append(option);
  });
}

function makeCard(game) {
  const clone = cardTemplate.content.cloneNode(true);
  clone.querySelector('.game-title').textContent = game.title;
  clone.querySelector('.game-description').textContent = game.description;

  const playBtn = clone.querySelector('.play-btn');
  playBtn.href = game.url;
  playBtn.textContent = 'Play now';

  return clone;
}

function render() {
  const searchValue = searchInput.value.trim().toLowerCase();
  const selectedGenre = genreFilter.value;

  sectionsRoot.textContent = '';

  const visibleGroups = gameCatalog
    .filter((group) => selectedGenre === 'all' || group.genre === selectedGenre)
    .map((group) => ({
      genre: group.genre,
      games: group.games.filter((game) =>
        [game.title, game.description].some((field) => field.toLowerCase().includes(searchValue)),
      ),
    }))
    .filter((group) => group.games.length > 0);

  if (visibleGroups.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'No games match your current filters.';
    sectionsRoot.append(empty);
    return;
  }

  visibleGroups.forEach((group) => {
    const block = document.createElement('section');
    block.className = 'genre-block';

    const title = document.createElement('h2');
    title.className = 'genre-title';
    title.textContent = group.genre;

    const grid = document.createElement('div');
    grid.className = 'game-grid';

    group.games.forEach((game) => {
      grid.append(makeCard(game));
    });

    block.append(title, grid);
    sectionsRoot.append(block);
  });
}

populateGenreFilter();
render();

searchInput.addEventListener('input', render);
genreFilter.addEventListener('change', render);
