# Résultats par voie (niveau 199)

Généré par `node outils/fiche_voies.mjs` à partir de `site/data/voies/*.json` (calcul : `outils/pilote_voies.mjs`). Ne pas modifier à la main.

Tous ces combos sont **simulés** tant que le joueur ne les a pas testés en jeu (Terre-Feu : voir `docs/RESULTATS_REFERENCE.md`, vérifié en jeu).

Règles : jets max, parchemins 100, mode « sans Dolmanax, Vulbis, Dofus des Glaces, Arcaniste » (depuis le 24/11/2026 : Dofus Turquoise autorisé, trophée Arcaniste banni ; depuis le 28/11/2026 : ni Pugiliste, Impétueux, Barbare ni Ciseaux du Destin), Ocre imposé, sans Glas (niveau 200). Depuis le 18/11/2026, chaque stuff a ses combos et son jeu de variantes, et l'arme du stuff peut entrer dans ses combos (coup d'arme, ⚔). Score d'un stuff : moyenne des 4 combos T1 et T2 (le corps à corps n'y compte pas). Équilibre entre éléments : 10 % (bi-éléments), 20 % (multi). Stuffs à 5 PM autorisés depuis le 24/11/2026 (Offensif comme Équilibré, 12 PA obligatoires) quand ils font au moins +5 % sur la moyenne des 4 combos T1 / T2 par rapport au meilleur stuff à 6 PM du même profil. Effet du Dofus Turquoise estimé (+1 % de dommages finaux par critique déjà porté dans le combo, 10 au plus). Équilibré (repères PvM du 16/11/2026) : 12 PA / 6 PM (ou 5 PM, même règle), au moins 3 500 PV (4 500 est un repère), aucune résistance % négative et au moins 20 % de moyenne sur les cinq éléments (Terre, Feu, Eau, Air, Neutre). Dégâts moyens, crits compris, sur un monstre sans résistance.

Notation : X = le Xélor, toujours en (0,0) au départ ; M = le monstre. TF = entités en Téléfrag après le sort.

## Sommaire

Moyenne des 4 combos T1 / T2 de chaque stuff (avec ses propres combos), puis dégâts de chaque combo de l'Offensif (⚔ : avec coup d'arme). Dernière colonne : sorts dont l'effet vient de DofusDB et n'a pas encore été vérifié en jeu.

