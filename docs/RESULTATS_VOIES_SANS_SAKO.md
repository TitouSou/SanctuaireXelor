# Résultats par voie, stuffs sans Sakochère (niveau 199)

Version des stuffs sans la Sakochère (ni Kwaltess, Kougnard, Monture du Vénérable), montures autorisées. Les combos sont ceux des stuffs publiés (fichier RESULTATS_VOIES) : seuls les stuffs, donc les dégâts, changent.

Généré par `node outils/fiche_voies.mjs` à partir de `site/data/voies/*.json` (calcul : `outils/pilote_voies.mjs`). Ne pas modifier à la main.

Tous ces combos sont **simulés** tant que le joueur ne les a pas testés en jeu (Terre-Feu : voir `docs/RESULTATS_REFERENCE.md`, vérifié en jeu).

Règles : jets max, parchemins 100, mode « sans Dolmanax, Vulbis, Dofus des Glaces, Arcaniste » (depuis le 24/11/2026 : Dofus Turquoise autorisé, trophée Arcaniste banni ; depuis le 28/11/2026 : ni Pugiliste, Impétueux, Barbare ni Ciseaux du Destin), Ocre imposé, sans Glas (niveau 200). Depuis le 18/11/2026, chaque stuff a ses combos et son jeu de variantes, et l'arme du stuff peut entrer dans ses combos (coup d'arme, ⚔). Score d'un stuff : moyenne des 4 combos T1 et T2 (le corps à corps n'y compte pas). Équilibre entre éléments : 10 % (bi-éléments), 20 % (multi). Stuffs à 5 PM autorisés depuis le 24/11/2026 (Offensif comme Équilibré, 12 PA obligatoires) quand ils font au moins +5 % sur la moyenne des 4 combos T1 / T2 par rapport au meilleur stuff à 6 PM du même profil. Effet du Dofus Turquoise estimé (+1 % de dommages finaux par critique déjà porté dans le combo, 10 au plus). Équilibré (repères PvM du 16/11/2026) : 12 PA / 6 PM (ou 5 PM, même règle), au moins 3 500 PV (4 500 est un repère), aucune résistance % négative et au moins 20 % de moyenne sur les cinq éléments (Terre, Feu, Eau, Air, Neutre). Dégâts moyens, crits compris, sur un monstre sans résistance.

Notation : X = le Xélor, toujours en (0,0) au départ ; M = le monstre. TF = entités en Téléfrag après le sort.

## Sommaire

Moyenne des 4 combos T1 / T2 de chaque stuff (avec ses propres combos), puis dégâts de chaque combo de l'Offensif (⚔ : avec coup d'arme). Dernière colonne : sorts dont l'effet vient de DofusDB et n'a pas encore été vérifié en jeu.

