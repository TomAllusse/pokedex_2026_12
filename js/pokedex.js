// Étape 2 : la liste, la recherche, le tri et la fiche détaillée.
// Niveaux : ★ facile, ★★ moyen, ★★★ difficile. Les fonctions à écrire sont rangées dans cet ordre.
// Chaque fonction a sa spécification juste au-dessus d'elle : ce qu'elle reçoit, ce qu'elle renvoie
// ou ce qu'elle fait (avec le HTML à fabriquer) et ses règles. La page de l'étape 2 dit pourquoi elle
// existe, comment la découper et comment vérifier qu'elle marche. Le CSS est déjà écrit : avec les
// bonnes balises et les bonnes classes, tes éléments sont stylés tout seuls.

/**
 * Les 151 Pokémon propres de l'étape 1.
 * Ici, le tableau est vide : c'est main.js qui le remplit au démarrage, avec
 *   allPokemons = await loadPokedex();
 * Les fichiers JavaScript d'une même page partagent leurs variables globales : main.js peut donc
 * remplir cette variable, et tes fonctions la lisent une fois la page chargée.
 * Vérifie-le : dans la console de index.html, tape allPokemons.length (151).
 */
let allPokemons = [];

/**
 * Les critères choisis par l'utilisateur : ce qu'il cherche, et comment il trie.
 * setupList les met à jour, getVisiblePokemons s'en sert pour calculer la liste à afficher.
 */
const criteria = {
  query: '', // le texte tapé dans la recherche, "" au départ
  sort: 'number', // 'number' (par numéro) ou 'name' (par nom)
};

/** Le Pokémon affiché dans la fiche détaillée (null tant qu'aucune fiche n'est ouverte). */
let currentPokemon = null;

// Les éléments de la page dont tu as besoin, déjà récupérés une fois pour toutes : utilise-les.
const listElement = document.querySelector('#pokemon-list'); // la liste des cartes (<ul>)
const listStatus = document.querySelector('#list-status'); // le message sous la liste
const searchInput = document.querySelector('#search'); // le champ de recherche
const sortButton = document.querySelector('#sort'); // le bouton de tri (# ou A)

/**
 * ★ createCard : la carte d'un Pokémon, prête à être ajoutée à la liste.
 *
 * Reçoit : un Pokémon propre (le format de l'étape 1).
 *   { id: 7, number: "007", name: "Carapuce", image: "https://…/7.png", … }
 * Renvoie : un <li> qui contient sa carte.
 *   <li>
 *     <button type="button" class="card" data-id="7">
 *       <span class="card-number">#007</span>
 *       <img class="card-image" src="https://…/7.png" alt="" width="72" height="72">
 *       <span class="card-name">Carapuce</span>
 *     </button>
 *   </li>
 * Règles :
 *   - elle fabrique l'élément et le renvoie, elle ne l'ajoute pas à la page (c'est le travail de renderList) ;
 *   - les textes se remplissent avec textContent, jamais avec innerHTML ;
 *   - l'image est décorative (le nom est écrit juste en dessous) : son alt reste vide ;
 *   - data-id contient l'identifiant du Pokémon : il dira plus tard sur quelle carte on a cliqué.
 *
 * @param {Pokemon} pokemon
 * @returns {HTMLLIElement}
 */
function createCard(pokemon) {
  // TODO ★ À toi de jouer. Pourquoi, découpage et indices : page de l'étape 2, section « createCard ».
  // On crée les éléments nécessaires pour la carte du Pokémon
  // On crée un élément 'span' pour le numéro du Pokémon
  const number = document.createElement('span');
  // On lui attribue la classe 'card-number'
  number.className = 'card-number';
  // On lui attribue le texte du numéro du Pokémon, précédé d'un '#'
  number.textContent = `#${pokemon.number}`;

  // On crée un élément 'img' pour l'image du Pokémon
  const image = document.createElement('img');
  // On lui attribue la classe 'card-image'
  image.className = 'card-image';
  // On lui attribue la source de l'image du Pokémon
  image.src = pokemon.image;
  // On lui attribue un alt vide
  image.alt = '';
  // On lui attribue une largeur et une hauteur de 72 pixels
  image.width = 72;
  image.height = 72;

  // On crée un élément 'span' pour le nom du Pokémon
  const name = document.createElement('span');
  // On lui attribue la classe 'card-name'
  name.className = 'card-name';
  // On lui attribue le texte du nom du Pokémon
  name.textContent = pokemon.name;

  // On crée un élément 'button' pour la carte du Pokémon
  const button = document.createElement('button');
  // On lui attribue le type 'button'
  button.type = 'button';
  // On lui attribue la classe 'card'
  button.className = 'card';
  // On lui attribue un data-id contenant l'identifiant du Pokémon
  button.dataset.id = pokemon.id;
  // On ajoute les éléments enfants à la carte
  button.append(number, image, name);

  // On crée un élément 'li' pour contenir la carte du Pokémon
  const item = document.createElement('li');

  // On ajoute la carte à l'élément 'li'
  item.append(button);
  // On renvoie l'item contenant la carte du Pokémon
  return item;
}