| Voie | Offensif | Équilibré | T1 13 | T1 12 | T2 22 | T2 23 | CàC T1 | CàC T2 | Sorts à vérifier en jeu |
|---|---|---|---|---|---|---|---|---|---|
| [Terre-Feu](#terre-feu) | 5 568 | 4 927 | 4 532 ⚔ | 3 902 | 6 742 ⚔ | 7 095 ⚔ | 4 030 ⚔ | 6 762 ⚔ | aucun |
| [Terre-Eau](#terre-eau) | 5 300 | 5 231 | 4 274 | 3 979 | 6 360 ⚔ | 6 585 ⚔ | 3 980 | 6 335 ⚔ | aucun |
| [Terre-Air](#terre-air) | 5 670 | 5 218 | 4 649 ⚔ | 4 338 ⚔ | 6 728 ⚔ | 6 966 ⚔ | 4 411 ⚔ | 6 731 ⚔ | aucun |
| [Feu-Eau](#feu-eau) | 5 554 | 4 979 | 4 689 ⚔ | 4 232 ⚔ | 6 574 ⚔ | 6 719 ⚔ | 4 224 ⚔ | 6 577 ⚔ | aucun |
| [Feu-Air](#feu-air) | 5 878 | 5 370 | 4 901 ⚔ | 4 547 ⚔ | 6 957 ⚔ | 7 106 ⚔ | 4 547 ⚔ | 6 971 ⚔ | aucun |
| [Eau-Air](#eau-air) | 5 309 | 5 104 | 4 418 ⚔ | 4 161 ⚔ | 6 212 ⚔ | 6 445 ⚔ | 4 166 ⚔ | 6 216 ⚔ | aucun |
| [Terre](#terre) | 5 384 | 5 384 | 4 348 | 3 991 | 6 529 ⚔ | 6 669 ⚔ | 3 978 | 6 365 ⚔ | aucun |
| [Feu](#feu) | 5 926 | 5 406 | 4 754 | 4 416 | 7 191 ⚔ | 7 344 ⚔ | 4 422 | 7 192 ⚔ | aucun |
| [Eau](#eau) | 5 599 | 5 346 | 4 707 ⚔ | 4 269 ⚔ | 6 635 ⚔ | 6 785 ⚔ | 4 269 ⚔ | 6 611 ⚔ | aucun |
| [Air](#air) | 5 208 | 4 753 | 4 203 | 3 903 | 6 399 ⚔ | 6 328 | 4 199 ⚔ | 6 417 ⚔ | aucun |
| [Multi (4 éléments)](#multi-4-éléments) | 5 488 | 4 951 | 4 603 ⚔ | 4 131 ⚔ | 6 500 ⚔ | 6 716 ⚔ | 4 118 ⚔ | 6 464 ⚔ | aucun |

## Terre-Feu

Éléments : Terre, Feu. Calculé le 29/11/2026, statut : **simulé (de nouveaux combos font mieux que ceux vérifiés en jeu, à tester)**.

Recalcul de l'Offensif avec le coup d'arme (19/11/2026) : ancien Offensif 5 280 (Katana de Spiritueur) ; armes essayées : Hache Téroïde, Katana de Spiritueur, Marteau d'Henual, Masse Clochecuivre ; 2 tour(s) stuff ↔ combos ; dernière optimisation : 3 passe(s), 48 essais ; meilleur retrouvé 13 fois au hasard ; convergé ; jeu de combos retenu : tour 1 : Katana de Spiritueur (faisceau 12000).

### Stuff Offensif

| Emplacement | Objet |
|---|---|
| Coiffe | Coiffe de Padgref |
| Amulette | Collier du YeCh'Ti |
| Anneau | Anneau de Padgref |
| Anneau | Mitaine du YeCh'Ti |
| Ceinture | Ceinture Hanium |
| Bottes | Geta de Padgref |
| Cape | Fût d'Aspiratueur |
| Arme | Katana de Spiritueur |
| Bouclier | Bras du YeCh'Ti |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Dofus Turquoise |
| Dofus | Puissant majeur |
| Dofus | Furibond majeur |
| Dofus | Savant majeur |
| Dofus | Dofus Pourpre |

Panoplies : Panoplie de Padgref 3, Panoplie du YeCh'Ti 3, Panoplie des Spiritueurs 2. Points : **325 Force / 195 Intelligence**. 12 PA / 6 PM, **3 025 PV**, PO +0. Résistances % : Terre 21, Feu 15, Eau 8, Air 21, Neutre 7 (moyenne 14,4 %, minimum 7 %).
Stats : Force 845, Intelligence 925, Chance 100, Agilité 610, Puissance 120 ; Do Terre 51, Feu 76, Eau 0, Air 64, Neutre 26 ; 82 % de crit, 137 Do crit, +0 % aux sorts. Équilibre T/F : 10 % d'écart (maximum 10 %).

Coup d'arme (Katana de Spiritueur) : 4 PA, PO 1-1, 1 fois par tour, 20 % de crit (+7 en critique) ; 10 à 16 Terre, 10 à 16 Feu, 10 à 16 Air.

Variantes du stuff Offensif : Astrolabe, Souvenir, Aiguille, Réfraction, Poussière, Sablier de Xélor, Engrenage, Sables du Temps, Rayon Obscur, Horloge, Frappe de Xélor, Espace-temps.

#### Offensif · T1 burst à 13 PA (Ocre actif) ⚔ coup d'arme

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 13→12 | M, X |
| 2 | Sablier de Xélor | M |  | (-2,0) | (0,0) | 12→10 | M, X |
| 3 | Réfraction | M |  | (-2,0) | (0,0) | 10→8 | X |
| 4 | Sables du Temps | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 8→6 | M, X |
| 5 | Réfraction | M | Sablier explose | (-2,0) | (0,0) | 6→4 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 4→4 | M, X |
| 7 | Marche (1 PM) | (-1,0) |  | (-1,0) | (-2,0) | 4→4 |  |
| 8 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 4→0 | M, X |

Total : **Offensif ≈ 4 532**, 0 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Engrenage, Sables du Temps, Poussière, Sablier de Xélor, Rayon Obscur, Souvenir, Réfraction — Offensif ≈ 4 283 avec ce stuff (départ M (2,0)).

#### Offensif · T1 burst à 12 PA (Ocre inactif)

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 12→11 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 11→9 | M, X |
| 3 | Poussière | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 9→7 | M, X |
| 4 | Sablier de Xélor | M |  | (0,0) | (-2,0) | 7→5 | M, X |
| 5 | Réfraction | M |  | (0,0) | (-2,0) | 5→3 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 3→3 | M, X |
| 7 | Réfraction | M | Sablier explose | (-2,0) | (0,0) | 3→1 | X |

Total : **Offensif ≈ 3 902**, 1 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Sablier de Xélor, Engrenage, Sables du Temps, Poussière, Réfraction, Souvenir, Réfraction — Offensif ≈ 3 907 avec ce stuff (départ M (2,0)).

#### Offensif · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Poussière | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 22→20 | M, X |
| 2 | Sablier de Xélor | M |  | (-2,0) | (0,0) | 20→18 | M, X |
| 3 | Rayon Obscur | M |  | (-2,0) | (0,0) | 18→14 | X |
| 4 | Engrenage | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 14→13 | M, X |
| 5 | Réfraction | M | Sablier explose | (0,0) | (-2,0) | 13→11 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 11→11 | M, X |
| 7 | Sables du Temps | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 11→9 | M, X |
| 8 | Marche (1 PM) | (-1,0) |  | (-1,0) | (0,0) | 9→9 |  |
| 9 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 9→5 | M, X |
| 10 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-1,0) | (0,0) | 5→3 | M, X |
| 11 | Réfraction | M | Aiguille | (-1,0) | (0,0) | 3→1 | X |

Total : **Offensif ≈ 6 742**, 1 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Poussière, Sablier de Xélor, Rayon Obscur, Sables du Temps, Horloge, Rouage, marche, Engrenage, Souvenir, Réfraction, Frappe de Xélor — Offensif ≈ 6 069 avec ce stuff (départ M (-4,0)).

#### Offensif · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Poussière | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 23→21 | M, X |
| 2 | Sablier de Xélor | M |  | (-2,0) | (0,0) | 21→19 | M, X |
| 3 | Rayon Obscur | M |  | (-2,0) | (0,0) | 19→15 | X |
| 4 | Engrenage | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 15→14 | M, X |
| 5 | Horloge | M | Sablier explose | (0,0) | (-2,0) | 14→10 | X |
| 6 | Sables du Temps | M | 2 échanges ; +2 PA | (0,0) | (-2,0) | 10→8 | M, X |
| 7 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (-2,0) | 8→6 | M, X |
| 8 | Réfraction | M | Aiguille | (0,0) | (-2,0) | 6→4 | X |
| 9 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 4→4 | M, X |
| 10 | Marche (1 PM) | (-1,0) |  | (-1,0) | (0,0) | 4→4 |  |
| 11 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 4→0 | M, X |

Total : **Offensif ≈ 7 095**, 0 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Poussière, Sablier de Xélor, Rayon Obscur, Sables du Temps, Horloge, Rouage, marche, Engrenage, Souvenir, Horloge, Réfraction — Offensif ≈ 6 368 avec ce stuff (départ M (-4,0)).

#### Offensif · Corps à corps, T1 à 12 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Sablier de Xélor | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Astrolabe | M | 1 échange ; +2 PA | (1,0) | (0,0) | 10→10 | M, X |
| 3 | Réfraction | M |  | (1,0) | (0,0) | 10→8 | X |
| 4 | Sables du Temps | M | 2 échanges ; +2 PA | (1,0) | (0,0) | 8→6 | M, X |
| 5 | Réfraction | M | Sablier explose | (1,0) | (0,0) | 6→4 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (1,0) | 4→4 | M, X |
| 7 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (1,0) | 4→0 | M, X |

Total : **Offensif ≈ 4 030**, 0 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Espace-temps, Sablier de Xélor, Engrenage, Sables du Temps, Poussière, Souvenir, Réfraction, Réfraction — Offensif ≈ 3 908 avec ce stuff (départ M (1,0)).

#### Offensif · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (1,0) | 22→18 | X |
| 2 | Espace-temps | M |  | (0,0) | (1,0) | 18→16 | X |
| 3 | Sablier de Xélor | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 16→14 | X |
| 4 | Poussière | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 14→14 | M, X |
| 5 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 14→12 | M, X |
| 6 | Rayon Obscur | M | Aiguille ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 12→8 | M, X |
| 7 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +2 PA | (0,0) | (2,0) | 8→7 | M, X |
| 8 | Réfraction | M | Sablier explose ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 7→5 | M, X |
| 9 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +2 PA | (0,0) | (2,0) | 5→3 | M, X |
| 10 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 3→3 | M, X |
| 11 | Frappe de Xélor | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 3→0 | M, X |

Total : **Offensif ≈ 6 762**, 0 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Espace-temps, Sablier de Xélor, Engrenage, Rayon Obscur, Horloge, Sables du Temps, Frappe de Xélor, Réfraction, Souvenir, Poussière, Réfraction — Offensif ≈ 6 053 avec ce stuff (départ M (1,0)).

### Stuff Équilibré

| Emplacement | Objet |
|---|---|
| Coiffe | Coiffe de Padgref |
| Amulette | Collier Debruk'Sayl |
| Anneau | Anneau Debruk'Sayl |
| Anneau | Bague Gloursonne |
| Ceinture | Zarbaudrier |
| Bottes | Zarbottes |
| Cape | Cape Debruk'Sayl |
| Arme | Katana de Spiritueur |
| Bouclier | Zarbouclier |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Voyageur |
| Dofus | Dofus Turquoise |
| Dofus | Savant majeur |
| Dofus | Puissant majeur |
| Dofus | Dofus Pourpre |

Panoplies : Panoplie du Shushu Debruk'Sayl 3, Zarbinoplie 3. Points : **265 Force / 265 Intelligence**. 12 PA / 6 PM, **3 545 PV**, PO +0. Résistances % : Terre 22, Feu 17, Eau 23, Air 36, Neutre 4 (moyenne 20,4 %, minimum 4 %).
Stats : Force 795, Intelligence 915, Chance 240, Agilité 530, Puissance 150 ; Do Terre 92, Feu 102, Eau 30, Air 90, Neutre 92 ; 61 % de crit, 80 Do crit, +0 % aux sorts. Équilibre T/F : 10 % d'écart (maximum 10 %).

Coup d'arme (Katana de Spiritueur) : 4 PA, PO 1-1, 1 fois par tour, 20 % de crit (+7 en critique) ; 10 à 16 Terre, 10 à 16 Feu, 10 à 16 Air.

Variantes du stuff Équilibré : Astrolabe, Souvenir, Aiguille, Réfraction, Poussière, Sablier de Xélor, Engrenage, Sables du Temps, Rayon Obscur, Horloge, Frappe de Xélor, Espace-temps.

#### Équilibré · T1 burst à 13 PA (Ocre actif) ⚔ coup d'arme

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 13→12 | M, X |
| 2 | Sablier de Xélor | M |  | (-2,0) | (0,0) | 12→10 | M, X |
| 3 | Réfraction | M |  | (-2,0) | (0,0) | 10→8 | X |
| 4 | Sables du Temps | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 8→6 | M, X |
| 5 | Réfraction | M | Sablier explose | (-2,0) | (0,0) | 6→4 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 4→4 | M, X |
| 7 | Marche (1 PM) | (-1,0) |  | (-1,0) | (-2,0) | 4→4 |  |
| 8 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 4→0 | M, X |

Total : **Équilibré ≈ 3 974**, 0 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Engrenage, Sables du Temps, Poussière, Sablier de Xélor, Rayon Obscur, Souvenir, Réfraction — Équilibré ≈ 3 851 avec ce stuff (départ M (2,0)).

#### Équilibré · T1 burst à 12 PA (Ocre inactif)

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 12→11 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 11→9 | M, X |
| 3 | Poussière | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 9→7 | M, X |
| 4 | Sablier de Xélor | M |  | (0,0) | (-2,0) | 7→5 | M, X |
| 5 | Réfraction | M |  | (0,0) | (-2,0) | 5→3 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 3→3 | M, X |
| 7 | Réfraction | M | Sablier explose | (-2,0) | (0,0) | 3→1 | X |

Total : **Équilibré ≈ 3 481**, 1 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Sablier de Xélor, Engrenage, Sables du Temps, Poussière, Réfraction, Souvenir, Réfraction — Équilibré ≈ 3 485 avec ce stuff (départ M (2,0)).

#### Équilibré · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Poussière | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 22→20 | M, X |
| 2 | Sablier de Xélor | M |  | (-2,0) | (0,0) | 20→18 | M, X |
| 3 | Rayon Obscur | M |  | (-2,0) | (0,0) | 18→14 | X |
| 4 | Engrenage | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 14→13 | M, X |
| 5 | Réfraction | M | Sablier explose | (0,0) | (-2,0) | 13→11 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 11→11 | M, X |
| 7 | Sables du Temps | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 11→9 | M, X |
| 8 | Marche (1 PM) | (-1,0) |  | (-1,0) | (0,0) | 9→9 |  |
| 9 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 9→5 | M, X |
| 10 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-1,0) | (0,0) | 5→3 | M, X |
| 11 | Réfraction | M | Aiguille | (-1,0) | (0,0) | 3→1 | X |

Total : **Équilibré ≈ 5 958**, 1 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Poussière, Sablier de Xélor, Rayon Obscur, Sables du Temps, Horloge, Rouage, marche, Engrenage, Souvenir, Réfraction, Frappe de Xélor — Équilibré ≈ 5 461 avec ce stuff (départ M (-4,0)).

#### Équilibré · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Poussière | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 23→21 | M, X |
| 2 | Sablier de Xélor | M |  | (-2,0) | (0,0) | 21→19 | M, X |
| 3 | Rayon Obscur | M |  | (-2,0) | (0,0) | 19→15 | X |
| 4 | Engrenage | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 15→14 | M, X |
| 5 | Horloge | M | Sablier explose | (0,0) | (-2,0) | 14→10 | X |
| 6 | Sables du Temps | M | 2 échanges ; +2 PA | (0,0) | (-2,0) | 10→8 | M, X |
| 7 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (-2,0) | 8→6 | M, X |
| 8 | Réfraction | M | Aiguille | (0,0) | (-2,0) | 6→4 | X |
| 9 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 4→4 | M, X |
| 10 | Marche (1 PM) | (-1,0) |  | (-1,0) | (0,0) | 4→4 |  |
| 11 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 4→0 | M, X |

Total : **Équilibré ≈ 6 295**, 0 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Poussière, Sablier de Xélor, Rayon Obscur, Sables du Temps, Horloge, Rouage, marche, Engrenage, Souvenir, Horloge, Réfraction — Équilibré ≈ 5 745 avec ce stuff (départ M (-4,0)).

#### Équilibré · Corps à corps, T1 à 12 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Sablier de Xélor | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Astrolabe | M | 1 échange ; +2 PA | (1,0) | (0,0) | 10→10 | M, X |
| 3 | Réfraction | M |  | (1,0) | (0,0) | 10→8 | X |
| 4 | Sables du Temps | M | 2 échanges ; +2 PA | (1,0) | (0,0) | 8→6 | M, X |
| 5 | Réfraction | M | Sablier explose | (1,0) | (0,0) | 6→4 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (1,0) | 4→4 | M, X |
| 7 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (1,0) | 4→0 | M, X |

Total : **Équilibré ≈ 3 527**, 0 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Espace-temps, Sablier de Xélor, Engrenage, Sables du Temps, Poussière, Souvenir, Réfraction, Réfraction — Équilibré ≈ 3 485 avec ce stuff (départ M (1,0)).

#### Équilibré · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (1,0) | 22→18 | X |
| 2 | Espace-temps | M |  | (0,0) | (1,0) | 18→16 | X |
| 3 | Sablier de Xélor | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 16→14 | X |
| 4 | Poussière | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 14→14 | M, X |
| 5 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 14→12 | M, X |
| 6 | Rayon Obscur | M | Aiguille ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 12→8 | M, X |
| 7 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +2 PA | (0,0) | (2,0) | 8→7 | M, X |
| 8 | Réfraction | M | Sablier explose ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 7→5 | M, X |
| 9 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +2 PA | (0,0) | (2,0) | 5→3 | M, X |
| 10 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 3→3 | M, X |
| 11 | Frappe de Xélor | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 3→0 | M, X |

Total : **Équilibré ≈ 5 993**, 0 PA restants. Statut : **simulé**.

✅ Pour comparer, le combo **vérifié en jeu** : Espace-temps, Sablier de Xélor, Engrenage, Rayon Obscur, Horloge, Sables du Temps, Frappe de Xélor, Réfraction, Souvenir, Poussière, Réfraction — Équilibré ≈ 5 442 avec ce stuff (départ M (1,0)).

## Terre-Eau

Éléments : Terre, Eau. Calculé le 29/11/2026, statut : **simulé**.

Recalcul de l'Offensif avec le coup d'arme (20/11/2026) : ancien Offensif 5 026 (Serpe Aigrie) ; armes essayées : Bâton Champmanique, Az'tech, Pelle Fik, Grésilosceptre, Serpe Aigrie ; 2 tour(s) stuff ↔ combos ; dernière optimisation : 12 passe(s), 192 essais ; meilleur retrouvé 3 fois au hasard ; convergé ; jeu de combos retenu : tour 1 : Serpe Aigrie (faisceau 12000).

### Stuff Offensif

| Emplacement | Objet |
|---|---|
| Coiffe | Le Kim |
| Amulette | Collier Gris |
| Anneau | Anneau de Guten Tak |
| Anneau | Anneau des Matougarous |
| Ceinture | Ceinture des Matougarous |
| Bottes | Sandales Circulaires du Kimbo |
| Cape | Cape des Matougarous |
| Arme | Serpe Aigrie |
| Bouclier | Bouclier Gris |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Voyageur |
| Dofus | Dofus Turquoise |
| Dofus | Furibond majeur |
| Dofus | Dofus Pourpre |
| Dofus | Puissant majeur |

Panoplies : Panoplie du Kimbo 2, Panoplie des Marteaux-Aigris 3, Panoplie des Matougarous 3. Points : **290 Force / 240 Chance**. 12 PA / 6 PM, **3 295 PV**, PO +0. Résistances % : Terre 15, Feu 17, Eau 22, Air 20, Neutre 27 (moyenne 20,2 %, minimum 15 %).
Stats : Force 1 050, Intelligence 100, Chance 880, Agilité 100, Puissance 190 ; Do Terre 107, Feu 30, Eau 107, Air 30, Neutre 75 ; 64 % de crit, 84 Do crit, +0 % aux sorts. Équilibre T/E : 9 % d'écart (maximum 10 %).

Coup d'arme (Serpe Aigrie) : 6 PA, PO 1-2, en ligne, 1 fois par tour, 10 % de crit (+5 en critique) ; 28 à 32 Neutre, 18 à 22 Terre, 6 à 10 vol Eau.

Variantes du stuff Offensif : Astrolabe, Rouage, Souvenir, Aiguille, Régulateur, Gelure, Ralentissement, Engrenage, Horloge, Espace-temps.

#### Offensif · T1 burst à 13 PA (Ocre actif)

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 13→12 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-2,0) | (0,0) | 12→10 | M, X |
| 3 | Horloge | M | Aiguille | (-2,0) | (0,0) | 10→6 | X |
| 4 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 6→6 | M, X |
| 5 | Ralentissement | M | +1 PA | (0,0) | (-2,0) | 6→5 | M, X |
| 6 | Ralentissement | M | +1 PA | (0,0) | (-2,0) | 5→4 | M, X |
| 7 | Astrolabe | X | 1 échange ; +2 PA | (-2,0) | (0,0) | 4→4 | M, X |
| 8 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 4→4 | M, X |
| 9 | Horloge | M |  | (0,0) | (-2,0) | 4→0 | X |

Total : **Offensif ≈ 4 274**, 0 PA restants. Statut : **simulé**.

#### Offensif · T1 burst à 12 PA (Ocre inactif)

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 12→11 | M, X |
| 2 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 11→11 | M, X |
| 3 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (-2,0) | 11→9 | M, X |
| 4 | Régulateur | M | Aiguille | (0,0) | (-2,0) | 9→6 | X |
| 5 | Astrolabe | X | 1 échange ; +2 PA | (-2,0) | (0,0) | 6→6 | M, X |
| 6 | Ralentissement | M | +1 PA | (-2,0) | (0,0) | 6→5 | M, X |
| 7 | Ralentissement | M | +1 PA | (-2,0) | (0,0) | 5→4 | M, X |
| 8 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 4→4 | M, X |
| 9 | Horloge | M |  | (0,0) | (-2,0) | 4→0 | X |

Total : **Offensif ≈ 3 979**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 22→21 | M, X |
| 2 | Ralentissement | M | +1 PA | (-2,0) | (0,0) | 21→20 | M, X |
| 3 | Ralentissement | M | +1 PA | (-2,0) | (0,0) | 20→19 | M, X |
| 4 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-2,0) | (0,0) | 19→17 | M, X |
| 5 | Horloge | M | Aiguille | (-2,0) | (0,0) | 17→13 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 13→13 | M, X |
| 7 | Horloge | M |  | (0,0) | (-2,0) | 13→9 | X |
| 8 | Coup d'arme (Serpe Aigrie) | M | distance, cible à 2 case(s) (PO 1-2) | (0,0) | (-2,0) | 9→3 | X |
| 9 | Astrolabe | X | 1 échange ; +2 PA | (-2,0) | (0,0) | 3→3 | M, X |
| 10 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 3→3 | M, X |
| 11 | Régulateur | M |  | (0,0) | (-2,0) | 3→0 | X |

Total : **Offensif ≈ 6 360**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-4,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Rouage | (-2,0) | 1 échange ; +2 PA | (-4,0) | (0,0) | 23→21 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-4,0) | (0,0) | 21→19 | M, X |
| 3 | Horloge | M | Aiguille | (-4,0) | (0,0) | 19→15 | X |
| 4 | Marche (2 PM) | (-2,0) |  | (-2,0) | (0,0) | 15→15 |  |
| 5 | Engrenage | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 15→14 | M, X |
| 6 | Horloge | M |  | (0,0) | (-2,0) | 14→10 | X |
| 7 | Coup d'arme (Serpe Aigrie) | M | distance, cible à 2 case(s) (PO 1-2) | (0,0) | (-2,0) | 10→4 | X |
| 8 | Gelure | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 4→4 | M, X |
| 9 | Ralentissement | M | +1 PA | (-2,0) | (0,0) | 4→3 | M, X |
| 10 | Ralentissement | M | +1 PA | (-2,0) | (0,0) | 3→2 | M, X |
| 11 | Astrolabe | X | 1 échange ; +2 PA | (0,0) | (-2,0) | 2→2 | M, X |
| 12 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 2→2 | M, X |
| 13 | Gelure | M |  | (-2,0) | (-4,0) | 2→0 | M, X |

Total : **Offensif ≈ 6 585**, 0 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T1 à 12 PA

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 10→8 | — |
| 3 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 8→9 | M, X |
| 4 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 9→9 | M, X |
| 5 | Régulateur | M | Aiguille ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 9→6 | M, X |
| 6 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 6→5 | M, X |
| 7 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 5→4 | M, X |
| 8 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 4→4 | M, X |
| 9 | Horloge | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 4→0 | M, X |

Total : **Offensif ≈ 3 980**, 0 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 22→20 | X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 20→18 | X |
| 3 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 18→19 | M, X |
| 4 | Horloge | M | Aiguille ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 19→15 | M, X |
| 5 | Horloge | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 15→11 | M, X |
| 6 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 11→10 | M, X |
| 7 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 10→9 | M, X |
| 8 | Coup d'arme (Serpe Aigrie) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 2,0, M 0,0 ; distance, cible à 2 case(s) (PO 1-2) | (2,0) | (0,0) | 9→3 | M, X |
| 9 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 3→3 | M, X |
| 10 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 3→3 | M, X |
| 11 | Régulateur | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 3→0 | M, X |

Total : **Offensif ≈ 6 335**, 0 PA restants. Statut : **simulé**.

### Stuff Équilibré

| Emplacement | Objet |
|---|---|
| Coiffe | Le Kim |
| Amulette | Collier Gris |
| Anneau | Pikano |
| Anneau | Anneau des Matougarous |
| Ceinture | Ceinture des Matougarous |
| Bottes | Sandales Circulaires du Kimbo |
| Cape | Cape des Matougarous |
| Arme | Serpe Aigrie |
| Bouclier | Bouclier Gris |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Voyageur |
| Dofus | Dofus Turquoise |
| Dofus | Furibond majeur |
| Dofus | Dofus Pourpre |
| Dofus | Puissant majeur |

Panoplies : Panoplie du Kimbo 2, Panoplie des Marteaux-Aigris 3, Panoplie des Matougarous 3. Points : **290 Force / 240 Chance**. 12 PA / 6 PM, **3 545 PV**, PO +0. Résistances % : Terre 15, Feu 24, Eau 22, Air 27, Neutre 27 (moyenne 23 %, minimum 15 %).
Stats : Force 1 020, Intelligence 100, Chance 850, Agilité 100, Puissance 205 ; Do Terre 104, Feu 30, Eau 104, Air 30, Neutre 72 ; 64 % de crit, 84 Do crit, +0 % aux sorts. Équilibre T/E : 10 % d'écart (maximum 10 %).

Coup d'arme (Serpe Aigrie) : 6 PA, PO 1-2, en ligne, 1 fois par tour, 10 % de crit (+5 en critique) ; 28 à 32 Neutre, 18 à 22 Terre, 6 à 10 vol Eau.

Variantes du stuff Équilibré : Astrolabe, Rouage, Souvenir, Aiguille, Régulateur, Gelure, Ralentissement, Engrenage, Horloge, Espace-temps.

#### Équilibré · T1 burst à 13 PA (Ocre actif)

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 13→12 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-2,0) | (0,0) | 12→10 | M, X |
| 3 | Horloge | M | Aiguille | (-2,0) | (0,0) | 10→6 | X |
| 4 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 6→6 | M, X |
| 5 | Ralentissement | M | +1 PA | (0,0) | (-2,0) | 6→5 | M, X |
| 6 | Ralentissement | M | +1 PA | (0,0) | (-2,0) | 5→4 | M, X |
| 7 | Astrolabe | X | 1 échange ; +2 PA | (-2,0) | (0,0) | 4→4 | M, X |
| 8 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 4→4 | M, X |
| 9 | Horloge | M |  | (0,0) | (-2,0) | 4→0 | X |

Total : **Équilibré ≈ 4 219**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T1 burst à 12 PA (Ocre inactif)

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 12→11 | M, X |
| 2 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 11→11 | M, X |
| 3 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (-2,0) | 11→9 | M, X |
| 4 | Régulateur | M | Aiguille | (0,0) | (-2,0) | 9→6 | X |
| 5 | Astrolabe | X | 1 échange ; +2 PA | (-2,0) | (0,0) | 6→6 | M, X |
| 6 | Ralentissement | M | +1 PA | (-2,0) | (0,0) | 6→5 | M, X |
| 7 | Ralentissement | M | +1 PA | (-2,0) | (0,0) | 5→4 | M, X |
| 8 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 4→4 | M, X |
| 9 | Horloge | M |  | (0,0) | (-2,0) | 4→0 | X |

Total : **Équilibré ≈ 3 928**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 22→21 | M, X |
| 2 | Ralentissement | M | +1 PA | (-2,0) | (0,0) | 21→20 | M, X |
| 3 | Ralentissement | M | +1 PA | (-2,0) | (0,0) | 20→19 | M, X |
| 4 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-2,0) | (0,0) | 19→17 | M, X |
| 5 | Horloge | M | Aiguille | (-2,0) | (0,0) | 17→13 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 13→13 | M, X |
| 7 | Horloge | M |  | (0,0) | (-2,0) | 13→9 | X |
| 8 | Coup d'arme (Serpe Aigrie) | M | distance, cible à 2 case(s) (PO 1-2) | (0,0) | (-2,0) | 9→3 | X |
| 9 | Astrolabe | X | 1 échange ; +2 PA | (-2,0) | (0,0) | 3→3 | M, X |
| 10 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 3→3 | M, X |
| 11 | Régulateur | M |  | (0,0) | (-2,0) | 3→0 | X |

Total : **Équilibré ≈ 6 277**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-4,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Rouage | (-2,0) | 1 échange ; +2 PA | (-4,0) | (0,0) | 23→21 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-4,0) | (0,0) | 21→19 | M, X |
| 3 | Horloge | M | Aiguille | (-4,0) | (0,0) | 19→15 | X |
| 4 | Marche (2 PM) | (-2,0) |  | (-2,0) | (0,0) | 15→15 |  |
| 5 | Engrenage | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 15→14 | M, X |
| 6 | Horloge | M |  | (0,0) | (-2,0) | 14→10 | X |
| 7 | Coup d'arme (Serpe Aigrie) | M | distance, cible à 2 case(s) (PO 1-2) | (0,0) | (-2,0) | 10→4 | X |
| 8 | Gelure | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 4→4 | M, X |
| 9 | Ralentissement | M | +1 PA | (-2,0) | (0,0) | 4→3 | M, X |
| 10 | Ralentissement | M | +1 PA | (-2,0) | (0,0) | 3→2 | M, X |
| 11 | Astrolabe | X | 1 échange ; +2 PA | (0,0) | (-2,0) | 2→2 | M, X |
| 12 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 2→2 | M, X |
| 13 | Gelure | M |  | (-2,0) | (-4,0) | 2→0 | M, X |

Total : **Équilibré ≈ 6 498**, 0 PA restants. Statut : **simulé**.

#### Équilibré · Corps à corps, T1 à 12 PA

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 10→8 | — |
| 3 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 8→9 | M, X |
| 4 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 9→9 | M, X |
| 5 | Régulateur | M | Aiguille ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 9→6 | M, X |
| 6 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 6→5 | M, X |
| 7 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 5→4 | M, X |
| 8 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 4→4 | M, X |
| 9 | Horloge | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 4→0 | M, X |

Total : **Équilibré ≈ 3 929**, 0 PA restants. Statut : **simulé**.

#### Équilibré · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 22→20 | X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 20→18 | X |
| 3 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 18→19 | M, X |
| 4 | Horloge | M | Aiguille ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 19→15 | M, X |
| 5 | Horloge | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 15→11 | M, X |
| 6 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 11→10 | M, X |
| 7 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 10→9 | M, X |
| 8 | Coup d'arme (Serpe Aigrie) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 2,0, M 0,0 ; distance, cible à 2 case(s) (PO 1-2) | (2,0) | (0,0) | 9→3 | M, X |
| 9 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 3→3 | M, X |
| 10 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 3→3 | M, X |
| 11 | Régulateur | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 3→0 | M, X |

Total : **Équilibré ≈ 6 252**, 0 PA restants. Statut : **simulé**.

## Terre-Air

Éléments : Terre, Air. Calculé le 29/11/2026, statut : **simulé**.

Recalcul de l'Offensif avec le coup d'arme (20/11/2026) : ancien Offensif 4 963 (Katana de Spiritueur) ; armes essayées : Az'tech, Kukri Kura, Bâton Champmanique, Masse Ossiale, Katana de Spiritueur ; 1 tour(s) stuff ↔ combos ; dernière optimisation : 11 passe(s), 176 essais ; meilleur retrouvé 3 fois au hasard ; convergé ; jeu de combos retenu : Katana de Spiritueur (faisceau 4000).

### Stuff Offensif

| Emplacement | Objet |
|---|---|
| Coiffe | Bandeau de Spiritueur |
| Amulette | Kralamansion |
| Anneau | Anneau de Padgref |
| Anneau | Anneau Aimgéroks |
| Ceinture | Zarbaudrier |
| Bottes | Geta de Padgref |
| Cape | Cape Reski |
| Arme | Katana de Spiritueur |
| Bouclier | Zarbouclier |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Dofus Turquoise |
| Dofus | Dofus Pourpre |
| Dofus | Puissant majeur |
| Dofus | Furibond majeur |
| Dofus | Ravageur Terre majeur |

Panoplies : Panoplie des Spiritueurs 2, Panoplie de Padgref 2, Zarbinoplie 2. Points : **370 Force / 105 Agilité**. 12 PA / 5 PM, **2 894 PV**, PO +0. Résistances % : Terre 4, Feu 16, Eau 12, Air 9, Neutre 11 (moyenne 10,4 %, minimum 4 %).
Stats : Force 760, Intelligence 480, Chance 190, Agilité 585, Puissance 320 ; Do Terre 86, Feu 89, Eau 62, Air 89, Neutre 74 ; 80 % de crit, 127 Do crit, +0 % aux sorts. Équilibre T/A : 9 % d'écart (maximum 10 %).

Coup d'arme (Katana de Spiritueur) : 4 PA, PO 1-1, 1 fois par tour, 20 % de crit (+7 en critique) ; 10 à 16 Terre, 10 à 16 Feu, 10 à 16 Air.

Variantes du stuff Offensif : Astrolabe, Rouage, Souvenir, Aiguille, Régulateur, Gelure, Ralentissement, Engrenage, Distorsion, Gousset, Horloge, Espace-temps.

#### Offensif · T1 burst à 13 PA (Ocre actif) ⚔ coup d'arme

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 13→12 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-2,0) | (0,0) | 12→10 | M, X |
| 3 | Horloge | M | Aiguille | (-2,0) | (0,0) | 10→6 | X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 6→6 | M, X |
| 5 | Astrolabe | X | 1 échange ; +2 PA | (-2,0) | (0,0) | 6→6 | M, X |
| 6 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 6→6 | M, X |
| 7 | Ralentissement | M | +1 PA | (0,0) | (-2,0) | 6→5 | M, X |
| 8 | Ralentissement | M | +1 PA | (0,0) | (-2,0) | 5→4 | M, X |
| 9 | Marche (1 PM) | (-1,0) |  | (-1,0) | (-2,0) | 4→4 |  |
| 10 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 4→0 | M, X |

Total : **Offensif ≈ 4 649**, 0 PA restants. Statut : **simulé**.

#### Offensif · T1 burst à 12 PA (Ocre inactif) ⚔ coup d'arme

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 12→11 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-2,0) | (0,0) | 11→9 | M, X |
| 3 | Horloge | M | Aiguille | (-2,0) | (0,0) | 9→5 | X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 5→5 | M, X |
| 5 | Astrolabe | X | 1 échange ; +2 PA | (-2,0) | (0,0) | 5→5 | M, X |
| 6 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 5→5 | M, X |
| 7 | Ralentissement | M | +1 PA | (0,0) | (-2,0) | 5→4 | M, X |
| 8 | Marche (1 PM) | (-1,0) |  | (-1,0) | (-2,0) | 4→4 |  |
| 9 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 4→0 | M, X |

Total : **Offensif ≈ 4 338**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 22→21 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-2,0) | (0,0) | 21→19 | M, X |
| 3 | Distorsion | (-1,-1) | 1 échange ; +2 PA | (0,0) | (-2,0) | 19→17 | M, X |
| 4 | Horloge | M | Aiguille | (0,0) | (-2,0) | 17→13 | X |
| 5 | Engrenage | (-1,0) | 1 échange | (-2,0) | (0,0) | 13→10 | M, X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 10→10 | M, X |
| 7 | Horloge | M |  | (0,0) | (-2,0) | 10→6 | X |
| 8 | Astrolabe | X | 1 échange ; +2 PA | (-2,0) | (0,0) | 6→6 | M, X |
| 9 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 6→6 | M, X |
| 10 | Ralentissement | M | +1 PA | (0,0) | (-2,0) | 6→5 | M, X |
| 11 | Ralentissement | M | +1 PA | (0,0) | (-2,0) | 5→4 | M, X |
| 12 | Marche (1 PM) | (-1,0) |  | (-1,0) | (-2,0) | 4→4 |  |
| 13 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 4→0 | M, X |

Total : **Offensif ≈ 6 728**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 23→22 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-2,0) | (0,0) | 22→20 | M, X |
| 3 | Horloge | M | Aiguille | (-2,0) | (0,0) | 20→16 | X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 16→16 | M, X |
| 5 | Horloge | M |  | (0,0) | (-2,0) | 16→12 | X |
| 6 | Astrolabe | X | 1 échange ; +2 PA | (-2,0) | (0,0) | 12→12 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 12→12 | M, X |
| 8 | Engrenage | (-2,1) |  | (0,0) | (-2,2) | 12→9 | M, X |
| 9 | Rouage | (-1,1) | 1 échange ; +2 PA | (-2,2) | (0,0) | 9→7 | M, X |
| 10 | Distorsion | (-1,1) | 1 échange ; +2 PA | (0,0) | (-2,2) | 7→5 | M, X |
| 11 | Ralentissement | M | +1 PA | (0,0) | (-2,2) | 5→4 | M, X |
| 12 | Marche (3 PM) | (-2,1) |  | (-2,1) | (-2,2) | 4→4 |  |
| 13 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-2,1) | (-2,2) | 4→0 | M, X |

