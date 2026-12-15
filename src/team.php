<?php
// Étape 6 : les règles de l'équipe, vérifiées par le serveur. Ce sont les règles de lundi, en PHP.
// Niveaux : ★ facile, ★★ moyen. Fais les TODO dans l'ordre de leurs numéros (les TODO 1 et 2 sont dans api/team.php).

const TEAM_MAX = 6;

/**
 * Fourni : l'équipe rangée dans la session, les id dans l'ordre où ils ont été ajoutés.
 * Une session vide donne une équipe vide.
 *   [7, 25, 133]
 *
 * @return int[]
 */
function getTeam(): array
{
    return $_SESSION['team'] ?? [];
}

/**
 * ★ findPokemonName : le nom français d'un Pokémon, ou null si cet id n'existe pas.
 *
 * Reçoit : la connexion PDO et l'id d'un Pokémon.
 *   25
 * Renvoie : son nom, ou null.
 *   findPokemonName($db, 25) renvoie "Pikachu", findPokemonName($db, 999) renvoie null.
 * Règles :
 *   - l'id vient de l'utilisateur : une requête préparée, l'id ne va jamais dans le texte du SQL.
 */
function findPokemonName(PDO $db, int $id): ?string
{
    // TODO 3 ★ À toi de jouer. Pourquoi, découpage et indices : page de l'étape 6, section « TODO 3 ».
    $sql = 'SELECT name FROM pokemon WHERE id = :id';
    $statement = $db->prepare($sql);
    $statement->execute(['id' => $id]);
    $result = $statement->fetch(PDO::FETCH_ASSOC);
    if ($result) {
        return $result['name'];
    }
    return null;
}

/**
 * ★ et ★★ addToTeam : ajoute un Pokémon à l'équipe de la session, si les règles le permettent.
 *
 * Reçoit : la connexion PDO et l'id d'un Pokémon.
 *   7
 * Renvoie : un résultat ['ok' => …, 'message' => …], avec les messages de lundi.
 *   ★  id inconnu : ['ok' => false, 'message' => "Ce Pokémon n'existe pas."] ;
 *   ★★ déjà dans l'équipe : ['ok' => false, 'message' => "Carapuce est déjà dans votre équipe."] ;
 *   ★★ équipe pleine (TEAM_MAX) : ['ok' => false, 'message' => "Équipe complète (6/6) : retirez un Pokémon depuis Mon équipe."] ;
 *   ★  sinon : ajoute l'id à la fin de l'équipe, dans $_SESSION['team'], et renvoie
 *      ['ok' => true, 'message' => "Carapuce rejoint votre équipe !"].
 * Règles :
 *   - l'équipe de la session ne change que si l'ajout réussit.
 *
 * @return array{ok: bool, message: string}
 */
function addToTeam(PDO $db, int $id): array
{
    // TODO 4 ★ À toi de jouer. Pourquoi, découpage et indices : page de l'étape 6, section « TODO 4 ».
    $pokemonName = findPokemonName($db, $id);
    if ($pokemonName === null) {
        return ['ok' => false, 'message' => "Ce Pokémon n'existe pas."];
    }

    $team = getTeam();
    // TODO 6 ★★ À toi de jouer (après le TODO 5) : les deux règles de lundi. Pourquoi, découpage et indices : page de l'étape 6, section « TODO 6 ».

    if(array_filter($team, fn (int $teamId) => $teamId === $id)){
        return ['ok' => false, 'message' => "$pokemonName est déjà dans votre équipe."];
    }else if(count($team) >= TEAM_MAX){
        return ['ok' => false, 'message' => "Équipe complète (6/6) : retirez un Pokémon depuis Mon équipe."];
    }else {
        $team[] = $id;
        $_SESSION['team'] = $team;
        return ['ok' => true, 'message' => "$pokemonName rejoint votre équipe !"];
    }
    
    // return ['ok' => false, 'message' => "Étape 6 : l'ajout est à écrire dans src/team.php (fonction addToTeam)."];
}

/**
 * ★ removeFromTeam : retire un Pokémon de l'équipe de la session.
 *
 * Reçoit : l'id d'un Pokémon.
 *   25
 * Fait : retire cet id de $_SESSION['team'], sans changer l'ordre des autres.
 *   [7, 25, 133] devient [7, 133].
 * Règles :
 *   - un Pokémon absent de l'équipe ne change rien ;
 *   - le tableau rangé dans la session reste une vraie liste (0, 1, 2…), sans trou dans les index.
 */
function removeFromTeam(int $id): void
{
    // TODO 5 ★ À toi de jouer. Pourquoi, découpage et indices : page de l'étape 6, section « TODO 5 ».
    $_SESSION['team'] = array_values(array_filter(getTeam(), fn (int $teamId) => $teamId !== $id));
}