/**
 * ★ renderList : affiche la liste de Pokémon qu'on lui donne, une carte par Pokémon.
 *
 * Reçoit : une liste de Pokémon propres (les 151, ou le résultat d'une recherche).
 *   [{ id: 1, name: "Bulbizarre", … }, { id: 2, name: "Herbizarre", … }]
 * Fait :
 *   - vide listElement (la liste #pokemon-list), puis y ajoute une carte par Pokémon (createCard) ;
 *   - si la liste reçue est vide, écrit « Aucun Pokémon ne correspond à votre recherche. » dans listStatus ;
 *   - sinon, vide ce message.
 * Règles :
 *   - elle ne sait pas d'où viennent les Pokémon, ni pourquoi la liste a changé : elle affiche ce qu'on lui donne ;
 *   - les anciennes cartes disparaissent : après une recherche, il ne reste que les nouvelles.
 *
 * @param {Pokemon[]} pokemons
 */
function renderList(pokemons) {
  // TODO ★ À toi de jouer. Pourquoi, découpage et indices : page de l'étape 2, section « renderList ».
  // On vide la liste des cartes Pokémon
  listElement.replaceChildren();

  // On parcourt la liste des Pokémon reçue en paramètre
  for (const unPokemon of pokemons) {
    // On crée une carte pour chaque Pokémon et on l'ajoute à la liste
    listElement.append(createCard(unPokemon));
  }

  // On met à jour le message de statut en fonction du nombre de Pokémon affichés (Si la liste est vide, on affiche un message, sinon on vide le message)
  listStatus.textContent = pokemons.length === 0 ? 'Aucun Pokémon ne correspond à votre recherche.' : '';
}

/**
 * Fourni : met un texte en minuscules et sans accents, pour comparer ce que l'utilisateur tape
 * avec nos données. "Évoli", "EVOLI" et "evoli" deviennent tous "evoli".
 * @param {string} text
 * @returns {string}
 */
function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

/**
 * ★★ getVisiblePokemons : les Pokémon à afficher, d'après les critères de l'utilisateur.
 *
 * Reçoit : rien. Elle lit allPokemons et criteria, en haut de ce fichier.
 *   criteria = { query: "evoli", sort: "number" }
 * Renvoie : les Pokémon dont le nom contient criteria.query, triés selon criteria.sort.
 *   [{ id: 133, name: "Évoli", … }]
 * Règles :
 *   - la recherche ignore les majuscules et les accents : "evoli" trouve "Évoli" (normalize est fournie) ;
 *   - une recherche vide garde les 151 Pokémon ;
 *   - criteria.sort vaut "number" (tri par id) ou "name" (tri par nom, à la française) ;
 *   - allPokemons ne doit jamais changer d'ordre : trie une copie ;
 *   - elle ne touche pas au DOM (c'est ce qui la rend facile à tester dans tests.html).
 *
 * @returns {Pokemon[]}
 */