Total : **Offensif ≈ 6 966**, 0 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T1 à 12 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Coup d'arme (Katana de Spiritueur) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 2,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (2,0) | 10→6 | — |
| 3 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 6→7 | M, X |
| 4 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 7→7 | M, X |
| 5 | Distorsion | (1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 7→5 | M, X |
| 6 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 5→4 | M, X |
| 7 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 4→4 | M, X |
| 8 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 4→2 | M, X |
| 9 | Gousset | M | Aiguille ; Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (0,0) ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 2→0 | M, X |

Total : **Offensif ≈ 4 411**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 560 dégâts Air (Offensif) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

#### Offensif · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (1,0) | 22→20 | X |
| 2 | Espace-temps | M |  | (0,0) | (1,0) | 20→18 | X |
| 3 | Coup d'arme (Katana de Spiritueur) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 2,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (2,0) | 18→14 | X |
| 4 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 14→15 | M, X |
| 5 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 15→15 | M, X |
| 6 | Horloge | M | Aiguille ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 15→11 | M, X |
| 7 | Horloge | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 11→7 | M, X |
| 8 | Distorsion | (1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 7→5 | M, X |
| 9 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 5→5 | M, X |
| 10 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 5→4 | M, X |
| 11 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 4→3 | M, X |
| 12 | Régulateur | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 3→0 | M, X |

Total : **Offensif ≈ 6 731**, 0 PA restants. Statut : **simulé**.

### Stuff Équilibré

| Emplacement | Objet |
|---|---|
| Coiffe | Bandeau de Spiritueur |
| Amulette | Kralamansion |
| Anneau | Kralano |
| Anneau | Annolamour |
| Ceinture | Ceinture d'Ogivol |
| Bottes | Zarbottes |
| Cape | Cape d'Ogivol |
| Arme | Katana de Spiritueur |
| Bouclier | Zarbouclier |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Puissant majeur |
| Dofus | Dofus Pourpre |
| Dofus | Furibond majeur |
| Dofus | Dofus Turquoise |
| Dofus | Dofus Ivoire |

Panoplies : Panoplie des Spiritueurs 2, Panoplie Ventouse 3, Panoplie d'Ogivol 2, Zarbinoplie 2. Points : **315 Force / 210 Agilité**. 12 PA / 5 PM, **3 795 PV**, PO +1. Résistances % : Terre 16, Feu 21, Eau 17, Air 29, Neutre 18 (moyenne 20,2 %, minimum 16 %).
Stats : Force 895, Intelligence 380, Chance 380, Agilité 730, Puissance 240 ; Do Terre 91, Feu 63, Eau 79, Air 91, Neutre 91 ; 72 % de crit, 85 Do crit, +0 % aux sorts. Équilibre T/A : 10 % d'écart (maximum 10 %).

Coup d'arme (Katana de Spiritueur) : 4 PA, PO 1-1, 1 fois par tour, 20 % de crit (+7 en critique) ; 10 à 16 Terre, 10 à 16 Feu, 10 à 16 Air.

Variantes du stuff Équilibré : Astrolabe, Rouage, Souvenir, Aiguille, Régulateur, Gelure, Ralentissement, Engrenage, Distorsion, Gousset, Horloge, Espace-temps.

#### Équilibré · T1 burst à 13 PA (Ocre actif) ⚔ coup d'arme

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 13→12 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-2,0) | (0,0) | 12→10 | M, X |
| 3 | Horloge | M | Aiguille | (-2,0) | (0,0) | 10→6 | X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 6→6 | M, X |
| 5 | Astrolabe | X | 1 échange ; +2 PA | (-2,0) | (0,0) | 6→6 | M, X |
| 6 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 6→6 | M, X |
| 7 | Ralentissement | M | +1 PA | (0,0) | (-2,0) | 6→5 | M, X |
| 8 | Ralentissement | M | +1 PA | (0,0) | (-2,0) | 5→4 | M, X |
| 9 | Marche (1 PM) | (-1,0) |  | (-1,0) | (-2,0) | 4→4 |  |
| 10 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 4→0 | M, X |

Total : **Équilibré ≈ 4 248**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T1 burst à 12 PA (Ocre inactif) ⚔ coup d'arme

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 12→11 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-2,0) | (0,0) | 11→9 | M, X |
| 3 | Horloge | M | Aiguille | (-2,0) | (0,0) | 9→5 | X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 5→5 | M, X |
| 5 | Astrolabe | X | 1 échange ; +2 PA | (-2,0) | (0,0) | 5→5 | M, X |
| 6 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 5→5 | M, X |
| 7 | Ralentissement | M | +1 PA | (0,0) | (-2,0) | 5→4 | M, X |
| 8 | Marche (1 PM) | (-1,0) |  | (-1,0) | (-2,0) | 4→4 |  |
| 9 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 4→0 | M, X |

Total : **Équilibré ≈ 3 948**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 22→21 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-2,0) | (0,0) | 21→19 | M, X |
| 3 | Distorsion | (-1,-1) | 1 échange ; +2 PA | (0,0) | (-2,0) | 19→17 | M, X |
| 4 | Horloge | M | Aiguille | (0,0) | (-2,0) | 17→13 | X |
| 5 | Engrenage | (-1,0) | 1 échange | (-2,0) | (0,0) | 13→10 | M, X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 10→10 | M, X |
| 7 | Horloge | M |  | (0,0) | (-2,0) | 10→6 | X |
| 8 | Astrolabe | X | 1 échange ; +2 PA | (-2,0) | (0,0) | 6→6 | M, X |
| 9 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 6→6 | M, X |
| 10 | Ralentissement | M | +1 PA | (0,0) | (-2,0) | 6→5 | M, X |
| 11 | Ralentissement | M | +1 PA | (0,0) | (-2,0) | 5→4 | M, X |
| 12 | Marche (1 PM) | (-1,0) |  | (-1,0) | (-2,0) | 4→4 |  |
| 13 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 4→0 | M, X |

Total : **Équilibré ≈ 6 234**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 23→22 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-2,0) | (0,0) | 22→20 | M, X |
| 3 | Horloge | M | Aiguille | (-2,0) | (0,0) | 20→16 | X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 16→16 | M, X |
| 5 | Horloge | M |  | (0,0) | (-2,0) | 16→12 | X |
| 6 | Astrolabe | X | 1 échange ; +2 PA | (-2,0) | (0,0) | 12→12 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 12→12 | M, X |
| 8 | Engrenage | (-2,1) |  | (0,0) | (-2,2) | 12→9 | M, X |
| 9 | Rouage | (-1,1) | 1 échange ; +2 PA | (-2,2) | (0,0) | 9→7 | M, X |
| 10 | Distorsion | (-1,1) | 1 échange ; +2 PA | (0,0) | (-2,2) | 7→5 | M, X |
| 11 | Ralentissement | M | +1 PA | (0,0) | (-2,2) | 5→4 | M, X |
| 12 | Marche (3 PM) | (-2,1) |  | (-2,1) | (-2,2) | 4→4 |  |
| 13 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-2,1) | (-2,2) | 4→0 | M, X |

Total : **Équilibré ≈ 6 442**, 0 PA restants. Statut : **simulé**.

