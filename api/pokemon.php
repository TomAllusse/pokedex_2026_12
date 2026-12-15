<?php
// Étape 5 ★★★ (bonus) : GET api/pokemon.php?id=25 donne un seul Pokémon propre, en JSON.
//   Réponses : 400 si l'id manque ou n'est pas un nombre entier, 404 si aucun Pokémon n'a cet id.

require __DIR__ . '/../src/db.php';
require __DIR__ . '/../src/json.php';
require __DIR__ . '/../src/pokemon.php';

// TODO 5 ★★★ À toi de jouer. Pourquoi, découpage et indices : page de l'étape 5, section « TODO 5 ».

$id = $_GET['id'] ?? null;
if(!filter_var($id, FILTER_VALIDATE_INT)) {
    sendJson(['error' => 'ID invalide.'], 400);
}

$pokemon = findPokemon(getDb(), (int) $id);
if($pokemon === null) {
    sendJson(['error' => 'Pokémon introuvable.'], 404);
}else {
    sendJson($pokemon);
}