function getVisiblePokemons() {
  // TODO ★★ À toi de jouer. Pourquoi, découpage et indices : page de l'étape 2, section « getVisiblePokemons ».
  // On normalise la requête de recherche en supprimant les espaces du début et de la fin et en la mettant en minuscules
  const query = normalize(criteria.query.trim());

  // On récupère le numéro du Pokémon en supprimant le '#' au début et en ajoutant des zéros devant pour avoir 3 chiffres maximum
  const number = query.replace(/^#/, '').padStart(3, '0');

  // On filtre les Pokémon pour ne garder que ceux dont le nom contient la requête ou dont le numéro contient le numéro recherché
  const visible = allPokemons.filter((pokemon) => normalize(pokemon.name).includes(query) || pokemon.number.includes(number));

  // On trie les Pokémon selon le critère de tri choisi par l'utilisateur (par nom ou par numéro)
  if (criteria.sort === 'name') {
    // On utilise localeCompare pour trier les noms en français
    visible.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  } else {
    // On trie par numéro (id)
    visible.sort((a, b) => a.id - b.id);
  }
  // On renvoie la liste des Pokémon visibles après filtrage et tri
  return visible;
}

/** Fourni : affiche la liste selon les critères actuels. */
function refreshList() {
  renderList(getVisiblePokemons());
}

/**
 * ★★ setupList : branche les événements de la liste. main.js l'appelle une fois, au démarrage.
 *
 * Reçoit : rien.
 * Fait, en trois écouteurs :
 *   1. La recherche : chaque lettre tapée dans searchInput (événement input) met à jour criteria.query,
 *      puis appelle refreshList().
 *   2. Le tri : un clic sur sortButton bascule criteria.sort entre "number" et "name", le texte du bouton
 *      entre "#" et "A", et son aria-label entre "Trier par nom" et "Trier par numéro", puis appelle refreshList().
 *   3. Le clic sur une carte : ouvre sa fiche avec showDetail(id).
 * Règles :
 *   - un seul écouteur de clic pour les 151 cartes, posé sur listElement (délégation d'événements) ;
 *   - un clic entre deux cartes ne fait rien ;
 *   - l'aria-label annonce ce que fera le prochain clic (un lecteur d'écran le lit).
 * ★★★ Les flèches de la fiche (#detail-prev, #detail-next) s'écrivent ici aussi, une fois showDetail écrite :
 *   - elles affichent le Pokémon du numéro précédent ou suivant (le 006 et le 008 depuis le 007),
 *     quel que soit le tri ou la recherche ;
 *   - elles ont besoin de showDetail et de currentPokemon.
 */
function setupList() {
  // TODO ★★ À toi de jouer. Pourquoi, découpage et indices : page de l'étape 2, section « setupList ».
  // À chaque lettre tapée : on garde la recherche, puis on refresh la liste
  searchInput.addEventListener('input', () => {
    criteria.query = searchInput.value;
    refreshList();
  });

  // À chaque clic sur le bouton de tri : on change le critère, le texte et l'aria-label, puis on refresh la liste
  sortButton.addEventListener('click', () => {
    // On bascule le critère de tri entre 'number' et 'name'
    if (criteria.sort === 'number') {
      criteria.sort = 'name';
      sortButton.textContent = 'A';
      sortButton.setAttribute('aria-label', 'Trier par numéro');
    } else {
      criteria.sort = 'number';
      sortButton.textContent = '#';
      sortButton.setAttribute('aria-label', 'Trier par nom');
    }
    refreshList();
  });

  // À chaque clic sur une carte : on ouvre la fiche du Pokémon correspondant
  listElement.addEventListener('click', (event) => {
    // On cherche l'élément le plus proche avec la classe 'card' à partir de l'élément cliqué
    const card = event.target.closest('.card');
    // Si on n'a pas trouvé de carte, on ne fait rien
    if (!card) {
      return;
    }
    // On récupère l'identifiant du Pokémon à partir de l'attribut data-id de la carte et on l'affiche dans la fiche
    showDetail(Number(card.dataset.id));
  });

  // TODO ★★★ Les flèches de la fiche : voir la spécification au-dessus de cette fonction. Indices : page de l'étape 2, section « Les flèches ».
  // On ajoute un écouteur de clic sur le bouton de la flèche précédente
  document.querySelector('#detail-prev').addEventListener('click', () => {
    if (currentPokemon) {
      showDetail(currentPokemon.id - 1);
    }
  });
  // On ajoute un écouteur de clic sur le bouton de la flèche suivante
  document.querySelector('#detail-next').addEventListener('click', () => {
    if (currentPokemon) {
      showDetail(currentPokemon.id + 1);
    }
  });
}

/**
 * Fourni : la pastille d'un type, pour la fiche.
 *   { key: "water", label: "Eau" } donne <li class="type-pill" data-type="water">Eau</li>
 * @param {{key: string, label: string}} type
 * @returns {HTMLLIElement}
 */
function createTypePill(type) {
  const pill = document.createElement('li');
  pill.className = 'type-pill';
  pill.dataset.type = type.key;
  pill.textContent = type.label;
  return pill;
}

/**
 * Fourni : la ligne d'une statistique, pour la fiche. La barre fait value / 255 de la largeur.
 *   { label: "PV", value: 44 } donne
 *   <li class="stat">
 *     <span class="stat-label">PV</span>
 *     <span class="stat-value">044</span>
 *     <span class="stat-bar"><span class="stat-fill" style="width: 17%"></span></span>
 *   </li>
 * @param {{label: string, value: number}} stat
 * @returns {HTMLLIElement}
 */
function createStatRow(stat) {
  const label = document.createElement('span');
  label.className = 'stat-label';
  label.textContent = stat.label;

  const value = document.createElement('span');
  value.className = 'stat-value';
  value.textContent = String(stat.value).padStart(3, '0');

  const fill = document.createElement('span');
  fill.className = 'stat-fill';
  fill.style.width = `${Math.round((stat.value / 255) * 100)}%`;
  const bar = document.createElement('span');
  bar.className = 'stat-bar';
  bar.append(fill);

  const row = document.createElement('li');
  row.className = 'stat';
  row.append(label, value, bar);
  return row;
}

/**
 * ★★★ showDetail : remplit la fiche d'un Pokémon.
 *
 * Reçoit : l'identifiant d'un Pokémon, un nombre.
 *   7
 * Déjà fourni dans la fonction : retrouver le Pokémon, le garder dans currentPokemon, et afficher la fiche.
 * Un clic sur une carte ouvre donc déjà la fiche, avec ses textes d'attente (« À remplir »).
 * Fait (à toi, au milieu de la fonction) : remplace les textes d'attente par les données du Pokémon.
 *   Les id sont déjà dans index.html :
 *   - #detail-name, #detail-number : le nom, et le numéro avec son # ("#007") ;
 *   - #detail-image : l'image, avec le nom du Pokémon en alt ;
 *   - #detail-weight, #detail-height, #detail-description : le poids, la taille et la description ;
 *   - #detail-abilities : les capacités, une par ligne, reliées par "\n" (le CSS respecte les retours à la ligne) ;
 *   - #view-detail : le type principal (types[0].key) dans l'attribut data-type, qui colore la fiche ;
 *   - #detail-types : une pastille par type, fabriquée par createTypePill(type) (fournie) ;
 *   - #detail-stats : une ligne par statistique, fabriquée par createStatRow(stat) (fournie) ;
 *   - #detail-prev, #detail-next : désactivés (disabled) sur le premier et sur le dernier Pokémon.
 * Règles :
 *   - chaque clic remplace le contenu de la fiche : vide les listes des types et des statistiques avant
 *     de les remplir, sinon les pastilles du Pokémon d'avant restent.
 *
 * @param {number} id
 */
function showDetail(id) {
  // Fourni : retrouver le Pokémon cliqué, et le garder pour les flèches.
  const pokemon = allPokemons.find((item) => item.id === id);
  if (!pokemon) {
    return;
  }
  currentPokemon = pokemon;

  // TODO ★★★ À toi de jouer : remplis la fiche avec ce Pokémon (spécification ci-dessus).
  // Pourquoi, découpage et indices : page de l'étape 2, section « showDetail ».

  // La couleur de la fiche vient du type principal
  document.querySelector('#view-detail').dataset.type = pokemon.types[0].key;

  // Les textes : nom, numéro
  document.querySelector('#detail-name').textContent = pokemon.name;
  document.querySelector('#detail-number').textContent = `#${pokemon.number}`;

  // L'image du Pokémon : src et alt
  const image = document.querySelector('#detail-image');
  image.src = pokemon.image;
  image.alt = pokemon.name;

  // Les textes : poids, taille, capacités et description
  document.querySelector('#detail-weight').textContent = pokemon.weight;
  document.querySelector('#detail-height').textContent = pokemon.height;
  document.querySelector('#detail-abilities').textContent = pokemon.abilities.join('\n'); // une par ligne
  document.querySelector('#detail-description').textContent = pokemon.description;

  // La liste des types : on sélectionne l'élément "detail-types"
  const typesList = document.querySelector('#detail-types');

  // On vide la liste des types avant de la remplir avec les types du Pokémon
  typesList.replaceChildren();
  
  // On parcourt les types du Pokémon et on crée une pastille pour chaque type avec createTypePill
  for (const type of pokemon.types) {
    typesList.append(createTypePill(type));
  }

  // La liste des statistiques : on sélectionne l'élément "detail-stats"
  const statsList = document.querySelector('#detail-stats');

  // On vide la liste des statistiques avant de la remplir avec les statistiques du Pokémon
  statsList.replaceChildren();

  // On parcourt les statistiques du Pokémon et on crée une ligne pour chaque statistique avec createStatRow
  for (const stat of pokemon.stats) {
    statsList.append(createStatRow(stat));
  }

  // Les flèches : pas de précédent avant le n° 1, pas de suivant après le dernier.
  document.querySelector('#detail-prev').disabled = pokemon.id === 1;
  document.querySelector('#detail-next').disabled = pokemon.id === allPokemons.length;


  // Fourni : le bouton de l'équipe (étape 3), puis l'affichage de la fiche.
  updateTeamButton(pokemon);
  showView('detail');
}