#### Équilibré · Corps à corps, T1 à 12 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Coup d'arme (Katana de Spiritueur) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 2,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (2,0) | 10→6 | — |
| 3 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 6→7 | M, X |
| 4 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 7→7 | M, X |
| 5 | Distorsion | (1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 7→5 | M, X |
| 6 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 5→4 | M, X |
| 7 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 4→4 | M, X |
| 8 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 4→2 | M, X |
| 9 | Gousset | M | Aiguille ; Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (0,0) ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 2→0 | M, X |

Total : **Équilibré ≈ 3 988**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 538 dégâts Air (Équilibré) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

#### Équilibré · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (1,0) | 22→20 | X |
| 2 | Espace-temps | M |  | (0,0) | (1,0) | 20→18 | X |
| 3 | Coup d'arme (Katana de Spiritueur) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 2,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (2,0) | 18→14 | X |
| 4 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 14→15 | M, X |
| 5 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 15→15 | M, X |
| 6 | Horloge | M | Aiguille ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 15→11 | M, X |
| 7 | Horloge | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 11→7 | M, X |
| 8 | Distorsion | (1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 7→5 | M, X |
| 9 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 5→5 | M, X |
| 10 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 5→4 | M, X |
| 11 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 4→3 | M, X |
| 12 | Régulateur | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 3→0 | M, X |

Total : **Équilibré ≈ 6 255**, 0 PA restants. Statut : **simulé**.

## Feu-Eau

Éléments : Feu, Eau. Calculé le 29/11/2026, statut : **simulé**.

Recalcul de l'Offensif avec le coup d'arme (19/11/2026) : ancien Offensif 5 061 (Katana de Spiritueur) ; armes essayées : Marteau du Glouragan, Marteau des Anciens Steamers, Canne Harr, Dard du Supervizœuf, Katana de Spiritueur ; 2 tour(s) stuff ↔ combos ; dernière optimisation : 3 passe(s), 48 essais ; meilleur retrouvé 11 fois au hasard ; convergé ; jeu de combos retenu : tour 1 : Katana de Spiritueur (faisceau 12000).

### Stuff Offensif

| Emplacement | Objet |
|---|---|
| Coiffe | Coiffe de Padgref |
| Amulette | Amulette Rangleur |
| Anneau | Anneau de Padgref |
| Anneau | Bague Nostik |
| Ceinture | Ceinture Bine |
| Bottes | Geta de Padgref |
| Cape | Cape Peupret |
| Arme | Katana de Spiritueur |
| Bouclier | Sept ans de malheur |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Dofus Turquoise |
| Dofus | Dofus Pourpre |
| Dofus | Joueur majeur |
| Dofus | Ravageur Eau majeur |
| Dofus | Puissant majeur |

Panoplies : Panoplie de Padgref 3, Panoplie Superstitieuse 3, Panoplie du frigostien approximatif 2. Points : **205 Intelligence / 318 Chance**. 12 PA / 6 PM, **2 945 PV**, PO +2. Résistances % : Terre 22, Feu 7, Eau 15, Air 13, Neutre 19 (moyenne 15,2 %, minimum 7 %).
Stats : Force 210, Intelligence 725, Chance 628, Agilité 520, Puissance 290 ; Do Terre 27, Feu 86, Eau 68, Air 86, Neutre 27 ; 86 % de crit, 122 Do crit, +0 % aux sorts. Équilibre F/E : 10 % d'écart (maximum 10 %).

Coup d'arme (Katana de Spiritueur) : 4 PA, PO 1-1, 1 fois par tour, 20 % de crit (+7 en critique) ; 10 à 16 Terre, 10 à 16 Feu, 10 à 16 Air.

Variantes du stuff Offensif : Astrolabe, Perturbation, Souvenir, Aiguille, Réfraction, Gelure, Sablier de Xélor, Compte-goutte, Sables du Temps, Rayon Obscur, Gousset, Espace-temps.

#### Offensif · T1 burst à 13 PA (Ocre actif) ⚔ coup d'arme

Départ : X (0,0), M (-1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 13→13 | M, X |
| 2 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 13→13 | M, X |
| 3 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 13→9 | M, X |
| 4 | Sables du Temps | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 9→7 | M, X |
| 5 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 7→7 | M, X |
| 6 | Sablier de Xélor | M |  | (0,0) | (-1,0) | 7→5 | M, X |
| 7 | Réfraction | M |  | (0,0) | (-1,0) | 5→3 | X |
| 8 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 3→2 | M, X |
| 9 | Réfraction | M | Sablier explose | (-1,0) | (0,0) | 2→0 | X |

Total : **Offensif ≈ 4 689**, 0 PA restants. Statut : **simulé**.

#### Offensif · T1 burst à 12 PA (Ocre inactif) ⚔ coup d'arme

Départ : X (0,0), M (-1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 12→12 | M, X |
| 2 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 12→12 | M, X |
| 3 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 12→8 | M, X |
| 4 | Sables du Temps | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 8→6 | M, X |
| 5 | Sablier de Xélor | M |  | (-1,0) | (0,0) | 6→4 | M, X |
| 6 | Réfraction | M |  | (-1,0) | (0,0) | 4→2 | X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 2→2 | M, X |
| 8 | Réfraction | M | Sablier explose | (0,0) | (-1,0) | 2→0 | X |

Total : **Offensif ≈ 4 232**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-1,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 22→18 | X |
| 2 | Sablier de Xélor | M |  | (0,0) | (-1,0) | 18→16 | X |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 16→16 | M, X |
| 4 | Rayon Obscur | M |  | (-1,0) | (0,0) | 16→12 | X |
| 5 | Sables du Temps | M | 2 échanges ; +2 PA | (-1,0) | (0,0) | 12→10 | M, X |
| 6 | Réfraction | M | Sablier explose | (-1,0) | (0,0) | 10→8 | X |
| 7 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 8→8 | M, X |
| 8 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (-1,0) | 8→6 | M, X |
| 9 | Réfraction | M | Aiguille | (0,0) | (-1,0) | 6→4 | X |
| 10 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 4→3 | M, X |
| 11 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 3→3 | M, X |
| 12 | Perturbation | M |  | (0,0) | (1,0) | 3→0 | M, X |

Total : **Offensif ≈ 6 574**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-1,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 23→19 | X |
| 2 | Sablier de Xélor | M |  | (0,0) | (-1,0) | 19→17 | X |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 17→17 | M, X |
| 4 | Rayon Obscur | M |  | (-1,0) | (0,0) | 17→13 | X |
| 5 | Sables du Temps | M | 2 échanges ; +2 PA | (-1,0) | (0,0) | 13→11 | M, X |
| 6 | Réfraction | M | Sablier explose | (-1,0) | (0,0) | 11→9 | X |
| 7 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 9→9 | M, X |
| 8 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (-1,0) | 9→7 | M, X |
| 9 | Réfraction | M | Aiguille | (0,0) | (-1,0) | 7→5 | X |
| 10 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 5→4 | M, X |
| 11 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 4→4 | M, X |
| 12 | Gousset | M | Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (-1,0) | (0,0) | (-1,0) | 4→2 | X |
| 13 | Souvenir | M |  | (0,0) | (-1,0) | 2→0 | X |

Total : **Offensif ≈ 6 719**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 529 dégâts Air (Offensif) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

#### Offensif · Corps à corps, T1 à 12 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Coup d'arme (Katana de Spiritueur) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 2,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (2,0) | 10→6 | — |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 4 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 6→6 | M, X |
| 5 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 6 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 7 | Sablier de Xélor | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 6→4 | M, X |
| 8 | Réfraction | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 4→2 | M, X |
| 9 | Réfraction | M | Sablier explose ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 2→0 | M, X |

Total : **Offensif ≈ 4 224**, 0 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (1,0) | (0,0) | 22→22 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (1,0) | (0,0) | 22→20 | M, X |
| 3 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (1,0) | (0,0) | 20→16 | M, X |
| 4 | Sablier de Xélor | M |  | (1,0) | (0,0) | 16→14 | M, X |
| 5 | Réfraction | M |  | (1,0) | (0,0) | 14→12 | X |
| 6 | Gelure | M | 1 échange ; +2 PA | (0,0) | (1,0) | 12→12 | M, X |
| 7 | Perturbation | M |  | (0,0) | (-1,0) | 12→9 | M, X |
| 8 | Rayon Obscur | M | Sablier explose | (0,0) | (-1,0) | 9→5 | X |
| 9 | Compte-goutte | M | 1 échange ; +2 PA | (1,0) | (0,0) | 5→4 | M, X |
| 10 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (1,0) | 4→4 | M, X |
| 11 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (1,0) | 4→2 | M, X |
| 12 | Réfraction | M | Aiguille | (0,0) | (1,0) | 2→0 | X |

Total : **Offensif ≈ 6 577**, 0 PA restants. Statut : **simulé**.

### Stuff Équilibré

| Emplacement | Objet |
|---|---|
| Coiffe | Coiffe de Padgref |
| Amulette | Amulette Rangleur |
| Anneau | Anneau de Padgref |
| Anneau | Bague Nostik |
| Ceinture | Slip Iholo |
| Bottes | Geta de Padgref |
| Cape | Pèlerine d'Augilol |
| Arme | Marteau des Anciens Steamers |
| Bouclier | Sept ans de malheur |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Dofus Argenté Scintillant |
| Dofus | Dofus Turquoise |
| Dofus | Dofus Pourpre |
| Dofus | Joueur majeur |
| Dofus | Puissant majeur |

Panoplies : Panoplie de Padgref 3, Panoplie Superstitieuse 3. Points : **265 Intelligence / 265 Chance**. 12 PA / 6 PM, **3 545 PV**, PO +1. Résistances % : Terre 34, Feu 19, Eau 25, Air 8, Neutre 24 (moyenne 22 %, minimum 8 %).
Stats : Force 100, Intelligence 675, Chance 585, Agilité 470, Puissance 300 ; Do Terre 0, Feu 59, Eau 44, Air 69, Neutre 0 ; 78 % de crit, 117 Do crit, +0 % aux sorts. Équilibre F/E : 10 % d'écart (maximum 10 %).

Coup d'arme (Marteau des Anciens Steamers) : 4 PA, PO 1-1, 1 fois par tour, 15 % de crit (+3 en critique) ; 27 à 32 Eau, 14 à 17 Air, 6 à 8 vol Air.

Variantes du stuff Équilibré : Astrolabe, Perturbation, Souvenir, Aiguille, Réfraction, Gelure, Sablier de Xélor, Compte-goutte, Sables du Temps, Rayon Obscur, Gousset, Espace-temps.

#### Équilibré · T1 burst à 13 PA (Ocre actif) ⚔ coup d'arme

Départ : X (0,0), M (-1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 13→13 | M, X |
| 2 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 13→13 | M, X |
| 3 | Coup d'arme (Marteau des Anciens Steamers) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 13→9 | M, X |
| 4 | Sables du Temps | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 9→7 | M, X |
| 5 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 7→7 | M, X |
| 6 | Sablier de Xélor | M |  | (0,0) | (-1,0) | 7→5 | M, X |
| 7 | Réfraction | M |  | (0,0) | (-1,0) | 5→3 | X |
| 8 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 3→2 | M, X |
| 9 | Réfraction | M | Sablier explose | (-1,0) | (0,0) | 2→0 | X |

Total : **Équilibré ≈ 4 237**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T1 burst à 12 PA (Ocre inactif) ⚔ coup d'arme

Départ : X (0,0), M (-1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 12→12 | M, X |
| 2 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 12→12 | M, X |
| 3 | Coup d'arme (Marteau des Anciens Steamers) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 12→8 | M, X |
| 4 | Sables du Temps | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 8→6 | M, X |
| 5 | Sablier de Xélor | M |  | (-1,0) | (0,0) | 6→4 | M, X |
| 6 | Réfraction | M |  | (-1,0) | (0,0) | 4→2 | X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 2→2 | M, X |
| 8 | Réfraction | M | Sablier explose | (0,0) | (-1,0) | 2→0 | X |

Total : **Équilibré ≈ 3 836**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-1,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Marteau des Anciens Steamers) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 22→18 | X |
| 2 | Sablier de Xélor | M |  | (0,0) | (-1,0) | 18→16 | X |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 16→16 | M, X |
| 4 | Rayon Obscur | M |  | (-1,0) | (0,0) | 16→12 | X |
| 5 | Sables du Temps | M | 2 échanges ; +2 PA | (-1,0) | (0,0) | 12→10 | M, X |
| 6 | Réfraction | M | Sablier explose | (-1,0) | (0,0) | 10→8 | X |
| 7 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 8→8 | M, X |
| 8 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (-1,0) | 8→6 | M, X |
| 9 | Réfraction | M | Aiguille | (0,0) | (-1,0) | 6→4 | X |
| 10 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 4→3 | M, X |
| 11 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 3→3 | M, X |
| 12 | Perturbation | M |  | (0,0) | (1,0) | 3→0 | M, X |

Total : **Équilibré ≈ 5 860**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-1,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Marteau des Anciens Steamers) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 23→19 | X |
| 2 | Sablier de Xélor | M |  | (0,0) | (-1,0) | 19→17 | X |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 17→17 | M, X |
| 4 | Rayon Obscur | M |  | (-1,0) | (0,0) | 17→13 | X |
| 5 | Sables du Temps | M | 2 échanges ; +2 PA | (-1,0) | (0,0) | 13→11 | M, X |
| 6 | Réfraction | M | Sablier explose | (-1,0) | (0,0) | 11→9 | X |
| 7 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 9→9 | M, X |
| 8 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (-1,0) | 9→7 | M, X |
| 9 | Réfraction | M | Aiguille | (0,0) | (-1,0) | 7→5 | X |
| 10 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 5→4 | M, X |
| 11 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 4→4 | M, X |
| 12 | Gousset | M | Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (-1,0) | (0,0) | (-1,0) | 4→2 | X |
| 13 | Souvenir | M |  | (0,0) | (-1,0) | 2→0 | X |

Total : **Équilibré ≈ 5 983**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 479 dégâts Air (Équilibré) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

#### Équilibré · Corps à corps, T1 à 12 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Coup d'arme (Marteau des Anciens Steamers) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 2,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (2,0) | 10→6 | — |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 4 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 6→6 | M, X |
| 5 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 6 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 7 | Sablier de Xélor | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 6→4 | M, X |
| 8 | Réfraction | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 4→2 | M, X |
| 9 | Réfraction | M | Sablier explose ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 2→0 | M, X |

Total : **Équilibré ≈ 3 828**, 0 PA restants. Statut : **simulé**.

#### Équilibré · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (1,0) | (0,0) | 22→22 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (1,0) | (0,0) | 22→20 | M, X |
| 3 | Coup d'arme (Marteau des Anciens Steamers) | M | mêlée, cible à 1 case(s) (PO 1-1) | (1,0) | (0,0) | 20→16 | M, X |
| 4 | Sablier de Xélor | M |  | (1,0) | (0,0) | 16→14 | M, X |
| 5 | Réfraction | M |  | (1,0) | (0,0) | 14→12 | X |
| 6 | Gelure | M | 1 échange ; +2 PA | (0,0) | (1,0) | 12→12 | M, X |
| 7 | Perturbation | M |  | (0,0) | (-1,0) | 12→9 | M, X |
| 8 | Rayon Obscur | M | Sablier explose | (0,0) | (-1,0) | 9→5 | X |
| 9 | Compte-goutte | M | 1 échange ; +2 PA | (1,0) | (0,0) | 5→4 | M, X |
| 10 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (1,0) | 4→4 | M, X |
| 11 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (1,0) | 4→2 | M, X |
| 12 | Réfraction | M | Aiguille | (0,0) | (1,0) | 2→0 | X |

Total : **Équilibré ≈ 5 862**, 0 PA restants. Statut : **simulé**.

## Feu-Air

Éléments : Feu, Air. Calculé le 29/11/2026, statut : **simulé**.

Recalcul de l'Offensif avec le coup d'arme (19/11/2026) : ancien Offensif 5 438 (Katana de Spiritueur) ; armes essayées : Marteau du Glouragan, Canne Harr, Katana de Spiritueur, Masse Clochecuivre ; 1 tour(s) stuff ↔ combos ; dernière optimisation : 3 passe(s), 48 essais ; meilleur retrouvé 19 fois au hasard ; convergé ; jeu de combos retenu : Marteau du Glouragan (faisceau 4000).

### Stuff Offensif

| Emplacement | Objet |
|---|---|
| Coiffe | Coiffe de Padgref |
| Amulette | Amulette Rangleur |
| Anneau | Bague Nostik |
| Anneau | Anneau de Padgref |
| Ceinture | Ceinture Bine |
| Bottes | Geta de Padgref |
| Cape | Cape Peupret |
| Arme | Katana de Spiritueur |
| Bouclier | Sept ans de malheur |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Dofus Turquoise |
| Dofus | Ravageur Feu majeur |
| Dofus | Dofus Pourpre |
| Dofus | Savant majeur |
| Dofus | Puissant majeur |

Panoplies : Panoplie de Padgref 3, Panoplie Superstitieuse 3, Panoplie du frigostien approximatif 2. Points : **305 Intelligence / 223 Agilité**. 12 PA / 6 PM, **2 945 PV**, PO +2. Résistances % : Terre 22, Feu 7, Eau 15, Air 13, Neutre 19 (moyenne 15,2 %, minimum 7 %).
Stats : Force 210, Intelligence 885, Chance 250, Agilité 743, Puissance 290 ; Do Terre 27, Feu 98, Eau 56, Air 86, Neutre 27 ; 86 % de crit, 122 Do crit, +0 % aux sorts. Équilibre F/A : 10 % d'écart (maximum 10 %).

Coup d'arme (Katana de Spiritueur) : 4 PA, PO 1-1, 1 fois par tour, 20 % de crit (+7 en critique) ; 10 à 16 Terre, 10 à 16 Feu, 10 à 16 Air.

Variantes du stuff Offensif : Astrolabe, Perturbation, Souvenir, Aiguille, Réfraction, Gelure, Sablier de Xélor, Compte-goutte, Sables du Temps, Rayon Obscur, Espace-temps.

#### Offensif · T1 burst à 13 PA (Ocre actif) ⚔ coup d'arme

Départ : X (0,0), M (-1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 13→9 | — |
| 2 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 9→9 | M, X |
| 3 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 9→9 | M, X |
| 4 | Sables du Temps | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 9→7 | M, X |
| 5 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 7→7 | M, X |
| 6 | Sablier de Xélor | M |  | (0,0) | (-1,0) | 7→5 | M, X |
| 7 | Réfraction | M |  | (0,0) | (-1,0) | 5→3 | X |
| 8 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 3→2 | M, X |
| 9 | Réfraction | M | Sablier explose | (-1,0) | (0,0) | 2→0 | X |

Total : **Offensif ≈ 4 901**, 0 PA restants. Statut : **simulé**.

#### Offensif · T1 burst à 12 PA (Ocre inactif) ⚔ coup d'arme

Départ : X (0,0), M (-1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 12→8 | — |
| 2 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 8→8 | M, X |
| 3 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 8→8 | M, X |
| 4 | Sables du Temps | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 8→6 | M, X |
| 5 | Sablier de Xélor | M |  | (-1,0) | (0,0) | 6→4 | M, X |
| 6 | Réfraction | M |  | (-1,0) | (0,0) | 4→2 | X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 2→2 | M, X |
| 8 | Réfraction | M | Sablier explose | (0,0) | (-1,0) | 2→0 | X |

Total : **Offensif ≈ 4 547**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-1,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 22→18 | X |
| 2 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 18→18 | M, X |
| 3 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 18→18 | M, X |
| 4 | Sablier de Xélor | M |  | (0,0) | (-1,0) | 18→16 | M, X |
| 5 | Rayon Obscur | M |  | (0,0) | (-1,0) | 16→12 | X |
| 6 | Sables du Temps | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 12→10 | M, X |
| 7 | Réfraction | M | Sablier explose | (-1,0) | (0,0) | 10→8 | X |
| 8 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 8→8 | M, X |
| 9 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (-1,0) | 8→6 | M, X |
| 10 | Réfraction | M | Aiguille | (0,0) | (-1,0) | 6→4 | X |
| 11 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 4→3 | M, X |
| 12 | Perturbation | M |  | (-1,0) | (-2,0) | 3→0 | M, X |

Total : **Offensif ≈ 6 957**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-1,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 23→19 | X |
| 2 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 19→19 | M, X |
| 3 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 19→19 | M, X |
| 4 | Sablier de Xélor | M |  | (0,0) | (-1,0) | 19→17 | M, X |
| 5 | Rayon Obscur | M |  | (0,0) | (-1,0) | 17→13 | X |
| 6 | Sables du Temps | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 13→11 | M, X |
| 7 | Réfraction | M | Sablier explose | (-1,0) | (0,0) | 11→9 | X |
| 8 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 9→9 | M, X |
| 9 | Réfraction | M |  | (0,0) | (-1,0) | 9→7 | X |
| 10 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 7→6 | M, X |
| 11 | Perturbation | M |  | (-1,0) | (-2,0) | 6→3 | M, X |
| 12 | Perturbation | M |  | (-1,0) | (0,0) | 3→0 | M, X |

Total : **Offensif ≈ 7 106**, 0 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T1 à 12 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Coup d'arme (Katana de Spiritueur) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 2,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (2,0) | 10→6 | — |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 4 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 6→6 | M, X |
| 5 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 6 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 7 | Sablier de Xélor | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 6→4 | M, X |
| 8 | Réfraction | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 4→2 | M, X |
| 9 | Réfraction | M | Sablier explose ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 2→0 | M, X |

Total : **Offensif ≈ 4 547**, 0 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (1,0) | 22→18 | X |
| 2 | Sablier de Xélor | M |  | (0,0) | (1,0) | 18→16 | X |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (1,0) | (0,0) | 16→16 | M, X |
| 4 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (1,0) | (0,0) | 16→14 | M, X |
| 5 | Rayon Obscur | M | Aiguille | (1,0) | (0,0) | 14→10 | X |
| 6 | Sables du Temps | M | 2 échanges ; +2 PA | (1,0) | (0,0) | 10→8 | M, X |
| 7 | Réfraction | M | Sablier explose | (1,0) | (0,0) | 8→6 | X |
| 8 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (1,0) | 6→6 | M, X |
| 9 | Perturbation | M |  | (0,0) | (-1,0) | 6→3 | M, X |
| 10 | Compte-goutte | M | 1 échange ; +2 PA | (1,0) | (0,0) | 3→2 | M, X |
| 11 | Gelure | M | 1 échange ; +2 PA | (0,0) | (1,0) | 2→2 | M, X |
| 12 | Réfraction | M |  | (0,0) | (1,0) | 2→0 | X |

Total : **Offensif ≈ 6 971**, 0 PA restants. Statut : **simulé**.

### Stuff Équilibré

| Emplacement | Objet |
|---|---|
| Coiffe | Coiffe de Padgref |
| Amulette | Amulette Rangleur |
| Anneau | Anneau de Padgref |
| Anneau | Bague Nostik |
| Ceinture | Slip Iholo |
| Bottes | Geta de Padgref |
| Cape | Pèlerine d'Augilol |
| Arme | Canne Harr |
| Bouclier | Sept ans de malheur |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Dofus Turquoise |
| Dofus | Puissant majeur |
| Dofus | Dofus Argenté Scintillant |
| Dofus | Dofus Pourpre |
| Dofus | Savant majeur |

Panoplies : Panoplie de Padgref 3, Panoplie Superstitieuse 3. Points : **315 Intelligence / 210 Agilité**. 12 PA / 6 PM, **3 545 PV**, PO +2. Résistances % : Terre 34, Feu 19, Eau 25, Air 8, Neutre 17 (moyenne 20,6 %, minimum 8 %).
Stats : Force 100, Intelligence 845, Chance 200, Agilité 660, Puissance 300 ; Do Terre 0, Feu 71, Eau 34, Air 77, Neutre 0 ; 78 % de crit, 117 Do crit, +0 % aux sorts. Équilibre F/A : 10 % d'écart (maximum 10 %).

Coup d'arme (Canne Harr) : 4 PA, PO 1-2, en ligne, 1 fois par tour, 20 % de crit (+7 en critique) ; 8 à 11 Feu, 15 à 20 Air, 5 à 7 vol Feu.

Variantes du stuff Équilibré : Astrolabe, Perturbation, Souvenir, Aiguille, Réfraction, Gelure, Sablier de Xélor, Compte-goutte, Sables du Temps, Rayon Obscur, Espace-temps.

#### Équilibré · T1 burst à 13 PA (Ocre actif) ⚔ coup d'arme

Départ : X (0,0), M (-1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Canne Harr) | M | mêlée, cible à 1 case(s) (PO 1-2) | (0,0) | (-1,0) | 13→9 | — |
| 2 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 9→9 | M, X |
| 3 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 9→9 | M, X |
| 4 | Sables du Temps | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 9→7 | M, X |
| 5 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 7→7 | M, X |
| 6 | Sablier de Xélor | M |  | (0,0) | (-1,0) | 7→5 | M, X |
| 7 | Réfraction | M |  | (0,0) | (-1,0) | 5→3 | X |
| 8 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 3→2 | M, X |
| 9 | Réfraction | M | Sablier explose | (-1,0) | (0,0) | 2→0 | X |

Total : **Équilibré ≈ 4 493**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T1 burst à 12 PA (Ocre inactif) ⚔ coup d'arme

Départ : X (0,0), M (-1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Canne Harr) | M | mêlée, cible à 1 case(s) (PO 1-2) | (0,0) | (-1,0) | 12→8 | — |
| 2 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 8→8 | M, X |
| 3 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 8→8 | M, X |
| 4 | Sables du Temps | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 8→6 | M, X |
| 5 | Sablier de Xélor | M |  | (-1,0) | (0,0) | 6→4 | M, X |
| 6 | Réfraction | M |  | (-1,0) | (0,0) | 4→2 | X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 2→2 | M, X |
| 8 | Réfraction | M | Sablier explose | (0,0) | (-1,0) | 2→0 | X |

Total : **Équilibré ≈ 4 192**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-1,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Canne Harr) | M | mêlée, cible à 1 case(s) (PO 1-2) | (0,0) | (-1,0) | 22→18 | X |
| 2 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 18→18 | M, X |
| 3 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 18→18 | M, X |
| 4 | Sablier de Xélor | M |  | (0,0) | (-1,0) | 18→16 | M, X |
| 5 | Rayon Obscur | M |  | (0,0) | (-1,0) | 16→12 | X |
| 6 | Sables du Temps | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 12→10 | M, X |
| 7 | Réfraction | M | Sablier explose | (-1,0) | (0,0) | 10→8 | X |
| 8 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 8→8 | M, X |
| 9 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (-1,0) | 8→6 | M, X |
| 10 | Réfraction | M | Aiguille | (0,0) | (-1,0) | 6→4 | X |
| 11 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 4→3 | M, X |
| 12 | Perturbation | M |  | (-1,0) | (-2,0) | 3→0 | M, X |

Total : **Équilibré ≈ 6 293**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-1,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Canne Harr) | M | mêlée, cible à 1 case(s) (PO 1-2) | (0,0) | (-1,0) | 23→19 | X |
| 2 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 19→19 | M, X |
| 3 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 19→19 | M, X |
| 4 | Sablier de Xélor | M |  | (0,0) | (-1,0) | 19→17 | M, X |
| 5 | Rayon Obscur | M |  | (0,0) | (-1,0) | 17→13 | X |
| 6 | Sables du Temps | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 13→11 | M, X |
| 7 | Réfraction | M | Sablier explose | (-1,0) | (0,0) | 11→9 | X |
| 8 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 9→9 | M, X |
| 9 | Réfraction | M |  | (0,0) | (-1,0) | 9→7 | X |
| 10 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 7→6 | M, X |
| 11 | Perturbation | M |  | (-1,0) | (-2,0) | 6→3 | M, X |
| 12 | Perturbation | M |  | (-1,0) | (0,0) | 3→0 | M, X |

Total : **Équilibré ≈ 6 503**, 0 PA restants. Statut : **simulé**.

#### Équilibré · Corps à corps, T1 à 12 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Coup d'arme (Canne Harr) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 2,0 ; mêlée, cible à 1 case(s) (PO 1-2) | (0,0) | (2,0) | 10→6 | — |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 4 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 6→6 | M, X |
| 5 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 6 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 7 | Sablier de Xélor | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 6→4 | M, X |
| 8 | Réfraction | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 4→2 | M, X |
| 9 | Réfraction | M | Sablier explose ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 2→0 | M, X |

Total : **Équilibré ≈ 4 192**, 0 PA restants. Statut : **simulé**.

#### Équilibré · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Canne Harr) | M | mêlée, cible à 1 case(s) (PO 1-2) | (0,0) | (1,0) | 22→18 | X |
| 2 | Sablier de Xélor | M |  | (0,0) | (1,0) | 18→16 | X |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (1,0) | (0,0) | 16→16 | M, X |
| 4 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (1,0) | (0,0) | 16→14 | M, X |
| 5 | Rayon Obscur | M | Aiguille | (1,0) | (0,0) | 14→10 | X |
| 6 | Sables du Temps | M | 2 échanges ; +2 PA | (1,0) | (0,0) | 10→8 | M, X |
| 7 | Réfraction | M | Sablier explose | (1,0) | (0,0) | 8→6 | X |
| 8 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (1,0) | 6→6 | M, X |
| 9 | Perturbation | M |  | (0,0) | (-1,0) | 6→3 | M, X |
| 10 | Compte-goutte | M | 1 échange ; +2 PA | (1,0) | (0,0) | 3→2 | M, X |
| 11 | Gelure | M | 1 échange ; +2 PA | (0,0) | (1,0) | 2→2 | M, X |
| 12 | Réfraction | M |  | (0,0) | (1,0) | 2→0 | X |

Total : **Équilibré ≈ 6 307**, 0 PA restants. Statut : **simulé**.

## Eau-Air

Éléments : Eau, Air. Calculé le 29/11/2026, statut : **simulé**.

Recalcul de l'Offensif avec le coup d'arme (19/11/2026) : ancien Offensif 4 849 (Katana de Spiritueur) ; armes essayées : Marteau du Glouragan, Marteau des Anciens Steamers, Canne Harr, Dard du Supervizœuf, Katana de Spiritueur ; 1 tour(s) stuff ↔ combos ; dernière optimisation : 3 passe(s), 48 essais ; meilleur retrouvé 10 fois au hasard ; convergé ; jeu de combos retenu : Marteau du Glouragan (faisceau 4000).

### Stuff Offensif

| Emplacement | Objet |
|---|---|
| Coiffe | Coiffe de Padgref |
| Amulette | Amulette Rangleur |
| Anneau | Anneau de Padgref |
| Anneau | Bague Nostik |
| Ceinture | Ceinture Bine |
| Bottes | Geta de Padgref |
| Cape | Cape Peupret |
| Arme | Katana de Spiritueur |
| Bouclier | Sept ans de malheur |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Dofus Turquoise |
| Dofus | Puissant majeur |
| Dofus | Dofus Pourpre |
| Dofus | Savant majeur |
| Dofus | Joueur majeur |

Panoplies : Panoplie de Padgref 3, Panoplie Superstitieuse 3, Panoplie du frigostien approximatif 2. Points : **335 Chance / 175 Agilité**. 12 PA / 6 PM, **2 945 PV**, PO +2. Résistances % : Terre 22, Feu 7, Eau 15, Air 13, Neutre 19 (moyenne 15,2 %, minimum 7 %).
Stats : Force 210, Intelligence 580, Chance 645, Agilité 695, Puissance 290 ; Do Terre 27, Feu 86, Eau 56, Air 86, Neutre 27 ; 86 % de crit, 122 Do crit, +0 % aux sorts. Équilibre E/A : 10 % d'écart (maximum 10 %).

Coup d'arme (Katana de Spiritueur) : 4 PA, PO 1-1, 1 fois par tour, 20 % de crit (+7 en critique) ; 10 à 16 Terre, 10 à 16 Feu, 10 à 16 Air.

Variantes du stuff Offensif : Astrolabe, Perturbation, Souvenir, Flétrissement, Réfraction, Gelure, Ralentissement, Compte-goutte, Sables du Temps, Rayon Obscur, Espace-temps.

#### Offensif · T1 burst à 13 PA (Ocre actif) ⚔ coup d'arme

Départ : X (0,0), M (-1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 13→13 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (-1,0) | (0,0) | 13→11 | M, X |
| 3 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 11→7 | M, X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 7→7 | M, X |
| 5 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 7→6 | M, X |
| 6 | Ralentissement | M | +1 PA | (-1,0) | (0,0) | 6→5 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 5→5 | M, X |
| 8 | Ralentissement | M | +1 PA | (0,0) | (-1,0) | 5→4 | M, X |
| 9 | Réfraction | M |  | (0,0) | (-1,0) | 4→2 | X |
| 10 | Réfraction | M |  | (0,0) | (-1,0) | 2→0 | X |

Total : **Offensif ≈ 4 418**, 0 PA restants. Statut : **simulé**.

#### Offensif · T1 burst à 12 PA (Ocre inactif) ⚔ coup d'arme

Départ : X (0,0), M (-1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 12→12 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (-1,0) | (0,0) | 12→10 | M, X |
| 3 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 10→6 | M, X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 6→6 | M, X |
| 5 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 6→5 | M, X |
| 6 | Ralentissement | M | +1 PA | (-1,0) | (0,0) | 5→4 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 4→4 | M, X |
| 8 | Ralentissement | M | +1 PA | (0,0) | (-1,0) | 4→3 | M, X |
| 9 | Flétrissement | M |  | (0,0) | (-1,0) | 3→0 | M, X |

Total : **Offensif ≈ 4 161**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-1,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 22→22 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (-1,0) | (0,0) | 22→20 | M, X |
| 3 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 20→16 | M, X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 16→16 | M, X |
| 5 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 16→15 | M, X |
| 6 | Ralentissement | M | +1 PA | (-1,0) | (0,0) | 15→14 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 14→14 | M, X |
| 8 | Ralentissement | M | +1 PA | (0,0) | (-1,0) | 14→13 | M, X |
| 9 | Flétrissement | M |  | (0,0) | (-1,0) | 13→10 | M, X |
| 10 | Flétrissement | M |  | (0,0) | (-1,0) | 10→7 | M, X |
| 11 | Réfraction | M |  | (0,0) | (-1,0) | 7→5 | X |
| 12 | Réfraction | M |  | (0,0) | (-1,0) | 5→3 | X |
| 13 | Perturbation | M |  | (0,0) | (1,0) | 3→0 | X |

Total : **Offensif ≈ 6 212**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-1,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 23→23 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (-1,0) | (0,0) | 23→21 | M, X |
| 3 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 21→17 | M, X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 17→17 | M, X |
| 5 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 17→16 | M, X |
| 6 | Ralentissement | M | +1 PA | (-1,0) | (0,0) | 16→15 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 15→15 | M, X |
| 8 | Ralentissement | M | +1 PA | (0,0) | (-1,0) | 15→14 | M, X |
| 9 | Flétrissement | M |  | (0,0) | (-1,0) | 14→11 | M, X |
| 10 | Flétrissement | M |  | (0,0) | (-1,0) | 11→8 | M, X |
| 11 | Rayon Obscur | M |  | (0,0) | (-1,0) | 8→4 | X |
| 12 | Réfraction | M |  | (0,0) | (-1,0) | 4→2 | X |
| 13 | Réfraction | M |  | (0,0) | (-1,0) | 2→0 | X |

Total : **Offensif ≈ 6 445**, 0 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T1 à 12 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Coup d'arme (Katana de Spiritueur) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 2,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (2,0) | 10→6 | — |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 4 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 6→8 | M, X |
| 5 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 8→7 | M, X |
| 6 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 7→7 | M, X |
| 7 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 7→6 | M, X |
| 8 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 6→4 | M, X |
| 9 | Compte-goutte | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +2 PA | (0,0) | (2,0) | 4→3 | M, X |
| 10 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 3→0 | M, X |

Total : **Offensif ≈ 4 166**, 0 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (1,0) | (0,0) | 22→22 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (1,0) | (0,0) | 22→20 | M, X |
| 3 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (1,0) | 20→20 | M, X |
| 4 | Perturbation | M |  | (0,0) | (-1,0) | 20→17 | M, X |
| 5 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 17→13 | M, X |
| 6 | Compte-goutte | M | 1 échange ; +2 PA | (1,0) | (0,0) | 13→12 | M, X |
| 7 | Ralentissement | M | +1 PA | (1,0) | (0,0) | 12→11 | M, X |
| 8 | Ralentissement | M | +1 PA | (1,0) | (0,0) | 11→10 | M, X |
| 9 | Flétrissement | M |  | (1,0) | (0,0) | 10→7 | M, X |
| 10 | Flétrissement | M |  | (1,0) | (0,0) | 7→4 | M, X |
| 11 | Gelure | M | 1 échange ; +2 PA | (0,0) | (1,0) | 4→4 | M, X |
| 12 | Réfraction | M |  | (0,0) | (1,0) | 4→2 | X |
| 13 | Réfraction | M |  | (0,0) | (1,0) | 2→0 | X |

Total : **Offensif ≈ 6 216**, 0 PA restants. Statut : **simulé**.

### Stuff Équilibré

| Emplacement | Objet |
|---|---|
| Coiffe | Coiffe du Kanimate |
| Amulette | Amulette du Kanimate |
| Anneau | Anneau Aimgéroks |
| Anneau | Anneau de Padgref |
| Ceinture | Zarbaudrier |
| Bottes | Geta de Padgref |
| Cape | Cape Matelassée |
| Arme | Marteau des Anciens Steamers |
| Bouclier | Zarbouclier |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Puissant majeur |
| Dofus | Dofus Pourpre |
| Dofus | Voyageur |
| Dofus | Dofus Turquoise |
| Dofus | Joueur majeur |

Panoplies : Panoplie du Kanimate 2, Panoplie de Padgref 2, Zarbinoplie 2. Points : **300 Chance / 230 Agilité**. 12 PA / 5 PM, **3 545 PV**, PO +0. Résistances % : Terre 17, Feu 30, Eau 25, Air 10, Neutre 24 (moyenne 21,2 %, minimum 10 %).
Stats : Force 190, Intelligence 440, Chance 755, Agilité 775, Puissance 190 ; Do Terre 27, Feu 78, Eau 83, Air 98, Neutre 27 ; 77 % de crit, 114 Do crit, +0 % aux sorts. Équilibre E/A : 4 % d'écart (maximum 10 %).

Coup d'arme (Marteau des Anciens Steamers) : 4 PA, PO 1-1, 1 fois par tour, 15 % de crit (+3 en critique) ; 27 à 32 Eau, 14 à 17 Air, 6 à 8 vol Air.

Variantes du stuff Équilibré : Astrolabe, Perturbation, Souvenir, Flétrissement, Réfraction, Gelure, Ralentissement, Compte-goutte, Sables du Temps, Rayon Obscur, Espace-temps.

#### Équilibré · T1 burst à 13 PA (Ocre actif) ⚔ coup d'arme

Départ : X (0,0), M (-1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 13→13 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (-1,0) | (0,0) | 13→11 | M, X |
| 3 | Coup d'arme (Marteau des Anciens Steamers) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 11→7 | M, X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 7→7 | M, X |
| 5 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 7→6 | M, X |
| 6 | Ralentissement | M | +1 PA | (-1,0) | (0,0) | 6→5 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 5→5 | M, X |
| 8 | Ralentissement | M | +1 PA | (0,0) | (-1,0) | 5→4 | M, X |
| 9 | Réfraction | M |  | (0,0) | (-1,0) | 4→2 | X |
| 10 | Réfraction | M |  | (0,0) | (-1,0) | 2→0 | X |

Total : **Équilibré ≈ 4 272**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T1 burst à 12 PA (Ocre inactif) ⚔ coup d'arme

Départ : X (0,0), M (-1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 12→12 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (-1,0) | (0,0) | 12→10 | M, X |
| 3 | Coup d'arme (Marteau des Anciens Steamers) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 10→6 | M, X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 6→6 | M, X |
| 5 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 6→5 | M, X |
| 6 | Ralentissement | M | +1 PA | (-1,0) | (0,0) | 5→4 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 4→4 | M, X |
| 8 | Ralentissement | M | +1 PA | (0,0) | (-1,0) | 4→3 | M, X |
| 9 | Flétrissement | M |  | (0,0) | (-1,0) | 3→0 | M, X |

Total : **Équilibré ≈ 4 161**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-1,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 22→22 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (-1,0) | (0,0) | 22→20 | M, X |
| 3 | Coup d'arme (Marteau des Anciens Steamers) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 20→16 | M, X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 16→16 | M, X |
| 5 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 16→15 | M, X |
| 6 | Ralentissement | M | +1 PA | (-1,0) | (0,0) | 15→14 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 14→14 | M, X |
| 8 | Ralentissement | M | +1 PA | (0,0) | (-1,0) | 14→13 | M, X |
| 9 | Flétrissement | M |  | (0,0) | (-1,0) | 13→10 | M, X |
| 10 | Flétrissement | M |  | (0,0) | (-1,0) | 10→7 | M, X |
| 11 | Réfraction | M |  | (0,0) | (-1,0) | 7→5 | X |
| 12 | Réfraction | M |  | (0,0) | (-1,0) | 5→3 | X |
| 13 | Perturbation | M |  | (0,0) | (1,0) | 3→0 | X |

Total : **Équilibré ≈ 5 904**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-1,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 23→23 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (-1,0) | (0,0) | 23→21 | M, X |
| 3 | Coup d'arme (Marteau des Anciens Steamers) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 21→17 | M, X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 17→17 | M, X |
| 5 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 17→16 | M, X |
| 6 | Ralentissement | M | +1 PA | (-1,0) | (0,0) | 16→15 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 15→15 | M, X |
| 8 | Ralentissement | M | +1 PA | (0,0) | (-1,0) | 15→14 | M, X |
| 9 | Flétrissement | M |  | (0,0) | (-1,0) | 14→11 | M, X |
| 10 | Flétrissement | M |  | (0,0) | (-1,0) | 11→8 | M, X |
| 11 | Rayon Obscur | M |  | (0,0) | (-1,0) | 8→4 | X |
| 12 | Réfraction | M |  | (0,0) | (-1,0) | 4→2 | X |
| 13 | Réfraction | M |  | (0,0) | (-1,0) | 2→0 | X |

Total : **Équilibré ≈ 6 080**, 0 PA restants. Statut : **simulé**.

#### Équilibré · Corps à corps, T1 à 12 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Coup d'arme (Marteau des Anciens Steamers) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 2,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (2,0) | 10→6 | — |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 4 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 6→8 | M, X |
| 5 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 8→7 | M, X |
| 6 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 7→7 | M, X |
| 7 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 7→6 | M, X |
| 8 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 6→4 | M, X |
| 9 | Compte-goutte | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +2 PA | (0,0) | (2,0) | 4→3 | M, X |
| 10 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 3→0 | M, X |

Total : **Équilibré ≈ 4 158**, 0 PA restants. Statut : **simulé**.

#### Équilibré · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (1,0) | (0,0) | 22→22 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (1,0) | (0,0) | 22→20 | M, X |
| 3 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (1,0) | 20→20 | M, X |
| 4 | Perturbation | M |  | (0,0) | (-1,0) | 20→17 | M, X |
| 5 | Coup d'arme (Marteau des Anciens Steamers) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 17→13 | M, X |
| 6 | Compte-goutte | M | 1 échange ; +2 PA | (1,0) | (0,0) | 13→12 | M, X |
| 7 | Ralentissement | M | +1 PA | (1,0) | (0,0) | 12→11 | M, X |
| 8 | Ralentissement | M | +1 PA | (1,0) | (0,0) | 11→10 | M, X |
| 9 | Flétrissement | M |  | (1,0) | (0,0) | 10→7 | M, X |
| 10 | Flétrissement | M |  | (1,0) | (0,0) | 7→4 | M, X |
| 11 | Gelure | M | 1 échange ; +2 PA | (0,0) | (1,0) | 4→4 | M, X |
| 12 | Réfraction | M |  | (0,0) | (1,0) | 4→2 | X |
| 13 | Réfraction | M |  | (0,0) | (1,0) | 2→0 | X |

Total : **Équilibré ≈ 5 916**, 0 PA restants. Statut : **simulé**.

## Terre

Éléments : Terre. Calculé le 29/11/2026, statut : **simulé**.

Recalcul de l'Offensif avec le coup d'arme (20/11/2026) : ancien Offensif 5 338 (Serpe Aigrie) ; armes essayées : Kukri Kura, Youyettes, Bâton Champmanique, Bâton Beau, Serpe Aigrie ; 1 tour(s) stuff ↔ combos ; dernière optimisation : 25 passe(s), 400 essais ; meilleur retrouvé 3 fois au hasard ; convergé ; jeu de combos retenu : Équilibré : Serpe Aigrie (faisceau 12000).

### Stuff Offensif

| Emplacement | Objet |
|---|---|
| Coiffe | Casquipik |
| Amulette | Collier Gris |
| Anneau | Pikano |
| Anneau | Anneau de Brouce |
| Ceinture | Ceinture de Brouce |
| Bottes | Bottes de Brouce |
| Cape | Cape au Logis |
| Arme | Serpe Aigrie |
| Bouclier | Bouclier Gris |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Dofus Turquoise |
| Dofus | Voyageur |
| Dofus | Furibond majeur |
| Dofus | Forcené majeur |
| Dofus | Dofus Pourpre |

Panoplies : Pikoplie 2, Panoplie des Marteaux-Aigris 3, Panoplie de Brouce Boulgoure 3. Points : **397 Force**. 12 PA / 6 PM, **3 595 PV**, PO +5. Résistances % : Terre 5, Feu 35, Eau 30, Air 20, Neutre 27 (moyenne 23,4 %, minimum 5 %).
Stats : Force 1 347, Intelligence 100, Chance 310, Agilité 100, Puissance 135 ; Do Terre 148, Feu 0, Eau 79, Air 0, Neutre 116 ; 57 % de crit, 62 Do crit, +0 % aux sorts.

Coup d'arme (Serpe Aigrie) : 6 PA, PO 1-2, en ligne, 1 fois par tour, 10 % de crit (+5 en critique) ; 28 à 32 Neutre, 18 à 22 Terre, 6 à 10 vol Eau.

Variantes du stuff Offensif : Astrolabe, Rouage, Souvenir, Aiguille, Régulateur, Gelure, Ralentissement, Engrenage, Horloge, Espace-temps.

#### Offensif · T1 burst à 13 PA (Ocre actif)

Départ : X (0,0), M (-4,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Rouage | (-2,0) | 1 échange ; +2 PA | (-4,0) | (0,0) | 13→11 | M, X |
| 2 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-4,0) | 11→11 | M, X |
| 3 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (-4,0) | 11→9 | M, X |
| 4 | Horloge | M | Aiguille | (0,0) | (-4,0) | 9→5 | X |
| 5 | Marche (2 PM) | (-2,0) |  | (-2,0) | (-4,0) | 5→5 |  |
| 6 | Engrenage | (-3,0) | 1 échange ; +2 PA | (-4,0) | (-2,0) | 5→4 | M, X |
| 7 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (-4,0) | 4→4 | M, X |
| 8 | Horloge | M |  | (-2,0) | (-4,0) | 4→0 | X |

Total : **Offensif ≈ 4 348**, 0 PA restants. Statut : **simulé**.

#### Offensif · T1 burst à 12 PA (Ocre inactif)

Départ : X (0,0), M (-4,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Rouage | (-2,0) | 1 échange ; +2 PA | (-4,0) | (0,0) | 12→10 | M, X |
| 2 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-4,0) | 10→10 | M, X |
| 3 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (-4,0) | 10→8 | M, X |
| 4 | Horloge | M | Aiguille | (0,0) | (-4,0) | 8→4 | X |
| 5 | Marche (2 PM) | (-2,0) |  | (-2,0) | (-4,0) | 4→4 |  |
| 6 | Engrenage | (-3,0) | 1 échange ; +2 PA | (-4,0) | (-2,0) | 4→3 | M, X |
| 7 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (-4,0) | 3→3 | M, X |
| 8 | Régulateur | M |  | (-2,0) | (-4,0) | 3→0 | X |

Total : **Offensif ≈ 3 991**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-4,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Rouage | (-2,0) | 1 échange ; +2 PA | (-4,0) | (0,0) | 22→20 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-4,0) | (0,0) | 20→18 | M, X |
| 3 | Horloge | M | Aiguille | (-4,0) | (0,0) | 18→14 | X |
| 4 | Marche (2 PM) | (-2,0) |  | (-2,0) | (0,0) | 14→14 |  |
| 5 | Engrenage | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 14→13 | M, X |
| 6 | Horloge | M |  | (0,0) | (-2,0) | 13→9 | X |
| 7 | Gelure | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 9→9 | M, X |
| 8 | Coup d'arme (Serpe Aigrie) | M | distance, cible à 2 case(s) (PO 1-2) | (-2,0) | (0,0) | 9→3 | M, X |
| 9 | Astrolabe | X | 1 échange ; +2 PA | (0,0) | (-2,0) | 3→3 | M, X |
| 10 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 3→3 | M, X |
| 11 | Régulateur | M |  | (-2,0) | (0,0) | 3→0 | X |

Total : **Offensif ≈ 6 529**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-4,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Rouage | (-2,0) | 1 échange ; +2 PA | (-4,0) | (0,0) | 23→21 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-4,0) | (0,0) | 21→19 | M, X |
| 3 | Horloge | M | Aiguille | (-4,0) | (0,0) | 19→15 | X |
| 4 | Marche (2 PM) | (-2,0) |  | (-2,0) | (0,0) | 15→15 |  |
| 5 | Engrenage | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 15→14 | M, X |
| 6 | Horloge | M |  | (0,0) | (-2,0) | 14→10 | X |
| 7 | Gelure | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 10→10 | M, X |
| 8 | Coup d'arme (Serpe Aigrie) | M | distance, cible à 2 case(s) (PO 1-2) | (-2,0) | (0,0) | 10→4 | M, X |
| 9 | Ralentissement | M | +1 PA | (-2,0) | (0,0) | 4→3 | M, X |
| 10 | Régulateur | M |  | (-2,0) | (0,0) | 3→0 | X |

Total : **Offensif ≈ 6 669**, 0 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T1 à 12 PA

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 10→8 | — |
| 3 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 8→9 | M, X |
| 4 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 9→9 | M, X |
| 5 | Horloge | M | Aiguille ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 9→5 | M, X |
| 6 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 5→4 | M, X |
| 7 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 4→4 | M, X |
| 8 | Horloge | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 4→0 | M, X |

Total : **Offensif ≈ 3 978**, 0 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 22→20 | X |
| 2 | Coup d'arme (Serpe Aigrie) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 2,0 ; mêlée, cible à 1 case(s) (PO 1-2) | (0,0) | (2,0) | 20→14 | X |
| 3 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 14→15 | M, X |
| 4 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 15→14 | M, X |
| 5 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 14→12 | M, X |
| 6 | Horloge | M | Aiguille ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 12→8 | M, X |
| 7 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 8→7 | M, X |
| 8 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 7→7 | M, X |
| 9 | Horloge | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 7→3 | M, X |
| 10 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 3→3 | M, X |
| 11 | Régulateur | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 3→0 | M, X |

Total : **Offensif ≈ 6 365**, 0 PA restants. Statut : **simulé**.

### Stuff Équilibré

| Emplacement | Objet |
|---|---|
| Coiffe | Casquipik |
| Amulette | Collier Gris |
| Anneau | Pikano |
| Anneau | Anneau de Brouce |
| Ceinture | Ceinture de Brouce |
| Bottes | Bottes de Brouce |
| Cape | Cape au Logis |
| Arme | Serpe Aigrie |
| Bouclier | Bouclier Gris |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Dofus Turquoise |
| Dofus | Voyageur |
| Dofus | Furibond majeur |
| Dofus | Forcené majeur |
| Dofus | Dofus Pourpre |

Panoplies : Pikoplie 2, Panoplie des Marteaux-Aigris 3, Panoplie de Brouce Boulgoure 3. Points : **397 Force**. 12 PA / 6 PM, **3 595 PV**, PO +5. Résistances % : Terre 5, Feu 35, Eau 30, Air 20, Neutre 27 (moyenne 23,4 %, minimum 5 %).
Stats : Force 1 347, Intelligence 100, Chance 310, Agilité 100, Puissance 135 ; Do Terre 148, Feu 0, Eau 79, Air 0, Neutre 116 ; 57 % de crit, 62 Do crit, +0 % aux sorts.

Coup d'arme (Serpe Aigrie) : 6 PA, PO 1-2, en ligne, 1 fois par tour, 10 % de crit (+5 en critique) ; 28 à 32 Neutre, 18 à 22 Terre, 6 à 10 vol Eau.

Variantes du stuff Équilibré : Astrolabe, Rouage, Souvenir, Aiguille, Régulateur, Gelure, Ralentissement, Engrenage, Horloge, Espace-temps.

#### Équilibré · T1 burst à 13 PA (Ocre actif)

Départ : X (0,0), M (-4,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Rouage | (-2,0) | 1 échange ; +2 PA | (-4,0) | (0,0) | 13→11 | M, X |
| 2 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-4,0) | 11→11 | M, X |
| 3 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (-4,0) | 11→9 | M, X |
| 4 | Horloge | M | Aiguille | (0,0) | (-4,0) | 9→5 | X |
| 5 | Marche (2 PM) | (-2,0) |  | (-2,0) | (-4,0) | 5→5 |  |
| 6 | Engrenage | (-3,0) | 1 échange ; +2 PA | (-4,0) | (-2,0) | 5→4 | M, X |
| 7 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (-4,0) | 4→4 | M, X |
| 8 | Horloge | M |  | (-2,0) | (-4,0) | 4→0 | X |

Total : **Équilibré ≈ 4 348**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T1 burst à 12 PA (Ocre inactif)

Départ : X (0,0), M (-4,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Rouage | (-2,0) | 1 échange ; +2 PA | (-4,0) | (0,0) | 12→10 | M, X |
| 2 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-4,0) | 10→10 | M, X |
| 3 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (0,0) | (-4,0) | 10→8 | M, X |
| 4 | Horloge | M | Aiguille | (0,0) | (-4,0) | 8→4 | X |
| 5 | Marche (2 PM) | (-2,0) |  | (-2,0) | (-4,0) | 4→4 |  |
| 6 | Engrenage | (-3,0) | 1 échange ; +2 PA | (-4,0) | (-2,0) | 4→3 | M, X |
| 7 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (-4,0) | 3→3 | M, X |
| 8 | Régulateur | M |  | (-2,0) | (-4,0) | 3→0 | X |

Total : **Équilibré ≈ 3 991**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-4,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Rouage | (-2,0) | 1 échange ; +2 PA | (-4,0) | (0,0) | 22→20 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-4,0) | (0,0) | 20→18 | M, X |
| 3 | Horloge | M | Aiguille | (-4,0) | (0,0) | 18→14 | X |
| 4 | Marche (2 PM) | (-2,0) |  | (-2,0) | (0,0) | 14→14 |  |
| 5 | Engrenage | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 14→13 | M, X |
| 6 | Horloge | M |  | (0,0) | (-2,0) | 13→9 | X |
| 7 | Gelure | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 9→9 | M, X |
| 8 | Coup d'arme (Serpe Aigrie) | M | distance, cible à 2 case(s) (PO 1-2) | (-2,0) | (0,0) | 9→3 | M, X |
| 9 | Astrolabe | X | 1 échange ; +2 PA | (0,0) | (-2,0) | 3→3 | M, X |
| 10 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 3→3 | M, X |
| 11 | Régulateur | M |  | (-2,0) | (0,0) | 3→0 | X |

Total : **Équilibré ≈ 6 529**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-4,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Rouage | (-2,0) | 1 échange ; +2 PA | (-4,0) | (0,0) | 23→21 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-4,0) | (0,0) | 21→19 | M, X |
| 3 | Horloge | M | Aiguille | (-4,0) | (0,0) | 19→15 | X |
| 4 | Marche (2 PM) | (-2,0) |  | (-2,0) | (0,0) | 15→15 |  |
| 5 | Engrenage | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 15→14 | M, X |
| 6 | Horloge | M |  | (0,0) | (-2,0) | 14→10 | X |
| 7 | Gelure | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 10→10 | M, X |
| 8 | Coup d'arme (Serpe Aigrie) | M | distance, cible à 2 case(s) (PO 1-2) | (-2,0) | (0,0) | 10→4 | M, X |
| 9 | Ralentissement | M | +1 PA | (-2,0) | (0,0) | 4→3 | M, X |
| 10 | Régulateur | M |  | (-2,0) | (0,0) | 3→0 | X |

Total : **Équilibré ≈ 6 669**, 0 PA restants. Statut : **simulé**.

#### Équilibré · Corps à corps, T1 à 12 PA

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 10→8 | — |
| 3 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 8→9 | M, X |
| 4 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 9→9 | M, X |
| 5 | Horloge | M | Aiguille ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 9→5 | M, X |
| 6 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 5→4 | M, X |
| 7 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 4→4 | M, X |
| 8 | Horloge | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 4→0 | M, X |

Total : **Équilibré ≈ 3 978**, 0 PA restants. Statut : **simulé**.

#### Équilibré · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 22→20 | X |
| 2 | Coup d'arme (Serpe Aigrie) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 2,0 ; mêlée, cible à 1 case(s) (PO 1-2) | (0,0) | (2,0) | 20→14 | X |
| 3 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 14→15 | M, X |
| 4 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 15→14 | M, X |
| 5 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 14→12 | M, X |
| 6 | Horloge | M | Aiguille ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 12→8 | M, X |
| 7 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 8→7 | M, X |
| 8 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 7→7 | M, X |
| 9 | Horloge | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 7→3 | M, X |
| 10 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 3→3 | M, X |
| 11 | Régulateur | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 3→0 | M, X |

Total : **Équilibré ≈ 6 365**, 0 PA restants. Statut : **simulé**.

## Feu

Éléments : Feu. Calculé le 29/11/2026, statut : **simulé**.

Recalcul de l'Offensif avec le coup d'arme (19/11/2026) : ancien Offensif 5 692 (Katana de Spiritueur) ; armes essayées : Marteau du Glouragan, Canne Harr, Pelle Vice, Katana de Spiritueur ; 1 tour(s) stuff ↔ combos ; dernière optimisation : 3 passe(s), 48 essais ; meilleur retrouvé 10 fois au hasard ; convergé ; jeu de combos retenu : Katana de Spiritueur (faisceau 4000).

### Stuff Offensif

| Emplacement | Objet |
|---|---|
| Coiffe | Coiffe de Padgref |
| Amulette | Amulette Rangleur |
| Anneau | Anneau de Padgref |
| Anneau | Bague Nostik |
| Ceinture | Ceinture Bine |
| Bottes | Geta de Padgref |
| Cape | Cape Peupret |
| Arme | Katana de Spiritueur |
| Bouclier | Sept ans de malheur |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Dofus Turquoise |
| Dofus | Puissant majeur |
| Dofus | Dofus Pourpre |
| Dofus | Astucieux majeur |
| Dofus | Savant majeur |

Panoplies : Panoplie de Padgref 3, Panoplie Superstitieuse 3, Panoplie du frigostien approximatif 2. Points : **397 Intelligence**. 12 PA / 6 PM, **2 745 PV**, PO +2. Résistances % : Terre 22, Feu 7, Eau 15, Air 13, Neutre 19 (moyenne 15,2 %, minimum 7 %).
Stats : Force 210, Intelligence 1 097, Chance 250, Agilité 520, Puissance 290 ; Do Terre 27, Feu 86, Eau 56, Air 86, Neutre 27 ; 80 % de crit, 122 Do crit, +0 % aux sorts.

Coup d'arme (Katana de Spiritueur) : 4 PA, PO 1-1, 1 fois par tour, 20 % de crit (+7 en critique) ; 10 à 16 Terre, 10 à 16 Feu, 10 à 16 Air.

Variantes du stuff Offensif : Astrolabe, Perturbation, Souvenir, Réfraction, Poussière, Sablier de Xélor, Compte-goutte, Sables du Temps, Rayon Obscur, Espace-temps.

#### Offensif · T1 burst à 13 PA (Ocre actif)

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 13→13 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 13→11 | M, X |
| 3 | Poussière | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 11→9 | M, X |
| 4 | Sablier de Xélor | M |  | (0,0) | (-2,0) | 9→7 | M, X |
| 5 | Rayon Obscur | M |  | (0,0) | (-2,0) | 7→3 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 3→3 | M, X |
| 7 | Compte-goutte | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 3→2 | M, X |
| 8 | Réfraction | M | Sablier explose | (-2,0) | (0,0) | 2→0 | X |

Total : **Offensif ≈ 4 754**, 0 PA restants. Statut : **simulé**.

#### Offensif · T1 burst à 12 PA (Ocre inactif)

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 12→12 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 12→10 | M, X |
| 3 | Poussière | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 10→8 | M, X |
| 4 | Sablier de Xélor | M |  | (0,0) | (-2,0) | 8→6 | M, X |
| 5 | Rayon Obscur | M |  | (0,0) | (-2,0) | 6→2 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 2→2 | M, X |
| 7 | Réfraction | M | Sablier explose | (-2,0) | (0,0) | 2→0 | X |

Total : **Offensif ≈ 4 416**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Poussière | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 22→20 | M, X |
| 2 | Sablier de Xélor | M |  | (-2,0) | (0,0) | 20→18 | M, X |
| 3 | Rayon Obscur | M |  | (-2,0) | (0,0) | 18→14 | X |
| 4 | Sables du Temps | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 14→12 | M, X |
| 5 | Réfraction | M | Sablier explose | (-2,0) | (0,0) | 12→10 | X |
| 6 | Marche (1 PM) | (-1,0) |  | (-1,0) | (0,0) | 10→10 |  |
| 7 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 10→6 | X |
| 8 | Compte-goutte | M | 1 échange ; +2 PA | (-2,0) | (-1,0) | 6→5 | M, X |
| 9 | Souvenir | M | 1 échange ; +2 PA | (-1,0) | (-2,0) | 5→5 | M, X |
| 10 | Perturbation | M |  | (-1,0) | (0,0) | 5→2 | M, X |
| 11 | Réfraction | M |  | (-1,0) | (0,0) | 2→0 | X |

Total : **Offensif ≈ 7 191**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Poussière | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 23→21 | M, X |
| 2 | Sablier de Xélor | M |  | (-2,0) | (0,0) | 21→19 | M, X |
| 3 | Rayon Obscur | M |  | (-2,0) | (0,0) | 19→15 | X |
| 4 | Sables du Temps | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 15→13 | M, X |
| 5 | Réfraction | M | Sablier explose | (-2,0) | (0,0) | 13→11 | X |
| 6 | Marche (1 PM) | (-1,0) |  | (-1,0) | (0,0) | 11→11 |  |
| 7 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 11→7 | X |
| 8 | Compte-goutte | M | 1 échange ; +2 PA | (-2,0) | (-1,0) | 7→6 | M, X |
| 9 | Souvenir | M | 1 échange ; +2 PA | (-1,0) | (-2,0) | 6→6 | M, X |
| 10 | Perturbation | M |  | (-1,0) | (0,0) | 6→3 | M, X |
| 11 | Perturbation | M |  | (-1,0) | (-2,0) | 3→0 | M, X |

Total : **Offensif ≈ 7 344**, 0 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T1 à 12 PA

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Sablier de Xélor | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 10→8 | — |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (2,0) | (0,0) | 8→8 | M, X |
| 4 | Poussière | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +4 PA | (0,0) | (2,0) | 8→8 | M, X |
| 5 | Rayon Obscur | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 8→4 | M, X |
| 6 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +2 PA | (0,0) | (2,0) | 4→2 | M, X |
| 7 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 2→2 | M, X |
| 8 | Réfraction | M | Sablier explose ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 2→0 | M, X |

Total : **Offensif ≈ 4 422**, 0 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 22→20 | X |
| 2 | Sablier de Xélor | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 20→18 | X |
| 3 | Poussière | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 18→18 | M, X |
| 4 | Rayon Obscur | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 18→14 | M, X |
| 5 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 14→12 | M, X |
| 6 | Réfraction | M | Sablier explose ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 12→10 | M, X |
| 7 | Perturbation | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 10→7 | M, X |
| 8 | Marche (1 PM) | (1,0) |  | (1,0) | (2,0) | 7→7 |  |
| 9 | Coup d'arme (Katana de Spiritueur) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 1,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (1,0) | 7→3 | M, X |
| 10 | Compte-goutte | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 0,0, M 1,0) ; +2 PA | (0,0) | (1,0) | 3→2 | M, X |
| 11 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +2 PA | (0,0) | (2,0) | 2→2 | M, X |
| 12 | Réfraction | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 2→0 | X |

Total : **Offensif ≈ 7 192**, 0 PA restants. Statut : **simulé**.

### Stuff Équilibré

| Emplacement | Objet |
|---|---|
| Coiffe | Coiffe de Padgref |
| Amulette | Amulette d'Otomaï |
| Anneau | Anneau de Padgref |
| Anneau | Bague Gloursonne |
| Ceinture | Slip Iholo |
| Bottes | Geta de Padgref |
| Cape | Pèlerine d'Augilol |
| Arme | Épée d'Otomaï |
| Bouclier | Fiole d'Otomaï |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Dofus Argenté Scintillant |
| Dofus | Dofus Turquoise |
| Dofus | Savant majeur |
| Dofus | Puissant majeur |
| Dofus | Dofus Pourpre |

Panoplies : Panoplie de Padgref 3, Panoplie d'Otomaï 3. Points : **397 Intelligence**. 12 PA / 6 PM, **3 545 PV**, PO +4. Résistances % : Terre 13, Feu 26, Eau 32, Air 15, Neutre 19 (moyenne 21 %, minimum 13 %).
Stats : Force 160, Intelligence 1 097, Chance 100, Agilité 310, Puissance 210 ; Do Terre 12, Feu 73, Eau 0, Air 25, Neutre 12 ; 85 % de crit, 117 Do crit, +0 % aux sorts.

Coup d'arme (Épée d'Otomaï) : 4 PA, PO 1-1, 1 fois par tour, 15 % de crit (+15 en critique) ; 36 à 44 Feu.

Variantes du stuff Équilibré : Astrolabe, Perturbation, Souvenir, Réfraction, Poussière, Sablier de Xélor, Compte-goutte, Sables du Temps, Rayon Obscur, Espace-temps.

#### Équilibré · T1 burst à 13 PA (Ocre actif)

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 13→13 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 13→11 | M, X |
| 3 | Poussière | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 11→9 | M, X |
| 4 | Sablier de Xélor | M |  | (0,0) | (-2,0) | 9→7 | M, X |
| 5 | Rayon Obscur | M |  | (0,0) | (-2,0) | 7→3 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 3→3 | M, X |
| 7 | Compte-goutte | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 3→2 | M, X |
| 8 | Réfraction | M | Sablier explose | (-2,0) | (0,0) | 2→0 | X |

Total : **Équilibré ≈ 4 342**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T1 burst à 12 PA (Ocre inactif)

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 12→12 | M, X |
| 2 | Sables du Temps | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 12→10 | M, X |
| 3 | Poussière | (-1,0) | 1 échange ; +2 PA | (0,0) | (-2,0) | 10→8 | M, X |
| 4 | Sablier de Xélor | M |  | (0,0) | (-2,0) | 8→6 | M, X |
| 5 | Rayon Obscur | M |  | (0,0) | (-2,0) | 6→2 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 2→2 | M, X |
| 7 | Réfraction | M | Sablier explose | (-2,0) | (0,0) | 2→0 | X |

Total : **Équilibré ≈ 4 116**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Poussière | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 22→20 | M, X |
| 2 | Sablier de Xélor | M |  | (-2,0) | (0,0) | 20→18 | M, X |
| 3 | Rayon Obscur | M |  | (-2,0) | (0,0) | 18→14 | X |
| 4 | Sables du Temps | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 14→12 | M, X |
| 5 | Réfraction | M | Sablier explose | (-2,0) | (0,0) | 12→10 | X |
| 6 | Marche (1 PM) | (-1,0) |  | (-1,0) | (0,0) | 10→10 |  |
| 7 | Coup d'arme (Épée d'Otomaï) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 10→6 | X |
| 8 | Compte-goutte | M | 1 échange ; +2 PA | (-2,0) | (-1,0) | 6→5 | M, X |
| 9 | Souvenir | M | 1 échange ; +2 PA | (-1,0) | (-2,0) | 5→5 | M, X |
| 10 | Perturbation | M |  | (-1,0) | (0,0) | 5→2 | M, X |
| 11 | Réfraction | M |  | (-1,0) | (0,0) | 2→0 | X |

Total : **Équilibré ≈ 6 509**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Poussière | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 23→21 | M, X |
| 2 | Sablier de Xélor | M |  | (-2,0) | (0,0) | 21→19 | M, X |
| 3 | Rayon Obscur | M |  | (-2,0) | (0,0) | 19→15 | X |
| 4 | Sables du Temps | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 15→13 | M, X |
| 5 | Réfraction | M | Sablier explose | (-2,0) | (0,0) | 13→11 | X |
| 6 | Marche (1 PM) | (-1,0) |  | (-1,0) | (0,0) | 11→11 |  |
| 7 | Coup d'arme (Épée d'Otomaï) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 11→7 | X |
| 8 | Compte-goutte | M | 1 échange ; +2 PA | (-2,0) | (-1,0) | 7→6 | M, X |
| 9 | Souvenir | M | 1 échange ; +2 PA | (-1,0) | (-2,0) | 6→6 | M, X |
| 10 | Perturbation | M |  | (-1,0) | (0,0) | 6→3 | M, X |
| 11 | Perturbation | M |  | (-1,0) | (-2,0) | 3→0 | M, X |