| Voie | Offensif | Équilibré | T1 13 | T1 12 | T2 22 | T2 23 | Sorts à vérifier en jeu |
|---|---|---|---|---|---|---|---|
| [Terre-Feu](#terre-feu) | 5 411 | 5 069 | 4 489 ⚔ | 3 977 ⚔ | 6 469 ⚔ | 6 707 ⚔ | aucun |

## Terre-Feu

Éléments : Terre, Feu. Calculé le 01/12/2026, statut : **simulé (de nouveaux combos font mieux que ceux vérifiés en jeu, à tester)**.

Recalcul de l'Offensif avec le coup d'arme (19/11/2026) : ancien Offensif 5 280 (Katana de Spiritueur) ; armes essayées : Hache Téroïde, Katana de Spiritueur, Marteau d'Henual, Masse Clochecuivre ; 2 tour(s) stuff ↔ combos ; dernière optimisation : 3 passe(s), 48 essais ; meilleur retrouvé 13 fois au hasard ; convergé ; jeu de combos retenu : tour 1 : Katana de Spiritueur (faisceau 12000).

### Stuff Offensif

| Emplacement | Objet |
|---|---|
| Coiffe | Coiffe de Padgref |
| Amulette | Collier du YeCh'Ti |
| Anneau | Mitaine du YeCh'Ti |
| Anneau | Anneau de Padgref |
| Ceinture | Ceinture Hanium |
| Bottes | Geta de Padgref |
| Cape | Fût d'Aspiratueur |
| Arme | Katana de Spiritueur |
| Bouclier | Bras du YeCh'Ti |
| Familier / montilier | Muldo Doré et Émeraude |
| Dofus | Dofus Ocre |
| Dofus | Furibond majeur |
| Dofus | Dofus Pourpre |
| Dofus | Puissant majeur |
| Dofus | Dofus Turquoise |
| Dofus | Turbulent |

Panoplies : Panoplie de Padgref 3, Panoplie du YeCh'Ti 3, Panoplie des Spiritueurs 2. Points : **305 Force / 223 Intelligence**. 12 PA / 6 PM, **3 025 PV**, PO +0. Résistances % : Terre 21, Feu 15, Eau 8, Air 21, Neutre 7 (moyenne 14,4 %, minimum 7 %).
Stats : Force 825, Intelligence 893, Chance 100, Agilité 610, Puissance 180 ; Do Terre 51, Feu 76, Eau 0, Air 64, Neutre 26 ; 76 % de crit, 117 Do crit, +0 % aux sorts. Équilibre T/F : 10 % d'écart (maximum 10 %).

Coup d'arme (Katana de Spiritueur) : 4 PA, PO 1-1, 1 fois par tour, 20 % de crit (+7 en critique) ; 10 à 16 Terre, 10 à 16 Feu, 10 à 16 Air.

Variantes du stuff Offensif : Astrolabe, Souvenir, Aiguille, Réfraction, Gelure, Sablier de Xélor, Engrenage, Sables du Temps, Rayon Obscur, Horloge, Frappe de Xélor.

#### Offensif · T1 burst à 13 PA (Ocre actif) ⚔ coup d'arme

Départ : X (0,0), M (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (1,0) | 1 échange ; +2 PA | (2,0) | (0,0) | 13→12 | M, X |
| 2 | Sablier de Xélor | M |  | (2,0) | (0,0) | 12→10 | M, X |
| 3 | Réfraction | M |  | (2,0) | (0,0) | 10→8 | X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (2,0) | 8→8 | M, X |
| 5 | Réfraction | M | Sablier explose | (0,0) | (2,0) | 8→6 | X |
| 6 | Sables du Temps | M | 1 échange ; +2 PA | (2,0) | (0,0) | 6→4 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (2,0) | 4→4 | M, X |
| 8 | Marche (1 PM) | (1,0) |  | (1,0) | (2,0) | 4→4 |  |
| 9 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (1,0) | (2,0) | 4→0 | M, X |

Total : **Offensif ≈ 4 489**, 0 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Engrenage, Sables du Temps, Poussière, Sablier de Xélor, Rayon Obscur, Souvenir, Réfraction — Offensif ≈ 4 052 avec ce stuff (départ M (2,0)).

#### Offensif · T1 burst à 12 PA (Ocre inactif) ⚔ coup d'arme

Départ : X (0,0), M (1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (1,0) | (0,0) | 12→12 | M, X |
| 2 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (1,0) | 12→12 | M, X |
| 3 | Sables du Temps | M | 1 échange ; +2 PA | (1,0) | (0,0) | 12→10 | M, X |
| 4 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (1,0) | (0,0) | 10→6 | M, X |
| 5 | Sablier de Xélor | M |  | (1,0) | (0,0) | 6→4 | M, X |
| 6 | Réfraction | M |  | (1,0) | (0,0) | 4→2 | X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (1,0) | 2→2 | M, X |
| 8 | Réfraction | M | Sablier explose | (0,0) | (1,0) | 2→0 | X |

Total : **Offensif ≈ 3 977**, 0 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Sablier de Xélor, Engrenage, Sables du Temps, Poussière, Réfraction, Souvenir, Réfraction — Offensif ≈ 3 672 avec ce stuff (départ M (2,0)).

#### Offensif · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (1,0) | 1 échange ; +2 PA | (2,0) | (0,0) | 22→21 | M, X |
| 2 | Sablier de Xélor | M |  | (2,0) | (0,0) | 21→19 | M, X |
| 3 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (2,0) | (0,0) | 19→17 | M, X |
| 4 | Réfraction | M | Aiguille | (2,0) | (0,0) | 17→15 | X |
| 5 | Sables du Temps | M | 2 échanges ; +2 PA | (2,0) | (0,0) | 15→13 | M, X |
| 6 | Réfraction | M | Sablier explose | (2,0) | (0,0) | 13→11 | X |
| 7 | Marche (1 PM) | (1,0) |  | (1,0) | (0,0) | 11→11 |  |
| 8 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (1,0) | (0,0) | 11→7 | X |
| 9 | Astrolabe | M | 1 échange ; +2 PA | (0,0) | (1,0) | 7→7 | M, X |
| 10 | Souvenir | M | 1 échange ; +2 PA | (1,0) | (0,0) | 7→7 | M, X |
| 11 | Rayon Obscur | M |  | (1,0) | (0,0) | 7→3 | X |
| 12 | Marche (1 PM) | (2,0) |  | (2,0) | (0,0) | 3→3 |  |
| 13 | Gelure | M | 1 échange ; +2 PA | (0,0) | (2,0) | 3→3 | M, X |
| 14 | Frappe de Xélor | M |  | (0,0) | (-2,0) | 3→0 | M, X |

Total : **Offensif ≈ 6 469**, 0 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Poussière, Sablier de Xélor, Rayon Obscur, Sables du Temps, Horloge, Rouage, marche, Engrenage, Souvenir, Réfraction, Frappe de Xélor — Offensif ≈ 5 722 avec ce stuff (départ M (-4,0)).

#### Offensif · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (1,0) | 23→19 | X |
| 2 | Marche (1 PM) | (-1,0) |  | (-1,0) | (1,0) | 19→19 |  |
| 3 | Engrenage | (0,0) | 1 échange ; +2 PA | (1,0) | (-1,0) | 19→18 | M, X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (-1,0) | (1,0) | 18→18 | M, X |
| 5 | Sablier de Xélor | M |  | (-1,0) | (1,0) | 18→16 | M, X |
| 6 | Rayon Obscur | M |  | (-1,0) | (1,0) | 16→12 | X |
| 7 | Sables du Temps | M | 1 échange ; +2 PA | (1,0) | (-1,0) | 12→10 | M, X |
| 8 | Horloge | M | Sablier explose | (1,0) | (-1,0) | 10→6 | X |
| 9 | Gelure | M | 1 échange ; +2 PA | (-1,0) | (1,0) | 6→6 | M, X |
| 10 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-1,0) | (1,0) | 6→4 | M, X |
| 11 | Réfraction | M | Aiguille | (-1,0) | (1,0) | 4→2 | X |
| 12 | Réfraction | M |  | (-1,0) | (1,0) | 2→0 | X |

Total : **Offensif ≈ 6 707**, 0 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Poussière, Sablier de Xélor, Rayon Obscur, Sables du Temps, Horloge, Rouage, marche, Engrenage, Souvenir, Horloge, Réfraction — Offensif ≈ 6 029 avec ce stuff (départ M (-4,0)).

### Stuff Équilibré

| Emplacement | Objet |
|---|---|
| Coiffe | Casque de Missiz Frizz |
| Amulette | Collier Debruk'Sayl |
| Anneau | Anneau Debruk'Sayl |
| Anneau | Alliance de Missiz Frizz |
| Ceinture | Zarbaudrier |
| Bottes | Zarbottes |
| Cape | Cape Debruk'Sayl |
| Arme | Pelle du Professeur Xa |
| Bouclier | Zarbouclier |
| Familier / montilier | Muldo Ambre et Émeraude |
| Dofus | Dofus Ocre |
| Dofus | Savant majeur |
| Dofus | Puissant majeur |
| Dofus | Astucieux majeur |
| Dofus | Dofus Pourpre |
| Dofus | Dofus Turquoise |

Panoplies : Panoplie de Missiz Frizz 2, Panoplie du Shushu Debruk'Sayl 3, Zarbinoplie 3. Points : **210 Force / 315 Intelligence**. 12 PA / 5 PM, **3 845 PV**, PO +1. Résistances % : Terre 21, Feu 24, Eau 23, Air 33, Neutre 4 (moyenne 21 %, minimum 4 %).
Stats : Force 790, Intelligence 1 065, Chance 400, Agilité 410, Puissance 190 ; Do Terre 133, Feu 103, Eau 58, Air 75, Neutre 103 ; 60 % de crit, 40 Do crit, +0 % aux sorts. Équilibre T/F : 10 % d'écart (maximum 10 %).

Coup d'arme (Pelle du Professeur Xa) : 3 PA, PO 1-1, en ligne, 2 fois par tour, 5 % de crit (+3 en critique) ; 15 à 21 Neutre, 5 à 7 vol Neutre.

Variantes du stuff Équilibré : Astrolabe, Rouage, Souvenir, Aiguille, Réfraction, Gelure, Sablier de Xélor, Engrenage, Sables du Temps, Rayon Obscur, Horloge.

#### Équilibré · T1 burst à 13 PA (Ocre actif)

Départ : X (0,0), M (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (1,0) | 1 échange ; +2 PA | (2,0) | (0,0) | 13→12 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (2,0) | (0,0) | 12→10 | M, X |
| 3 | Sables du Temps | M | 2 échanges ; +2 PA | (2,0) | (0,0) | 10→8 | M, X |
| 4 | Sablier de Xélor | M |  | (2,0) | (0,0) | 8→6 | M, X |
| 5 | Rayon Obscur | M | Aiguille | (2,0) | (0,0) | 6→2 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (2,0) | 2→2 | M, X |
| 7 | Astrolabe | X | 1 échange ; +2 PA | (2,0) | (0,0) | 2→2 | M, X |
| 8 | Gelure | M | 1 échange ; +2 PA | (0,0) | (2,0) | 2→2 | M, X |
| 9 | Réfraction | M | Sablier explose | (0,0) | (2,0) | 2→0 | X |

Total : **Équilibré ≈ 4 193**, 0 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Engrenage, Sables du Temps, Poussière, Sablier de Xélor, Rayon Obscur, Souvenir, Réfraction — Équilibré ≈ 3 938 avec ce stuff (départ M (2,0)).

#### Équilibré · T1 burst à 12 PA (Ocre inactif)

Départ : X (0,0), M (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (1,0) | 1 échange ; +2 PA | (2,0) | (0,0) | 12→11 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (2,0) | (0,0) | 11→9 | M, X |
| 3 | Sablier de Xélor | M |  | (2,0) | (0,0) | 9→7 | M, X |
| 4 | Réfraction | M | Aiguille | (2,0) | (0,0) | 7→5 | X |
| 5 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (2,0) | 5→5 | M, X |
| 6 | Sables du Temps | M | 1 échange ; +2 PA | (2,0) | (0,0) | 5→3 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (2,0) | 3→3 | M, X |
| 8 | Réfraction | M | Sablier explose | (0,0) | (2,0) | 3→1 | X |

Total : **Équilibré ≈ 3 778**, 1 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Sablier de Xélor, Engrenage, Sables du Temps, Poussière, Réfraction, Souvenir, Réfraction — Équilibré ≈ 3 517 avec ce stuff (départ M (2,0)).

#### Équilibré · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (4,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Rouage | (2,0) | 1 échange ; +2 PA | (4,0) | (0,0) | 22→20 | M, X |
| 2 | Sablier de Xélor | M |  | (4,0) | (0,0) | 20→18 | M, X |
| 3 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (4,0) | (0,0) | 18→16 | M, X |
| 4 | Rayon Obscur | M | Aiguille | (4,0) | (0,0) | 16→12 | X |
| 5 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (4,0) | 12→12 | M, X |
| 6 | Horloge | M | Sablier explose | (0,0) | (4,0) | 12→8 | X |
| 7 | Marche (2 PM) | (2,0) |  | (2,0) | (4,0) | 8→8 |  |
| 8 | Engrenage | (3,0) | 1 échange ; +2 PA | (4,0) | (2,0) | 8→7 | M, X |
| 9 | Sables du Temps | M | 2 échanges ; +2 PA | (4,0) | (2,0) | 7→5 | M, X |
| 10 | Gelure | M | 1 échange ; +2 PA | (2,0) | (4,0) | 5→5 | M, X |
| 11 | Marche (1 PM) | (3,0) |  | (3,0) | (4,0) | 5→5 |  |
| 12 | Coup d'arme (Pelle du Professeur Xa) | M | mêlée, cible à 1 case(s) (PO 1-1) | (3,0) | (4,0) | 5→2 | M, X |
| 13 | Réfraction | M |  | (3,0) | (4,0) | 2→0 | X |

Total : **Équilibré ≈ 6 023**, 0 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Poussière, Sablier de Xélor, Rayon Obscur, Sables du Temps, Horloge, Rouage, marche, Engrenage, Souvenir, Réfraction, Frappe de Xélor — Équilibré ≈ 5 556 avec ce stuff (départ M (-4,0)).

#### Équilibré · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (4,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Rouage | (2,0) | 1 échange ; +2 PA | (4,0) | (0,0) | 23→21 | M, X |
| 2 | Sablier de Xélor | M |  | (4,0) | (0,0) | 21→19 | M, X |
| 3 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (4,0) | (0,0) | 19→17 | M, X |
| 4 | Rayon Obscur | M | Aiguille | (4,0) | (0,0) | 17→13 | X |
| 5 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (4,0) | 13→13 | M, X |
| 6 | Réfraction | M | Sablier explose | (0,0) | (4,0) | 13→11 | X |
| 7 | Marche (2 PM) | (2,0) |  | (2,0) | (4,0) | 11→11 |  |
| 8 | Engrenage | (3,0) | 1 échange ; +2 PA | (4,0) | (2,0) | 11→10 | M, X |
| 9 | Sables du Temps | M | 2 échanges ; +2 PA | (4,0) | (2,0) | 10→8 | M, X |
| 10 | Gelure | M | 1 échange ; +2 PA | (2,0) | (4,0) | 8→8 | M, X |
| 11 | Marche (1 PM) | (3,0) |  | (3,0) | (4,0) | 8→8 |  |
| 12 | Coup d'arme (Pelle du Professeur Xa) | M | mêlée, cible à 1 case(s) (PO 1-1) | (3,0) | (4,0) | 8→5 | M, X |
| 13 | Coup d'arme (Pelle du Professeur Xa) | M | mêlée, cible à 1 case(s) (PO 1-1) | (3,0) | (4,0) | 5→2 | M, X |
| 14 | Réfraction | M |  | (3,0) | (4,0) | 2→0 | X |

Total : **Équilibré ≈ 6 281**, 0 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Poussière, Sablier de Xélor, Rayon Obscur, Sables du Temps, Horloge, Rouage, marche, Engrenage, Souvenir, Horloge, Réfraction — Équilibré ≈ 5 846 avec ce stuff (départ M (-4,0)).