Total : **Équilibré ≈ 6 655**, 0 PA restants. Statut : **simulé**.

#### Équilibré · Corps à corps, T1 à 12 PA

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Sablier de Xélor | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 10→8 | — |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (2,0) | (0,0) | 8→8 | M, X |
| 4 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 8→8 | M, X |
| 5 | Poussière | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +2 PA | (0,0) | (2,0) | 8→6 | M, X |
| 6 | Rayon Obscur | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 6→2 | M, X |
| 7 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 2→2 | M, X |
| 8 | Réfraction | M | Sablier explose ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 2→0 | M, X |

Total : **Équilibré ≈ 4 122**, 0 PA restants. Statut : **simulé**.

#### Équilibré · Corps à corps, T2 à 22 PA

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 22→20 | X |
| 2 | Sablier de Xélor | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 20→18 | X |
| 3 | Poussière | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 18→18 | M, X |
| 4 | Rayon Obscur | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 18→14 | M, X |
| 5 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 14→12 | M, X |
| 6 | Réfraction | M | Sablier explose ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 12→10 | M, X |
| 7 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 10→10 | M, X |
| 8 | Perturbation | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 10→7 | M, X |
| 9 | Poussière | X | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 7→3 | M, X |
| 10 | Compte-goutte | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +2 PA | (0,0) | (2,0) | 3→2 | M, X |
| 11 | Réfraction | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 2→0 | X |

Total : **Équilibré ≈ 6 237**, 0 PA restants. Statut : **simulé**.

## Eau

Éléments : Eau. Calculé le 29/11/2026, statut : **simulé**.

Recalcul de l'Offensif avec le coup d'arme (19/11/2026) : ancien Offensif 4 956 (Marteau Aigri) ; armes essayées : Hache Rot, Tonfas de Barbéryl, Baguette Hique, Pelle Fik, Marteau Aigri ; 2 tour(s) stuff ↔ combos ; dernière optimisation : 3 passe(s), 48 essais ; meilleur retrouvé 7 fois au hasard ; convergé ; jeu de combos retenu : tour 1 : Tonfas de Barbéryl (faisceau 12000).

### Stuff Offensif

| Emplacement | Objet |
|---|---|
| Coiffe | Grelots de Barbéryl |
| Amulette | Amulette de Viti Glourson |
| Anneau | Anneau Aimgéroks |
| Anneau | Anneau de Guten Tak |
| Ceinture | Subligar de Barbéryl |
| Bottes | Sandales Ouzi |
| Cape | Cape Matelassée |
| Arme | Tonfas de Barbéryl |
| Bouclier | Quatre-feuilles |
| Familier / montilier | Kokulte |
| Dofus | Dofus Ocre |
| Dofus | Taquin majeur |
| Dofus | Ravageur Eau majeur |
| Dofus | Dofus Turquoise |
| Dofus | Dévastateur Eau majeur |
| Dofus | Chanceux majeur |

Panoplies : Panoplie de Barbéryl 3. Points : **397 Chance**. 12 PA / 5 PM, **3 245 PV**, PO +1. Résistances % : Terre 6, Feu 6, Eau 20, Air 20, Neutre 6 (moyenne 11,6 %, minimum 6 %).
Stats : Force 210, Intelligence 150, Chance 1 282, Agilité 185, Puissance 40 ; Do Terre 32, Feu 17, Eau 132, Air 35, Neutre 32 ; 74 % de crit, 102 Do crit, +0 % aux sorts.

Coup d'arme (Tonfas de Barbéryl) : 3 PA, PO 1-1, 2 fois par tour, 15 % de crit (+5 en critique) ; 9 à 12 Eau, 7 à 10 vol Eau.

Variantes du stuff Offensif : Astrolabe, Permutation, Gelure, Ralentissement, Compte-goutte, Pétrification, Clepsydre, Espace-temps.

#### Offensif · T1 burst à 13 PA (Ocre actif) ⚔ coup d'arme

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Permutation | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 13→11 | M, X |
| 2 | Marche (1 PM) | (-1,0) |  | (-1,0) | (0,0) | 11→11 |  |
| 3 | Compte-goutte | M | 1 échange ; +2 PA | (-2,0) | (-1,0) | 11→10 | M, X |
| 4 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-2,0) | (-1,0) | 10→7 | M, X |
| 5 | Gelure | M | 1 échange ; +2 PA | (-1,0) | (-2,0) | 7→7 | M, X |
| 6 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 7→4 | M, X |
| 7 | Ralentissement | M | +1 PA | (-1,0) | (-2,0) | 4→3 | M, X |
| 8 | Ralentissement | M | +1 PA | (-1,0) | (-2,0) | 3→2 | M, X |
| 9 | Gelure | M |  | (-1,0) | (-2,0) | 2→0 | M, X |

Total : **Offensif ≈ 4 707**, 0 PA restants. Statut : **simulé**.

#### Offensif · T1 burst à 12 PA (Ocre inactif) ⚔ coup d'arme

Départ : X (0,0), M (-1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 12→9 | — |
| 2 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 9→6 | — |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 6→6 | M, X |
| 4 | Marche (2 PM) | (-3,0) |  | (-3,0) | (0,0) | 6→6 |  |
| 5 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (-3,0) | 6→5 | M, X |
| 6 | Permutation | M | 1 échange ; +2 PA | (-3,0) | (-1,0) | 5→3 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (-1,0) | (-3,0) | 3→3 | M, X |
| 8 | Ralentissement | M | +1 PA | (-1,0) | (-3,0) | 3→2 | M, X |
| 9 | Ralentissement | M | +1 PA | (-1,0) | (-3,0) | 2→1 | M, X |

Total : **Offensif ≈ 4 269**, 1 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Permutation | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 22→20 | M, X |
| 2 | Marche (1 PM) | (-1,0) |  | (-1,0) | (0,0) | 20→20 |  |
| 3 | Compte-goutte | M | 1 échange ; +2 PA | (-2,0) | (-1,0) | 20→19 | M, X |
| 4 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-2,0) | (-1,0) | 19→16 | M, X |
| 5 | Gelure | M | 1 échange ; +2 PA | (-1,0) | (-2,0) | 16→16 | M, X |
| 6 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 16→13 | M, X |
| 7 | Ralentissement | M | +1 PA | (-1,0) | (-2,0) | 13→12 | M, X |
| 8 | Ralentissement | M | +1 PA | (-1,0) | (-2,0) | 12→11 | M, X |
| 9 | Pétrification | M |  | (-1,0) | (-2,0) | 11→7 | X |
| 10 | Pétrification | M | +1 PA | (-1,0) | (-2,0) | 7→4 | X |
| 11 | Clepsydre | M |  | (-1,0) | (-2,0) | 4→0 | X |

Total : **Offensif ≈ 6 635**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Permutation | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 23→21 | M, X |
| 2 | Marche (1 PM) | (-1,0) |  | (-1,0) | (0,0) | 21→21 |  |
| 3 | Compte-goutte | M | 1 échange ; +2 PA | (-2,0) | (-1,0) | 21→20 | M, X |
| 4 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-2,0) | (-1,0) | 20→17 | M, X |
| 5 | Gelure | M | 1 échange ; +2 PA | (-1,0) | (-2,0) | 17→17 | M, X |
| 6 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 17→14 | M, X |
| 7 | Ralentissement | M | +1 PA | (-1,0) | (-2,0) | 14→13 | M, X |
| 8 | Ralentissement | M | +1 PA | (-1,0) | (-2,0) | 13→12 | M, X |
| 9 | Pétrification | M |  | (-1,0) | (-2,0) | 12→8 | X |
| 10 | Pétrification | M | +1 PA | (-1,0) | (-2,0) | 8→5 | X |
| 11 | Compte-goutte | M | 1 échange | (-2,0) | (-1,0) | 5→2 | M, X |
| 12 | Gelure | M | 1 échange | (-1,0) | (-2,0) | 2→0 | M, X |

Total : **Offensif ≈ 6 785**, 0 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T1 à 12 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (1,0) | (0,0) | 12→12 | M, X |
| 2 | Espace-temps | M |  | (1,0) | (0,0) | 12→10 | M, X |
| 3 | Coup d'arme (Tonfas de Barbéryl) | M | Espace-temps × 2 (une fois par ligne de l'arme) : X 1,0, M 0,0 ; mêlée, cible à 1 case(s) (PO 1-1) ; +2 PA | (1,0) | (0,0) | 10→9 | M, X |
| 4 | Coup d'arme (Tonfas de Barbéryl) | M | Espace-temps × 2 (une fois par ligne de l'arme) : X 1,0, M 0,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (1,0) | (0,0) | 9→6 | M, X |
| 5 | Compte-goutte | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +2 PA | (0,0) | (2,0) | 6→5 | M, X |
| 6 | Permutation | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 5→3 | M, X |
| 7 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 3→3 | M, X |
| 8 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 3→2 | M, X |
| 9 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 2→1 | M, X |

Total : **Offensif ≈ 4 269**, 1 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (1,0) | 22→19 | X |
| 2 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (1,0) | 19→16 | X |
| 3 | Espace-temps | M |  | (0,0) | (1,0) | 16→14 | X |
| 4 | Clepsydre | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 14→10 | X |
| 5 | Permutation | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 10→10 | M, X |
| 6 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 10→10 | M, X |
| 7 | Compte-goutte | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +2 PA | (0,0) | (2,0) | 10→9 | M, X |
| 8 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +1 PA | (0,0) | (2,0) | 9→8 | M, X |
| 9 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +1 PA | (0,0) | (2,0) | 8→7 | M, X |
| 10 | Pétrification | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 7→3 | X |
| 11 | Pétrification | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +1 PA | (0,0) | (2,0) | 3→0 | X |

Total : **Offensif ≈ 6 611**, 0 PA restants. Statut : **simulé**.

### Stuff Équilibré

| Emplacement | Objet |
|---|---|
| Coiffe | Grelots de Barbéryl |
| Amulette | Amulette Rangleur |
| Anneau | Bague Nostik |
| Anneau | Pikano |
| Ceinture | Subligar de Barbéryl |
| Bottes | Pikottes |
| Cape | Cape Matelassée |
| Arme | Tonfas de Barbéryl |
| Bouclier | Sept ans de malheur |
| Familier / montilier | Kokulte |
| Dofus | Dofus Ocre |
| Dofus | Dofus Turquoise |
| Dofus | Joueur majeur |
| Dofus | Ravageur Eau majeur |
| Dofus | Voyageur |
| Dofus | Puissant majeur |

Panoplies : Panoplie de Barbéryl 3, Panoplie Superstitieuse 3, Pikoplie 2. Points : **397 Chance**. 12 PA / 5 PM, **3 645 PV**, PO +2. Résistances % : Terre 20, Feu 13, Eau 27, Air 27, Neutre 18 (moyenne 21 %, minimum 13 %).
Stats : Force 170, Intelligence 200, Chance 1 042, Agilité 245, Puissance 145 ; Do Terre 42, Feu 34, Eau 134, Air 44, Neutre 42 ; 76 % de crit, 100 Do crit, +0 % aux sorts.

Coup d'arme (Tonfas de Barbéryl) : 3 PA, PO 1-1, 2 fois par tour, 15 % de crit (+5 en critique) ; 9 à 12 Eau, 7 à 10 vol Eau.

Variantes du stuff Équilibré : Astrolabe, Permutation, Gelure, Ralentissement, Compte-goutte, Pétrification, Clepsydre, Espace-temps.

#### Équilibré · T1 burst à 13 PA (Ocre actif) ⚔ coup d'arme

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Permutation | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 13→11 | M, X |
| 2 | Marche (1 PM) | (-1,0) |  | (-1,0) | (0,0) | 11→11 |  |
| 3 | Compte-goutte | M | 1 échange ; +2 PA | (-2,0) | (-1,0) | 11→10 | M, X |
| 4 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-2,0) | (-1,0) | 10→7 | M, X |
| 5 | Gelure | M | 1 échange ; +2 PA | (-1,0) | (-2,0) | 7→7 | M, X |
| 6 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 7→4 | M, X |
| 7 | Ralentissement | M | +1 PA | (-1,0) | (-2,0) | 4→3 | M, X |
| 8 | Ralentissement | M | +1 PA | (-1,0) | (-2,0) | 3→2 | M, X |
| 9 | Gelure | M |  | (-1,0) | (-2,0) | 2→0 | M, X |

Total : **Équilibré ≈ 4 510**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T1 burst à 12 PA (Ocre inactif) ⚔ coup d'arme

Départ : X (0,0), M (-1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 12→9 | — |
| 2 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (-1,0) | 9→6 | — |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 6→6 | M, X |
| 4 | Marche (2 PM) | (-3,0) |  | (-3,0) | (0,0) | 6→6 |  |
| 5 | Compte-goutte | M | 1 échange ; +2 PA | (-1,0) | (-3,0) | 6→5 | M, X |
| 6 | Permutation | M | 1 échange ; +2 PA | (-3,0) | (-1,0) | 5→3 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (-1,0) | (-3,0) | 3→3 | M, X |
| 8 | Ralentissement | M | +1 PA | (-1,0) | (-3,0) | 3→2 | M, X |
| 9 | Ralentissement | M | +1 PA | (-1,0) | (-3,0) | 2→1 | M, X |

Total : **Équilibré ≈ 4 087**, 1 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Permutation | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 22→20 | M, X |
| 2 | Marche (1 PM) | (-1,0) |  | (-1,0) | (0,0) | 20→20 |  |
| 3 | Compte-goutte | M | 1 échange ; +2 PA | (-2,0) | (-1,0) | 20→19 | M, X |
| 4 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-2,0) | (-1,0) | 19→16 | M, X |
| 5 | Gelure | M | 1 échange ; +2 PA | (-1,0) | (-2,0) | 16→16 | M, X |
| 6 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 16→13 | M, X |
| 7 | Ralentissement | M | +1 PA | (-1,0) | (-2,0) | 13→12 | M, X |
| 8 | Ralentissement | M | +1 PA | (-1,0) | (-2,0) | 12→11 | M, X |
| 9 | Pétrification | M |  | (-1,0) | (-2,0) | 11→7 | X |
| 10 | Pétrification | M | +1 PA | (-1,0) | (-2,0) | 7→4 | X |
| 11 | Clepsydre | M |  | (-1,0) | (-2,0) | 4→0 | X |

Total : **Équilibré ≈ 6 313**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Permutation | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 23→21 | M, X |
| 2 | Marche (1 PM) | (-1,0) |  | (-1,0) | (0,0) | 21→21 |  |
| 3 | Compte-goutte | M | 1 échange ; +2 PA | (-2,0) | (-1,0) | 21→20 | M, X |
| 4 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-2,0) | (-1,0) | 20→17 | M, X |
| 5 | Gelure | M | 1 échange ; +2 PA | (-1,0) | (-2,0) | 17→17 | M, X |
| 6 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 17→14 | M, X |
| 7 | Ralentissement | M | +1 PA | (-1,0) | (-2,0) | 14→13 | M, X |
| 8 | Ralentissement | M | +1 PA | (-1,0) | (-2,0) | 13→12 | M, X |
| 9 | Pétrification | M |  | (-1,0) | (-2,0) | 12→8 | X |
| 10 | Pétrification | M | +1 PA | (-1,0) | (-2,0) | 8→5 | X |
| 11 | Compte-goutte | M | 1 échange | (-2,0) | (-1,0) | 5→2 | M, X |
| 12 | Gelure | M | 1 échange | (-1,0) | (-2,0) | 2→0 | M, X |

Total : **Équilibré ≈ 6 474**, 0 PA restants. Statut : **simulé**.

#### Équilibré · Corps à corps, T1 à 12 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (1,0) | (0,0) | 12→12 | M, X |
| 2 | Espace-temps | M |  | (1,0) | (0,0) | 12→10 | M, X |
| 3 | Coup d'arme (Tonfas de Barbéryl) | M | Espace-temps × 2 (une fois par ligne de l'arme) : X 1,0, M 0,0 ; mêlée, cible à 1 case(s) (PO 1-1) ; +2 PA | (1,0) | (0,0) | 10→9 | M, X |
| 4 | Coup d'arme (Tonfas de Barbéryl) | M | Espace-temps × 2 (une fois par ligne de l'arme) : X 1,0, M 0,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (1,0) | (0,0) | 9→6 | M, X |
| 5 | Compte-goutte | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +2 PA | (0,0) | (2,0) | 6→5 | M, X |
| 6 | Permutation | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 5→3 | M, X |
| 7 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 3→3 | M, X |
| 8 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 3→2 | M, X |
| 9 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 2→1 | M, X |

Total : **Équilibré ≈ 4 087**, 1 PA restants. Statut : **simulé**.

#### Équilibré · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (1,0) | 22→19 | X |
| 2 | Coup d'arme (Tonfas de Barbéryl) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (1,0) | 19→16 | X |
| 3 | Espace-temps | M |  | (0,0) | (1,0) | 16→14 | X |
| 4 | Clepsydre | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 14→10 | X |
| 5 | Permutation | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 10→10 | M, X |
| 6 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 10→10 | M, X |
| 7 | Compte-goutte | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +2 PA | (0,0) | (2,0) | 10→9 | M, X |
| 8 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +1 PA | (0,0) | (2,0) | 9→8 | M, X |
| 9 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +1 PA | (0,0) | (2,0) | 8→7 | M, X |
| 10 | Pétrification | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 7→3 | X |
| 11 | Pétrification | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) ; +1 PA | (0,0) | (2,0) | 3→0 | X |

Total : **Équilibré ≈ 6 290**, 0 PA restants. Statut : **simulé**.

## Air

Éléments : Air. Calculé le 29/11/2026, statut : **simulé**.

Recalcul de l'Offensif avec le coup d'arme (19/11/2026) : ancien Offensif 5 056 (Katana de Spiritueur) ; armes essayées : Marteau des Anciens Steamers, Marteau du Glouragan, Épée Loponèze, Hachoirs de Viandargh, Katana de Spiritueur ; 1 tour(s) stuff ↔ combos ; dernière optimisation : 3 passe(s), 48 essais ; meilleur retrouvé 3 fois au hasard ; convergé ; jeu de combos retenu : Katana de Spiritueur (faisceau 4000).

### Stuff Offensif

| Emplacement | Objet |
|---|---|
| Coiffe | Coiffe de Padgref |
| Amulette | Amulette Rangleur |
| Anneau | Bague Nostik |
| Anneau | Anneau de Padgref |
| Ceinture | Ceinture Bine |
| Bottes | Geta de Padgref |
| Cape | Cape Peupret |
| Arme | Katana de Spiritueur |
| Bouclier | Sept ans de malheur |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Dofus Turquoise |
| Dofus | Acrobate majeur |
| Dofus | Dofus Pourpre |
| Dofus | Puissant majeur |
| Dofus | Equilibriste majeur |

Panoplies : Panoplie de Padgref 3, Panoplie Superstitieuse 3, Panoplie du frigostien approximatif 2. Points : **397 Agilité**. 12 PA / 6 PM, **2 745 PV**, PO +2. Résistances % : Terre 22, Feu 7, Eau 15, Air 13, Neutre 19 (moyenne 15,2 %, minimum 7 %).
Stats : Force 210, Intelligence 520, Chance 250, Agilité 1 097, Puissance 290 ; Do Terre 27, Feu 86, Eau 56, Air 86, Neutre 27 ; 80 % de crit, 122 Do crit, +0 % aux sorts.

Coup d'arme (Katana de Spiritueur) : 4 PA, PO 1-1, 1 fois par tour, 20 % de crit (+7 en critique) ; 10 à 16 Terre, 10 à 16 Feu, 10 à 16 Air.

Variantes du stuff Offensif : Souvenir, Flétrissement, Gelure, Ralentissement, Engrenage, Distorsion, Dessèchement, Gousset, Pendule, Espace-temps.

#### Offensif · T1 burst à 13 PA (Ocre actif)

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (-2,0) | 13→11 | — |
| 2 | Engrenage | (-1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +4 PA | (-2,0) | (0,0) | 11→12 | M, X |
| 3 | Distorsion | (-1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 12→10 | M, X |
| 4 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 10→10 | M, X |
| 5 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 10→7 | M, X |
| 6 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 7→4 | M, X |
| 7 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 4→4 | M, X |
| 8 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +1 PA | (-2,0) | (0,0) | 4→3 | M, X |
| 9 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +1 PA | (-2,0) | (0,0) | 3→2 | M, X |
| 10 | Gousset | M | Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (0,0) ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 2→0 | M, X |

Total : **Offensif ≈ 4 203**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 727 dégâts Air (Offensif) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

#### Offensif · T1 burst à 12 PA (Ocre inactif)

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (-2,0) | 12→10 | — |
| 2 | Engrenage | (-1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +4 PA | (-2,0) | (0,0) | 10→11 | M, X |
| 3 | Distorsion | (-1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 11→9 | M, X |
| 4 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 9→9 | M, X |
| 5 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 9→6 | M, X |
| 6 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 6→3 | M, X |
| 7 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 3→3 | M, X |
| 8 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +1 PA | (-2,0) | (0,0) | 3→2 | M, X |
| 9 | Gousset | M | Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (0,0) ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 2→0 | M, X |

Total : **Offensif ≈ 3 903**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 727 dégâts Air (Offensif) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

#### Offensif · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (-2,0) | 22→20 | X |
| 2 | Engrenage | (-1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +4 PA | (-2,0) | (0,0) | 20→21 | M, X |
| 3 | Distorsion | (-1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 21→19 | M, X |
| 4 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 19→19 | M, X |
| 5 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 19→16 | M, X |
| 6 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 16→13 | M, X |
| 7 | Pendule | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 13→9 | M, X |
| 8 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 9→9 | M, X |
| 9 | Dessèchement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 9→5 | M, X |
| 10 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +1 PA | (-2,0) | (0,0) | 5→4 | M, X |
| 11 | Marche (1 PM) | (-1,0) |  | (-1,0) | (0,0) | 4→4 |  |
| 12 | Coup d'arme (Katana de Spiritueur) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X -2,0, M -1,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (-2,0) | (-1,0) | 4→0 | M, X |

Total : **Offensif ≈ 6 399**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 23 PA

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (-2,0) | 23→21 | X |
| 2 | Engrenage | (-1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +4 PA | (-2,0) | (0,0) | 21→22 | M, X |
| 3 | Distorsion | (-1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 22→20 | M, X |
| 4 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 20→20 | M, X |
| 5 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 20→17 | M, X |
| 6 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 17→14 | M, X |
| 7 | Pendule | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 14→10 | M, X |
| 8 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 10→10 | M, X |
| 9 | Dessèchement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 10→6 | M, X |
| 10 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +1 PA | (-2,0) | (0,0) | 6→5 | M, X |
| 11 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +1 PA | (-2,0) | (0,0) | 5→4 | M, X |
| 12 | Gousset | M | Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (0,0) ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 4→2 | M, X |
| 13 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 2→0 | M, X |

Total : **Offensif ≈ 6 328**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 727 dégâts Air (Offensif) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

#### Offensif · Corps à corps, T1 à 12 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 10→7 | — |
| 3 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 7→8 | M, X |
| 4 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 8→8 | M, X |
| 5 | Distorsion | (1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 8→6 | M, X |
| 6 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 7 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 6→5 | M, X |
| 8 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 5→4 | M, X |
| 9 | Marche (1 PM) | (1,0) |  | (1,0) | (0,0) | 4→4 |  |
| 10 | Coup d'arme (Katana de Spiritueur) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 2,0, M 1,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (2,0) | (1,0) | 4→0 | M, X |

Total : **Offensif ≈ 4 199**, 0 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 22→20 | X |
| 2 | Coup d'arme (Katana de Spiritueur) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 2,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (2,0) | 20→16 | X |
| 3 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 16→17 | M, X |
| 4 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 17→17 | M, X |
| 5 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 17→17 | M, X |
| 6 | Pendule | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 17→13 | M, X |
| 7 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 13→10 | M, X |
| 8 | Distorsion | (1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 10→8 | M, X |
| 9 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 8→5 | M, X |
| 10 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 5→4 | M, X |
| 11 | Gousset | M | Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (0,0) ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 4→2 | M, X |
| 12 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 2→0 | M, X |

Total : **Offensif ≈ 6 417**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 727 dégâts Air (Offensif) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

### Stuff Équilibré

| Emplacement | Objet |
|---|---|
| Coiffe | Bonnet Vicieux |
| Amulette | Amulette Rangleur |
| Anneau | Bague Nostik |
| Anneau | Anneau Vicieux |
| Ceinture | Ceinture d'Ogivol |
| Bottes | Bottes Vicieuses |
| Cape | Cape d'Ogivol |
| Arme | L'Épée Nice |
| Bouclier | Sept ans de malheur |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Dofus Turquoise |
| Dofus | Equilibriste majeur |
| Dofus | Acrobate majeur |
| Dofus | Voyageur |
| Dofus | Dofus Pourpre |

Panoplies : Panoplie Vicieuse 3, Panoplie Superstitieuse 3, Panoplie d'Ogivol 2. Points : **397 Agilité**. 12 PA / 6 PM, **3 545 PV**, PO +4. Résistances % : Terre 29, Feu 23, Eau 23, Air 23, Neutre 5 (moyenne 20,6 %, minimum 5 %).
Stats : Force 385, Intelligence 200, Chance 340, Agilité 1 147, Puissance 170 ; Do Terre 47, Feu 34, Eau 62, Air 100, Neutre 47 ; 77 % de crit, 88 Do crit, +0 % aux sorts.

Coup d'arme (L'Épée Nice) : 3 PA, PO 1-1, 2 fois par tour, 5 % de crit (+5 en critique) ; 16 à 30 Neutre.

Variantes du stuff Équilibré : Astrolabe, Souvenir, Flétrissement, Gelure, Ralentissement, Engrenage, Distorsion, Dessèchement, Gousset, Pendule, Espace-temps.

#### Équilibré · T1 burst à 13 PA (Ocre actif)

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (-2,0) | 13→11 | — |
| 2 | Engrenage | (-1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +4 PA | (-2,0) | (0,0) | 11→12 | M, X |
| 3 | Distorsion | (-1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 12→10 | M, X |
| 4 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 10→10 | M, X |
| 5 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 10→7 | M, X |
| 6 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 7→4 | M, X |
| 7 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 4→4 | M, X |
| 8 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +1 PA | (-2,0) | (0,0) | 4→3 | M, X |
| 9 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +1 PA | (-2,0) | (0,0) | 3→2 | M, X |
| 10 | Gousset | M | Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (0,0) ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 2→0 | M, X |

Total : **Équilibré ≈ 3 897**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 681 dégâts Air (Équilibré) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

#### Équilibré · T1 burst à 12 PA (Ocre inactif)

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (-2,0) | 12→10 | — |
| 2 | Engrenage | (-1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +4 PA | (-2,0) | (0,0) | 10→11 | M, X |
| 3 | Distorsion | (-1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 11→9 | M, X |
| 4 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 9→9 | M, X |
| 5 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 9→6 | M, X |
| 6 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 6→3 | M, X |
| 7 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 3→3 | M, X |
| 8 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +1 PA | (-2,0) | (0,0) | 3→2 | M, X |
| 9 | Gousset | M | Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (0,0) ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 2→0 | M, X |

Total : **Équilibré ≈ 3 632**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 681 dégâts Air (Équilibré) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

#### Équilibré · T2 burst à 22 PA

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (-2,0) | 22→20 | X |
| 2 | Engrenage | (-1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +4 PA | (-2,0) | (0,0) | 20→21 | M, X |
| 3 | Distorsion | (-1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 21→19 | M, X |
| 4 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 19→19 | M, X |
| 5 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 19→16 | M, X |
| 6 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 16→13 | M, X |
| 7 | Pendule | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 13→9 | M, X |
| 8 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 9→9 | M, X |
| 9 | Dessèchement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 9→5 | M, X |
| 10 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +1 PA | (-2,0) | (0,0) | 5→4 | M, X |
| 11 | Gousset | M | Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (0,0) ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 4→2 | M, X |
| 12 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 2→0 | M, X |

Total : **Équilibré ≈ 5 605**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 681 dégâts Air (Équilibré) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

#### Équilibré · T2 burst à 23 PA

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (-2,0) | 23→21 | X |
| 2 | Engrenage | (-1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +4 PA | (-2,0) | (0,0) | 21→22 | M, X |
| 3 | Distorsion | (-1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 22→20 | M, X |
| 4 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 20→20 | M, X |
| 5 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 20→17 | M, X |
| 6 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 17→14 | M, X |
| 7 | Pendule | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 14→10 | M, X |
| 8 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +2 PA | (-2,0) | (0,0) | 10→10 | M, X |
| 9 | Dessèchement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 10→6 | M, X |
| 10 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +1 PA | (-2,0) | (0,0) | 6→5 | M, X |
| 11 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) ; +1 PA | (-2,0) | (0,0) | 5→4 | M, X |
| 12 | Gousset | M | Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (0,0) ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 4→2 | M, X |
| 13 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X -2,0, M 0,0) | (-2,0) | (0,0) | 2→0 | M, X |

Total : **Équilibré ≈ 5 876**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 681 dégâts Air (Équilibré) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

#### Équilibré · Corps à corps, T1 à 12 PA

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (1,0) | (0,0) | 12→12 | M, X |
| 2 | Espace-temps | M |  | (1,0) | (0,0) | 12→10 | M, X |
| 3 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 1,0, M 2,0) ; +2 PA | (1,0) | (2,0) | 10→10 | M, X |
| 4 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 10→7 | M, X |
| 5 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 7→8 | M, X |
| 6 | Distorsion | (1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 8→6 | M, X |
| 7 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 6→3 | M, X |
| 8 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 3→3 | M, X |
| 9 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 3→2 | M, X |
| 10 | Gousset | M | Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (0,0) ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 2→0 | M, X |

Total : **Équilibré ≈ 3 631**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 681 dégâts Air (Équilibré) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

#### Équilibré · Corps à corps, T2 à 22 PA

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 22→20 | X |
| 2 | Pendule | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 20→16 | X |
| 3 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 16→17 | M, X |
| 4 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 17→17 | M, X |
| 5 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 17→14 | M, X |
| 6 | Distorsion | (1,-1) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 14→12 | M, X |
| 7 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 12→12 | M, X |
| 8 | Dessèchement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 12→8 | M, X |
| 9 | Flétrissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 8→5 | M, X |
| 10 | Ralentissement | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +1 PA | (2,0) | (0,0) | 5→4 | M, X |
| 11 | Gousset | M | Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (0,0) ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 4→2 | M, X |
| 12 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 2→0 | M, X |

Total : **Équilibré ≈ 5 607**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 681 dégâts Air (Équilibré) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

## Multi (4 éléments)

Éléments : Terre, Feu, Eau, Air. Calculé le 29/11/2026, statut : **simulé**.

Recalcul de l'Offensif avec le coup d'arme (19/11/2026) : ancien Offensif 4 920 (Katana de Spiritueur) ; armes essayées : Marteau du Glouragan, Az'tech, Masse Ossiale, Pelle Vice, Katana de Spiritueur ; 2 tour(s) stuff ↔ combos ; dernière optimisation : 3 passe(s), 48 essais ; meilleur retrouvé 10 fois au hasard ; convergé ; jeu de combos retenu : tour 1 : Katana de Spiritueur (faisceau 12000).

### Stuff Offensif

| Emplacement | Objet |
|---|---|
| Coiffe | Coiffe de Padgref |
| Amulette | Amulette Rangleur |
| Anneau | Bague Nostik |
| Anneau | Anneau de Padgref |
| Ceinture | Ceinture Bine |
| Bottes | Geta de Padgref |
| Cape | Cape Peupret |
| Arme | Katana de Spiritueur |
| Bouclier | Sept ans de malheur |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Dofus Turquoise |
| Dofus | Dofus Pourpre |
| Dofus | Puissant majeur |
| Dofus | Joueur majeur |
| Dofus | Ravageur Eau majeur |

Panoplies : Panoplie de Padgref 3, Panoplie Superstitieuse 3, Panoplie du frigostien approximatif 2. Points : **325 Force / 90 Intelligence / 105 Chance / 90 Agilité**. 12 PA / 6 PM, **2 945 PV**, PO +2. Résistances % : Terre 22, Feu 7, Eau 15, Air 13, Neutre 19 (moyenne 15,2 %, minimum 7 %).
Stats : Force 535, Intelligence 610, Chance 415, Agilité 610, Puissance 290 ; Do Terre 27, Feu 86, Eau 68, Air 86, Neutre 27 ; 86 % de crit, 122 Do crit, +0 % aux sorts. Équilibre T/F/E/A : 20 % d'écart (maximum 20 %).

Coup d'arme (Katana de Spiritueur) : 4 PA, PO 1-1, 1 fois par tour, 20 % de crit (+7 en critique) ; 10 à 16 Terre, 10 à 16 Feu, 10 à 16 Air.

Variantes du stuff Offensif : Astrolabe, Perturbation, Souvenir, Aiguille, Réfraction, Gelure, Sablier de Xélor, Engrenage, Sables du Temps, Rayon Obscur, Gousset, Espace-temps.

#### Offensif · T1 burst à 13 PA (Ocre actif) ⚔ coup d'arme

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 13→12 | M, X |
| 2 | Sablier de Xélor | M |  | (-2,0) | (0,0) | 12→10 | M, X |
| 3 | Réfraction | M |  | (-2,0) | (0,0) | 10→8 | X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 8→8 | M, X |
| 5 | Réfraction | M | Sablier explose | (0,0) | (-2,0) | 8→6 | X |
| 6 | Sables du Temps | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 6→4 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 4→4 | M, X |
| 8 | Marche (1 PM) | (-1,0) |  | (-1,0) | (-2,0) | 4→4 |  |
| 9 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 4→0 | M, X |

Total : **Offensif ≈ 4 603**, 0 PA restants. Statut : **simulé**.

#### Offensif · T1 burst à 12 PA (Ocre inactif) ⚔ coup d'arme

Départ : X (0,0), M (-1,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Astrolabe | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 12→12 | M, X |
| 2 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 12→12 | M, X |
| 3 | Sables du Temps | M | 1 échange ; +2 PA | (-1,0) | (0,0) | 12→10 | M, X |
| 4 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (0,0) | 10→6 | M, X |
| 5 | Sablier de Xélor | M |  | (-1,0) | (0,0) | 6→4 | M, X |
| 6 | Réfraction | M |  | (-1,0) | (0,0) | 4→2 | X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-1,0) | 2→2 | M, X |
| 8 | Réfraction | M | Sablier explose | (0,0) | (-1,0) | 2→0 | X |

Total : **Offensif ≈ 4 131**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 22→21 | M, X |
| 2 | Sablier de Xélor | M |  | (-2,0) | (0,0) | 21→19 | M, X |
| 3 | Rayon Obscur | M |  | (-2,0) | (0,0) | 19→15 | X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 15→15 | M, X |
| 5 | Réfraction | M | Sablier explose | (0,0) | (-2,0) | 15→13 | X |
| 6 | Sables du Temps | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 13→11 | M, X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 11→11 | M, X |
| 8 | Marche (1 PM) | (-1,0) |  | (-1,0) | (-2,0) | 11→11 |  |
| 9 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 11→7 | M, X |
| 10 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-1,0) | (-2,0) | 7→5 | M, X |
| 11 | Réfraction | M | Aiguille | (-1,0) | (-2,0) | 5→3 | X |
| 12 | Perturbation | M |  | (-1,0) | (0,0) | 3→0 | X |

Total : **Offensif ≈ 6 500**, 0 PA restants. Statut : **simulé**.

#### Offensif · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 23→22 | M, X |
| 2 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 22→22 | M, X |
| 3 | Sablier de Xélor | M |  | (0,0) | (-2,0) | 22→20 | M, X |
| 4 | Rayon Obscur | M |  | (0,0) | (-2,0) | 20→16 | X |
| 5 | Sables du Temps | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 16→14 | M, X |
| 6 | Gousset | M | Sablier explose ; Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (0,0) | (-2,0) | (0,0) | 14→12 | X |
| 7 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 12→12 | M, X |
| 8 | Marche (1 PM) | (-1,0) |  | (-1,0) | (-2,0) | 12→12 |  |
| 9 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 12→8 | M, X |
| 10 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-1,0) | (-2,0) | 8→6 | M, X |
| 11 | Réfraction | M | Aiguille | (-1,0) | (-2,0) | 6→4 | X |
| 12 | Réfraction | M |  | (-1,0) | (-2,0) | 4→2 | X |
| 13 | Souvenir | M |  | (-1,0) | (-2,0) | 2→0 | X |

Total : **Offensif ≈ 6 716**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 562 dégâts Air (Offensif) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

#### Offensif · Corps à corps, T1 à 12 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Coup d'arme (Katana de Spiritueur) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 2,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (2,0) | 10→6 | — |
| 3 | Astrolabe | M | 1 échange ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 4 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 6→6 | M, X |
| 5 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 6 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 6→6 | M, X |
| 7 | Sablier de Xélor | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 6→4 | M, X |
| 8 | Réfraction | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 4→2 | M, X |
| 9 | Réfraction | M | Sablier explose ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 2→0 | M, X |

Total : **Offensif ≈ 4 118**, 0 PA restants. Statut : **simulé**.

#### Offensif · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (1,0) | 22→18 | X |
| 2 | Sablier de Xélor | M |  | (0,0) | (1,0) | 18→16 | X |
| 3 | Espace-temps | M |  | (0,0) | (1,0) | 16→14 | X |
| 4 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 14→12 | X |
| 5 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 12→13 | M, X |
| 6 | Rayon Obscur | M | Aiguille ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 13→9 | M, X |
| 7 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 9→7 | M, X |
| 8 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 7→7 | M, X |
| 9 | Réfraction | M | Sablier explose ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 7→5 | M, X |
| 10 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 5→5 | M, X |
| 11 | Réfraction | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 5→3 | M, X |
| 12 | Perturbation | M | Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 3→0 | M, X |

Total : **Offensif ≈ 6 464**, 0 PA restants. Statut : **simulé**.

### Stuff Équilibré

| Emplacement | Objet |
|---|---|
| Coiffe | Le Kim |
| Amulette | Kralamansion |
| Anneau | Kralano |
| Anneau | Annolamour |
| Ceinture | Zarbaudrier |
| Bottes | Sandales Circulaires du Kimbo |
| Cape | Fût d'Aspiratueur |
| Arme | Katana de Spiritueur |
| Bouclier | Zarbouclier |
| Familier / montilier | Sakochère |
| Dofus | Dofus Ocre |
| Dofus | Turbulent |
| Dofus | Dofus Turquoise |
| Dofus | Dofus Pourpre |
| Dofus | Savant majeur |
| Dofus | Puissant majeur |

Panoplies : Panoplie du Kimbo 2, Panoplie Ventouse 3, Zarbinoplie 2, Panoplie des Spiritueurs 2. Points : **155 Force / 235 Intelligence / 75 Chance / 200 Agilité**. 12 PA / 6 PM, **3 845 PV**, PO +1. Résistances % : Terre 24, Feu 19, Eau 19, Air 24, Neutre 14 (moyenne 20 %, minimum 14 %).
Stats : Force 665, Intelligence 665, Chance 455, Agilité 570, Puissance 270 ; Do Terre 95, Feu 95, Eau 81, Air 95, Neutre 95 ; 64 % de crit, 80 Do crit, +0 % aux sorts. Équilibre T/F/E/A : 19 % d'écart (maximum 20 %).

Coup d'arme (Katana de Spiritueur) : 4 PA, PO 1-1, 1 fois par tour, 20 % de crit (+7 en critique) ; 10 à 16 Terre, 10 à 16 Feu, 10 à 16 Air.

Variantes du stuff Équilibré : Astrolabe, Souvenir, Aiguille, Régulateur, Gelure, Sablier de Xélor, Engrenage, Sables du Temps, Rayon Obscur, Gousset, Horloge, Espace-temps.

#### Équilibré · T1 burst à 13 PA (Ocre actif) ⚔ coup d'arme

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 13→12 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-2,0) | (0,0) | 12→10 | M, X |
| 3 | Horloge | M | Aiguille | (-2,0) | (0,0) | 10→6 | X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 6→6 | M, X |
| 5 | Sables du Temps | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 6→4 | M, X |
| 6 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 4→4 | M, X |
| 7 | Marche (1 PM) | (-1,0) |  | (-1,0) | (-2,0) | 4→4 |  |
| 8 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 4→0 | M, X |

Total : **Équilibré ≈ 3 953**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T1 burst à 12 PA (Ocre inactif) ⚔ coup d'arme

Départ : X (0,0), M (-2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 12→11 | M, X |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-2,0) | (0,0) | 11→9 | M, X |
| 3 | Régulateur | M | Aiguille | (-2,0) | (0,0) | 9→6 | X |
| 4 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 6→6 | M, X |
| 5 | Sables du Temps | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 6→4 | M, X |
| 6 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 4→4 | M, X |
| 7 | Marche (1 PM) | (-1,0) |  | (-1,0) | (-2,0) | 4→4 |  |
| 8 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 4→0 | M, X |

Total : **Équilibré ≈ 3 724**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 22→21 | M, X |
| 2 | Sablier de Xélor | M |  | (-2,0) | (0,0) | 21→19 | M, X |
| 3 | Horloge | M |  | (-2,0) | (0,0) | 19→15 | X |
| 4 | Sables du Temps | M | 2 échanges ; +2 PA | (-2,0) | (0,0) | 15→13 | M, X |
| 5 | Horloge | M | Sablier explose | (-2,0) | (0,0) | 13→9 | X |
| 6 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 9→9 | M, X |
| 7 | Marche (1 PM) | (-1,0) |  | (-1,0) | (-2,0) | 9→9 |  |
| 8 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 9→5 | M, X |
| 9 | Astrolabe | M | 1 échange ; +2 PA | (-2,0) | (-1,0) | 5→5 | M, X |
| 10 | Gelure | M | 1 échange ; +2 PA | (-1,0) | (-2,0) | 5→5 | M, X |
| 11 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-1,0) | (-2,0) | 5→3 | M, X |
| 12 | Régulateur | M | Aiguille | (-1,0) | (-2,0) | 3→0 | X |

Total : **Équilibré ≈ 5 949**, 0 PA restants. Statut : **simulé**.

#### Équilibré · T2 burst à 23 PA ⚔ coup d'arme

Départ : X (0,0), M (-2,0), X en Téléfrag (set-up).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Engrenage | (-1,0) | 1 échange ; +2 PA | (-2,0) | (0,0) | 23→22 | M, X |
| 2 | Sablier de Xélor | M |  | (-2,0) | (0,0) | 22→20 | M, X |
| 3 | Horloge | M |  | (-2,0) | (0,0) | 20→16 | X |
| 4 | Gelure | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 16→16 | M, X |
| 5 | Rayon Obscur | M | Sablier explose | (0,0) | (-2,0) | 16→12 | X |
| 6 | Sables du Temps | M | 1 échange ; +2 PA | (-2,0) | (0,0) | 12→10 | M, X |
| 7 | Souvenir | M | 1 échange ; +2 PA | (0,0) | (-2,0) | 10→10 | M, X |
| 8 | Marche (1 PM) | (-1,0) |  | (-1,0) | (-2,0) | 10→10 |  |
| 9 | Coup d'arme (Katana de Spiritueur) | M | mêlée, cible à 1 case(s) (PO 1-1) | (-1,0) | (-2,0) | 10→6 | M, X |
| 10 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) | (-1,0) | (-2,0) | 6→4 | M, X |
| 11 | Horloge | M | Aiguille | (-1,0) | (-2,0) | 4→0 | X |

Total : **Équilibré ≈ 6 178**, 0 PA restants. Statut : **simulé**.

#### Équilibré · Corps à corps, T1 à 12 PA

Départ : X (0,0), M (1,0), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 12→10 | — |
| 2 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) ; Espace-temps : retour aux positions précédentes (X 0,0, M 2,0) | (0,0) | (2,0) | 10→8 | — |
| 3 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 8→9 | M, X |
| 4 | Sablier de Xélor | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 9→7 | M, X |
| 5 | Régulateur | M | Aiguille ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 7→4 | M, X |
| 6 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 4→4 | M, X |
| 7 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 4→2 | M, X |
| 8 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 2→2 | M, X |
| 9 | Gousset | M | Sablier explose ; Gousset : dégâts différés à la fin du prochain tour du Xélor, en cercle de 2 autour de (0,0) ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 2→0 | M, X |

Total : **Équilibré ≈ 3 689**, 0 PA restants. Statut : **simulé**.

⏳ En plus, hors du burst : Gousset ×1 : jusqu'à 481 dégâts Air (Équilibré) à la fin du prochain tour du Xélor, si le monstre est au centre de la zone (−10 % par case d'éloignement).

#### Équilibré · Corps à corps, T2 à 22 PA ⚔ coup d'arme

Départ : X (0,0), M (1,0), X en Téléfrag (set-up), position précédente de M en (2,0).

| # | Sort | Cible | Effet | X | M | PA | TF |
|---|---|---|---|---|---|---|---|
| 1 | Espace-temps | M |  | (0,0) | (1,0) | 22→20 | X |
| 2 | Coup d'arme (Katana de Spiritueur) | M | Espace-temps × 3 (une fois par ligne de l'arme) : X 0,0, M 2,0 ; mêlée, cible à 1 case(s) (PO 1-1) | (0,0) | (2,0) | 20→16 | X |
| 3 | Engrenage | (1,0) | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +4 PA | (2,0) | (0,0) | 16→17 | M, X |
| 4 | Aiguille | M | Aiguille : poison au début du tour du monstre (compté dans le burst) ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 17→15 | M, X |
| 5 | Sablier de Xélor | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 15→13 | M, X |
| 6 | Horloge | M | Aiguille ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 13→9 | M, X |
| 7 | Horloge | M | Sablier explose ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 9→5 | M, X |
| 8 | Sables du Temps | M | 2 échanges ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 5→3 | M, X |
| 9 | Souvenir | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 3→3 | M, X |
| 10 | Gelure | M | 1 échange ; Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) ; +2 PA | (2,0) | (0,0) | 3→3 | M, X |
| 11 | Régulateur | M | Espace-temps : retour aux positions précédentes (X 2,0, M 0,0) | (2,0) | (0,0) | 3→0 | M, X |

Total : **Équilibré ≈ 5 936**, 0 PA restants. Statut : **simulé**.

