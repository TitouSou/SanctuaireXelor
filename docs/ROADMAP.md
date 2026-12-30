# Feuille de route

Chaque étape se termine par une vérification avec le joueur avant de passer à la suivante.

## Étape 1 : fondations

1. Créer le dépôt GitHub et la structure (`data/`, `moteur/`, `build/`, `site/`). Activer GitHub Pages sur `site/` (ou via une GitHub Action).
2. Récupérer les données DofusDB avec `data/fetch_dofusdb.mjs` (voir `data/README.md`). Le joueur relit le résumé, puis on fige le jeu de données.
3. Porter le moteur depuis `sim/` (Python) en JS/TS, ou garder Python pour le build : à décider avec le joueur.
4. **Tests de non-régression** : retrouver tous les chiffres de `docs/RESULTATS_REFERENCE.md`.

État (13/11/2026) : **terminée**. Dépôt https://github.com/TitouSou/SanctuaireXelor, site publié par GitHub Actions (tests avant chaque publication) ; données DofusDB figées dans `data/current/` ; moteur JS identique au Python ; tests de non-régression : `outils/test_reference.mjs`, `outils/test_donnees.mjs`, `moteur/tests/test_portage.mjs`, `moteur/tests/test_moteur.mjs`.

## Étape 2 : moteur complet

1. Ajouter les **résistances du monstre** (% et fixes par élément), dans l'ordre validé : fixe, puis % (déjà codé dans `outils/degats.mjs`).
2. Modéliser **Synchro** (explosion en cercle de 3, dégâts à demander), **Désynchronisation** (piège en cercle de 2, déclenché à la marche et à la téléportation) et **Espace-temps** (voir `docs/MECANIQUES.md`).
3. Ajouter la situation **« monstre au corps à corps au départ »**.
4. Généraliser l'optimiseur de stuff à toutes les voies : un Offensif et un Équilibré (≥ 3 000 PV à l'origine, nouveau profil le 16/11/2026) par voie, en maximisant les dégâts des combos de la voie. Prévoir les deux modes d'objets (tous / sans Turquoise, Dolmanax, Vulbis, Glaces).

État (15/11/2026) :

- Fait : résistances dans la formule, branchées dans l'optimiseur (`--resist`), la recherche de combos et les tests (13/11/2026) ; Désynchronisation et Espace-temps dans le moteur (aucun gain sur Terre-Feu) ; contrainte d'équilibre entre éléments (10 %) dans l'optimiseur ; voie Terre-Feu complète (T1 à 13 et à 12 PA, set-up, T2 à 22 et à 23 PA, tous vérifiés en jeu ; stuffs Offensif et Équilibré équilibrés).
- Fait aussi : situation « monstre au corps à corps au départ » pour Terre-Feu (définie le 13/11/2026 : T1 à 12 PA et T2 à 22 PA, monstre collé en ligne, tacle) ; 4 combos vérifiés en jeu (avec et sans Espace-temps).
- Fait aussi (13-14/11/2026) : optimiseur et pilote pour toutes les voies (`outils/pilote_voies.mjs`) : stuffs Offensif et Équilibré et combos de toutes les situations pour les 11 voies, dans `site/data/voies/` et `docs/RESULTATS_VOIES.md` (statut « simulé », sauf Terre-Feu). Optimiseur plus stable grâce à la descente par paires d'objets : il retrouve seul les stuffs Terre-Feu de référence.
- Fait aussi (14/11/2026) : le joueur a validé ou corrigé tous les sorts utilisés par les combos (Régulateur, Compte-goutte, Aiguille corrigés dans le moteur ; effets différés de Gousset et Clepsydre affichés à part). Les 11 voies ont été recalculées ; en Terre-Feu, de nouveaux combos avec l'Aiguille font mieux que ceux vérifiés en jeu (+5 % environ, à tester).
- Fait aussi (15/11/2026) : **Synchro**. Dégâts par niveau donnés par le joueur (`SYNCHRO_DEGATS` et `degatsSynchro` dans `moteur/formule.mjs`, résistances Air comprises). Décision du joueur : elle n'entre dans aucun combo, le site affichera seulement ses dégâts par niveau.
- Fait (17/11/2026) : **stuffs Équilibrés recalculés** pour les 11 voies avec le nouveau profil (au moins 3 500 PV, 4 500 n'étant qu'un repère ; aucune résistance % négative ; moyenne ≥ 20 % ; plus de condition de portée ; voir `docs/MECANIQUES.md`), sur les combos déjà publiés (`node outils/pilote_voies.mjs --equilibres-seulement`). Les 11 voies tiennent toutes les contraintes. Recherche par passes de 16 essais jusqu'à convergence (18/11/2026) : 8 voies convergées, Terre-Eau et Feu-Eau arrêtées au maximum de 10 passes (meilleur stable mais retrouvé 2 fois au hasard) ; Eau-Air relancée seule le 18/11/2026 : convergée en 25 passes (400 essais), même stuff (4 400). Lecture des malus corrigée (plus petit malus, validé le 17/11/2026) : les Offensifs avec l'Amulette Rangleur restent à recalculer. Offensifs et combos inchangés ; la page Stuffs affiche les résistances % des deux profils.
- Fait (18/11/2026) : **coup d'arme**. Données d'arme récupérées (coût, portée, critique, utilisations par tour…) et sort commun Maîtrise d'Arme ; règles données par le joueur (formule vérifiée sur ses captures, Espace-temps une fois par ligne, mêlée au contact, déplacements d'arme). Le moteur lance le coup d'arme, l'optimiseur note un stuff sur le meilleur jeu de combos jouable avec son arme, et le pilote (`--avec-arme`) recalcule les Offensifs des 11 voies avec leurs combos ; les Équilibrés gardent leur stuff, leurs combos sont cherchés avec leur arme. Décision du joueur : **chaque stuff a ses combos et son jeu de variantes**. Site, fiche et build affichent les combos du stuff choisi ; le plateau montre le coup d'arme (icône faite maison).
- Fait (19/11/2026) : **calcul complet avec le coup d'arme** (30 h). Offensifs des 11 voies recalculés avec leurs combos : de +0,8 % (Terre) à +8,3 % (Multi) ; 10 Offensifs sur 11 tapent avec l'arme (Katana de Spiritueur sauf Terre et Terre-Eau : Serpe Aigrie, Eau : Tonfas de Barbéryl). Équilibrés : stuffs gardés, combos cherchés avec leur arme (jusqu'à +2,5 %). 143 combos vérifiés pas à pas, dont 74 coups d'arme (PA, portée et alignement, ligne de vue, une utilisation par tour). Terre, Terre-Eau et Terre-Air, non convergés en 10 passes, ont été relancés le 20/11/2026 avec 30 passes au plus : tous convergés (Terre-Air en 11 passes, Terre en 25, Terre-Eau en 24 puis 12 au tour 2), sur les mêmes stuffs et les mêmes combos. En Terre, l'Offensif reprend le stuff Équilibré, qui fait mieux.
- **Étape 2 terminée.** Reste pour l'étape 3 : tests en jeu des combos des 10 nouvelles voies et des nouveaux combos Terre-Feu (statut « simulé » en attendant).

## Étape 3 : contenu, par voie (les bi-éléments d'abord)

Ordre suggéré : Terre-Feu (déjà fait, à reprendre), puis Terre-Eau, Terre-Air, Feu-Eau, Feu-Air, Eau-Air ; ensuite les mono Terre, Feu, Eau, Air ; enfin la multi.

Pour chaque voie :

1. Calculer les stuffs Offensif et Équilibré.
2. Calculer les combos : T1 burst à 13 et à 12 PA, T2 à 22 et à 23 PA (même choix de variantes), corps à corps au départ. Le set-up est commun à toutes les voies.
3. Vérifier chaque combo pas à pas, puis le soumettre au joueur pour un test en jeu. Statut « simulé » jusqu'à sa validation, puis « vérifié en jeu ».

## Étape 4 : le site

- Une page d'accueil, une page par voie, une page « Mécaniques » (le contenu de `docs/MECANIQUES.md` mis en forme), une page « Set-up ».
- Pour chaque combo : le plateau pas à pas (vue Dofus ou plate), le choix du stuff, le choix des résistances du monstre, le statut vérifié/simulé.
- Une fiche des dégâts par sort (Synchro comprise), selon le stuff et les résistances choisis.

État (15/11/2026) : **première version faite**, à relire par le joueur. Pages `index.html` (accueil), `voie.html?v=<voie>` (combos pas à pas, stuff Offensif ou Équilibré, résistances, combo vérifié en jeu à côté du nouveau combo), `stuffs.html` (ajoutée à la demande du joueur le 15/11/2026 : choix de la voie et du profil Offensif ou Équilibré, objets avec leurs effets au jet max, panoplies, écart avec l'autre profil), `setup.html`, `sorts.html` (avec la Synchro), `mecaniques.html` (générée). Les étapes sont rejouées au build (`build/construire_site.mjs`) ; le navigateur ne recalcule que les dégâts, avec la formule du moteur, et retrouve exactement les dégâts publiés (testé). L'ancien `prototype.html` reste en ligne mais n'est plus lié.

Fait (20/11/2026) : **sprites officiels des objets** dans les stuffs : 56 px sur la page Stuffs, 28 px dans la liste du stuff des pages de voie, case vide en pointillés laiton si l'image ne se charge pas. Choix du joueur : **site public avec crédits Ankama** (mention de site de fan non officiel en pied de toutes les pages ; « sans visuel d'Ankama » remplacé sur l'accueil) et images **chargées depuis DofusDB**, pas copiées dans le dépôt. Les champs `iconId` et `img` des objets ont été ajoutés à `data/fetch_dofusdb.mjs` ; seul `data/current/items.json` a changé (aucune autre différence). Voir la ligne « Visuel » de `CLAUDE.md`.

Fait (26/11/2026) : **Dofus Turquoise autorisé, Arcaniste banni, stuffs à 5 PM autorisés** (trois décisions du joueur du 24/11/2026, voir `CLAUDE.md` : « Restriction d'objets », « Stuffs », règle 9). Mode d'objets du joueur : « sans Dolmanax, Vulbis, Dofus des Glaces, Arcaniste ».

- `EXCLUS_SANS` (optimiseur et pilote) : Turquoise retiré, Arcaniste ajouté. Les règles d'objets et les PM sont dans la clé du cache du pilote (`reglesObjets`) ; les objets à condition `CM<6` peuvent entrer dans un stuff à 5 PM (`outils/conditions.mjs`) ;
- **effet du Dofus Turquoise** modélisé en moyenne, dans l'ordre des coups (hypothèses ❓ dans `docs/MECANIQUES.md`) : règle unique `multiplicateursTurquoise` dans `moteur/formule.mjs`, utilisée par l'optimiseur (`comboOrdonne`), la publication, le contrôle pas à pas et le site (ordre des coups écrit dans `site/data/pas/`, dégâts recalculés selon les résistances). Environ +150 à +250 par combo ;
- **22 stuffs recalculés sans toucher aux combos** (idée du joueur) : à 6 PM, descente depuis les stuffs publiés (l'Arcaniste retiré, sa place remplie), puis une passe de recuit d'affinage ; à 5 PM, dépistage (une passe de recuit, une deuxième pour les 13 stuffs proches du seuil, qui n'a rien changé). Bilan : `outils/resultats/voies/bilan-stuffs-pm.md` (`outils/bilan_stuffs_pm.mjs`) ; application : `outils/appliquer_stuffs.mjs` ;
- **règle des +5 %** : 5 stuffs passent à 5 PM (Terre-Air Offensif et Équilibré, Eau-Air Équilibré, Eau Offensif et Équilibré), les 17 autres restent à 6 PM. Le Turquoise est dans les 22 stuffs ; tous les Équilibrés tiennent leurs contraintes ;
- les combos ne sont pas recherchés à nouveau : chaque stuff reçoit le jeu de combos sur lequel il a été noté (souvent celui de l'Offensif) ; le corps à corps est le plus fort des corps à corps connus jouable avec son arme. La recherche des combos (moteur) ne connaît pas le Turquoise : une recherche complète des combos avec les nouveaux stuffs reste possible (environ 30 h, au choix du joueur) ;
- Terre-Feu : les combos vérifiés en jeu restent affichés à côté des combos simulés ; l'Équilibré prend maintenant les combos de l'Offensif, et son corps à corps T1 vérifié (3 476 avec l'ancien stuff) est remplacé par un combo simulé plus fort (3 527 contre 3 485 avec le nouveau stuff) ;
- textes mis à jour (`site/index.html`, `site/stuffs.html`, `outils/fiche_voies.mjs` donc `docs/RESULTATS_VOIES.md`) ; la page Stuffs marque les stuffs à 5 PM (pastille dans la liste des voies, chiffre clé PA / PM, encart avec le gain par rapport au meilleur 6 PM) ; `docs/RESULTATS_REFERENCE.md` inchangé.

À faire (27/11/2026) : **une version des stuffs sans la Sakochère** (demande du joueur : familier à 14 millions de kamas). Faits connus :

- la Sakochère (objet 13465, niveau 60, familier) est dans **20 des 22 stuffs** publiés : tous sauf l'Offensif et l'Équilibré Eau, qui portent le Kokulte ;
- elle donne un PA : sans elle, il faut trouver ce PA ailleurs pour garder 12 PA ;
- les stuffs publiés et les résultats de leur calcul (`outils/resultats/voies/stuffs-pm6/`, `stuffs-pm5/`) ne doivent pas être écrasés par le nouveau calcul.

À décider avec le joueur avant de coder : la forme sur le site (deuxième version de chaque stuff, nouveau mode d'objets, choix sur la page), quels stuffs (les 20 qui la portent, Offensif et Équilibré), la règle des 5 PM, les combos (gardés ou recherchés à nouveau), et s'il faut exclure d'autres objets trop chers.

**29/11/2026 : le « sans Sakochère » ne sert qu'à Terre-Feu** (la voie que le joueur joue ; il aura les kamas de la Sakochère avant de changer de voie). Sur le site, seule la page Terre-Feu aura l'option sans Sakochère ; les résultats sans Sakochère des autres voies sont abandonnés.

✅ **Appliqué le 29/11/2026** (accord du joueur), après le calcul `outils/resultats/voies/chaine-terre-feu.sh` :
- Terre-Feu sans Sakochère : Offensif 5 318 à 6 PM (5 558 à 5 PM, +4,5 %, sous le seuil) ; Équilibré 5 018 à 5 PM (+8,5 % sur son meilleur 6 PM, 4 625), 3 845 PV, résistances min 4 / moyenne 21 %, il joue les combos sans coup d'arme (Pelle du Professeur Xa pour ses caractéristiques). Publié dans `site/data/voies-sans-sako/terre-feu.json` (`appliquer_stuffs.mjs --sans-sako`, Terre-Feu seulement : `VOIES_SANS_SAKO`).
- Les 4 Offensifs avec Sakochère qui portaient le Pugiliste, à 6 PM : Feu-Eau 5 554 (−0,2 %), Feu-Air 5 878 (−0,5 %), Eau-Air 5 309 (−0,4 %), Multi 5 488 (0 %). PV, résistances et PM inchangés ; aucun 5 PM ne passe le seuil. L'affinage 6 PM de ces 4 Offensifs (H3) est sauté (choix du joueur).
- Site : la bascule « Sans / Avec Sakochère » n'apparaît que sur Terre-Feu (`VOIES_SANS_SAKO` de `site/js/commun.js`, vérifiée par le build) ; la carte Terre-Feu de l'accueil donne aussi les moyennes sans Sakochère.

## Fait (01/12/2026) : liens Dofusbook

Demande du joueur : un lien vers Dofusbook sur chaque stuff. Essai sur Terre-Feu (199, sans Sakochère), dans son compte, dossier « Sanctuaire », corps féminin : à la main, environ 6 min et deux ratés ; par adresse d'import, 1 à 2 min. Choix du joueur : **liens d'import directs**, sans rien enregistrer sur son compte. Dofusbook importe un stuff depuis une adresse au format RoxxSolver (`/equipement/roxx-solver/objets?stuff=…`, format relevé dans la page de RoxxSolver, décrit dans `outils/lien_dofusbook.mjs`) ; le build écrit l'adresse de chaque stuff dans `site/data/dofusbook.json`, toujours à jour ; bouton « Ouvrir dans Dofusbook ↗ » sur la page Stuffs et les pages de voie. Le stuff s'ouvre en brouillon (Xélor féminin, jets max, parchemins 100, mêmes points). Limites : l'adresse d'import n'a que 16 cases (une prysmaradite irait dans une case Dofus / trophées, à vérifier quand le niveau 200 reviendra) ; dépend du format d'import de Dofusbook. Stuffs « Terre-Feu Offensif » et « Terre-Feu Équilibré » de l'essai : restés dans le compte du joueur.

## Fait (01/12/2026) : combos recherchés à nouveau, sans corps à corps

Demande du joueur. Trois changements du moteur, puis une nouvelle recherche des combos de tous les stuffs publiés (niveau 199, avec et sans Sakochère), stuffs gardés :

- **dégressivité des zones** (−10 % par case au centre de la zone, 4 cases au plus ; voir `docs/MECANIQUES.md`). Avec les anciens combos, seuls le Feu et Terre-Feu perdaient (−0,8 à −1,3 %) ;
- **monstre au départ à 1, 2 ou 4 cases** (6 cases par symétrie au lieu de 32) : la recherche converge (faisceau 12 000 = faisceau 50 000 sur Terre-Feu) ;
- **plus de combos au corps à corps** (`corpsACorps` n'est plus publié ; le moteur garde la situation).

Calcul : `node outils/pilote_voies.mjs --combos-seulement --beam-final 12000` (2 h, 7 processus ; à 50 000, mémoire insuffisante), puis `node outils/publier_voies.mjs --source outils/resultats/voies-combos [--sans-sako]`. Chaque stuff garde le plus fort de son ancien jeu (rejoué avec le moteur actuel) et du nouveau. Gains sur la moyenne des 4 combos : Terre-Feu +2,3 à +2,8 % (avec et sans Sakochère), Feu +3,0 % (Offensif) et +1,0 %, Air +4,1 % (Offensif), Eau-Air +1,1 % et +3,6 %, Terre-Air +1,7 % et +0,4 %, Multi +0,3 % et +1,0 %, les autres moins de 1 % ; Terre-Eau et Feu-Eau Offensif gardent leurs combos. Terre-Feu : les nouveaux combos battent ceux vérifiés en jeu, toujours affichés à côté. Les stuffs n'ont pas été optimisés à nouveau avec ces combos.

Le même jour, après relecture d'un combo par le joueur, deux règles de plus et une nouvelle recherche des combos : **variantes de l'élément de la voie** (Terre-Feu : Poussière, pas Gelure) et **tacle selon la fuite** (80 ou moins : pas de marche depuis une case collée au monstre ; seuls les stuffs Air dépassent 80). Les combos publiés qui ne respectent pas ces règles sont écartés.

## En cours (28/12/2026) : stuffs du niveau 200, 88 stuffs avec les versions d'exo

Demande du joueur, maintenant niveau 200 : 11 voies × Offensif / Équilibré × 4 versions d'exo. Règles : `docs/MECANIQUES.md`, « Niveau 200 : règles des stuffs ». Elles remplacent celles de novembre ; les résultats et le cache de `outils/resultats/voies-200/` sont faux et ne servent plus.

- ✅ Données DofusDB 3.8.4.9 appliquées (accord du joueur). Sorts des combos inchangés. Objets sous le niveau 160 dans `items-bas-niveau.json` et `item-sets-bas-niveau.json`, que le niveau 199 ne lit pas.
- ✅ Anciens combos sans coup d'arme copiés dans `outils/combos-sans-arme/` et rejoués. Seules Feu (−1,7 %), Feu-Air (−1,3 %) et Terre-Feu (−1,2 %) changent (dégressivité de Poussière).
- ✅ Optimiseur dédié `outils/optimiseur_200.mjs` et pilote `outils/pilote_200.mjs` ; l'ancien optimiseur (`--mode n200`) sert de contrôle indépendant.
- ✅ Terre-Feu validée par le joueur, puis les 11 voies calculées (75 min). Passe de renfort (`pilote_200.mjs --renforcer`) : nouveaux tirages plus longs et départs venant des autres voies, car un stuff « stable » de la voie Terre avait été battu depuis un autre.
- ✅ Site (choix du joueur) : niveau **200 par défaut**, bascule 199 / 200 gardée ; **deux interrupteurs « Exo PA » et « Exo PM »** (accueil, Stuffs, voies, dégâts des sorts), avec le gain par rapport à sans exo ; combos montrés au 200 : les **4 anciens combos sans coup d'arme**, « simulés ». Publication : `outils/publier_200.mjs`, puis `build/construire_site.mjs`.
- **29/12/2026** : les 88 stuffs recalculés sans les 18 objets de Zuhul (Guira, Elil…), trop chers (30 millions). Les stuffs avec eux restent dans `outils/resultats/niveau-200/precedent/` (hors du dépôt).
- **29/12/2026 (suite)** : Équilibré du 200 à **30 %** de résistance moyenne (25 avant) et 5 PM autorisés seulement à +10 % de dégâts (`SEUIL_5PM` de `outils/regles_200.mjs`). Offensifs inchangés. Les Équilibrés à 25 % restent dans `outils/resultats/niveau-200/avant-30/` (hors du dépôt).
- **30/12/2026** : recherche du meilleur stuff Multi (Offensif, exos PA et PM) **coup d'arme compris**, stuff et combos optimisés ensemble (55 armes essayées, sans les 5 armes « meilleur élément »). Hache du Chalœil : **6 903** de moyenne à 6 PM (6 631 pour l'Offensif publié), 7 399 à 5 PM. Le joueur garde la version **6 PM, comme variante** « Offensif cac » à côté de l'Offensif : source `outils/variantes-200/multi.json`, ajoutée par `outils/publier_200.mjs` ; bouton caché là où la variante n'existe pas. La version 5 PM n'est pas publiée. Outils de recherche dans `outils/resultats/cac-200/` (hors du dépôt).
- Plus tard : nouvelle recherche de combos au niveau 200 avec Glas ; coup d'arme pour les autres voies.

## Historique (01/12/2026) : premier calcul du niveau 200, faux et abandonné

❌ **Retiré du site le 01/12/2026.** Correction du joueur : une prysmaradite prend une des 6 cases Dofus / trophées, une au plus par stuff (voir `docs/MECANIQUES.md`). Le calcul lui avait donné une case à part : les 22 stuffs portaient 6 Dofus / trophées plus une prysmaradite, ils sont tous faux. Décision du joueur : niveau 200 retiré du site et des liens Dofusbook (`site/data/voies-200/` et `pas-200/` supprimés ; la bascule et le choix du Nébuleux restent dans le code et réapparaissent quand le niveau 200 est republié) ; **pas de recalcul pour l'instant**, le joueur le relancera plus tard (il est à 58 % du niveau 199). Les résultats faux restent dans `outils/resultats/voies-200/` (hors du dépôt).

À faire avant de relancer : dans l'optimiseur (`--mode n200`), mettre la prysmaradite dans les cases Dofus / trophées, une au plus ; vider le cache du pilote du niveau 200 (`outils/resultats/voies-200/cache`) ; puis le pilote complet (`node outils/pilote_voies.mjs --niveau 200`, environ 33 h la dernière fois). Ensuite seulement : coup d'arme, 5 PM, page des sorts au niveau 200.

Historique du premier calcul (29 et 30/11/2026) :

Demande du joueur : des stuffs pour **l'arrivée au niveau 200**, pour les **11 voies** (6 bi-éléments, 4 mono, multi), sans objets interdits. Décisions du joueur :

- **objets légendaires interdits** : les 26 objets marqués `isLegendary` sur DofusDB, tous de niveau 200 (Clairvoyance de Mériana, Bottes de Mille Lieues, Ciseaux du Destin…) ;
- **familiers et montiliers** : tous autorisés, Sakochère comprise. Un familier « légendaire » est un familier normal avec un modificateur légendaire (par exemple Brutalité du Trool) : les modificateurs ne sont pas comptés. **Montures** autorisées (case du familier, valeurs de niveau 200) ;
- **prysmaradites** autorisées (type 217, 25 objets, une case à part) : seules leurs caractéristiques permanentes comptent ; leurs effets déclenchés (sort lancé par l'effet 1175, tous limités aux tours 1 à 3) sont ignorés : le stuff doit être efficace sur la durée. Leur PA compte dans le plafond de 12 PA ;
- **trophées à malus de résistance %** (Arcaniste, Pugiliste, Impétueux, Barbare) : autorisés, **un au plus par stuff** ;
- **Dofus** : autorisés Ocre, Turquoise, Pourpre, Glaces, Émeraude, Ivoire, et les 23 Dofus sans effet sur le calcul (jamais choisis : pas d'exception à gérer). Interdits : Dolmanax, Vulbis (les deux), Argenté Scintillant ;
- **Glas** (seul sort qui change au niveau 200 ; valeurs DofusDB de la version 3.7.14.18, après la baisse de la 3.7) : 3 PA, portée 0 à 3 en ligne, 4 lignes Feu / Eau / Air / Terre à 3 (4 en critique), +3 à chaque ligne par Téléfrag consommé depuis son dernier lancer, au plus 6 ; zone carré 3×3 ; un tour sur deux. Les Téléfrags consommés pendant le set-up comptent pour le T2 (22 et 23 PA).

Fait le 29/11/2026 :

- données : prysmaradites (type 217) et champ `isLegendary` récupérés (rapport de différences validé par le joueur : 25 objets ajoutés, 26 marqués légendaires, rien d'autre) ;
- optimiseur `--mode n200` : niveau 200 (1 050 + 100 PV, 995 points de caractéristiques), case prysmaradite, montures, règles d'objets ci-dessus (`EXCLUS_200`, `MALUS_UN`) ; dommages de poussée au niveau 200 (`stats.niveau`) ;
- pilote `--niveau 200` : Glas autorisé dans les recherches de combos, résultats dans `outils/resultats/voies-200/` ; l'ordre des coups (`sequence`) passe de la recherche à l'optimiseur, nécessaire au Dofus Turquoise dès la recherche complète. Le niveau 199 n'a pas bougé (tests de non-régression identiques) ;
- premiers essais : Glas entre dans les combos T1 et T2 (T2 à 22 PA : 5 594 → 5 992 sur une recherche courte, sans changer de stuff).

- **effets des Dofus** (29/11/2026, règles du joueur dans `docs/MECANIQUES.md`, niveau 200 seulement) : Nébuleux (+5 % de dommages finaux en moyenne), Abyssal (combos cherchés aussi avec 4 PM, corps à corps à +1 PA : jeu « avec l'Abyssal », jouable seulement par un stuff qui le porte), Ébène (mêlée / distance coup par coup, poison), Domakuro (+16 Dommages à 22 et 23 PA) ; dommages finaux additionnés, avant les résistances ; % mêlée ou distance coup par coup (`combo200` dans `outils/degats.mjs`, `sequenceDetaillee` dans le moteur). Sylvestre et Tacheté interdits. Contrôles faits sur un combo : sans effet, même résultat qu'au 199 ; Nébuleux ×1,05 ; Domakuro +254 à 22 PA, 0 à 13 PA. Premier essai d'optimiseur : le Nébuleux et le Dofus des Glaces entrent dans le stuff Terre-Feu (à faire valider par le joueur s'ils sont dans tous les stuffs). La récupération DofusDB garde aussi le texte des effets des Dofus (`dofus-effets.json`, appliqué avec l'accord du joueur le 29/11).

✅ Mesure sur Terre-Feu (29/11/2026, `chaine-200.sh`) : 4 h 19 ; Offensif 7 548, Équilibré 7 388 (3 650 PV chacun, 6 PM). Les deux portent le Dofus des Glaces, l'Offensif aussi le Nébuleux : **validés par le joueur**. Le Pourpre n'est plus choisi (non compté au 200). Au T1, le combo à 13 PA est celui à 12 PA (1 PA inutilisé). ✅ Les 10 autres voies (`chaine-200-voies.sh`, du 29/11 17 h 01 au 30/11 21 h 59, 29 h) : moyennes Offensif / Équilibré Terre-Eau 7 338 / 7 338, Terre-Air 7 323 / 7 323, Feu-Eau 7 257 / 7 137, Feu-Air 7 619 / 7 487, Eau-Air 7 040 / 7 040, Terre 7 306 / 7 306, Feu 7 315 / 7 233, Eau 7 308 / 7 308, Air 7 018 / 6 895, Multi 7 196 / 7 196. Tous à 6 PM ; les 11 Équilibrés respectent les repères (Feu-Air et Air à 20 % pile, Eau, Feu-Air et Air avec un élément à 0 %). Dofus : Ocre, Turquoise, Glaces partout, Nébuleux partout sauf les Équilibrés Terre-Feu et Feu-Eau ; aucun Abyssal, Ébène ni Domakuro. Au T1 de Feu-Air aussi, le combo à 13 PA fait autant que celui à 12 PA (à contrôler à la main).

✅ Publié sur le site le 01/12/2026 (demande du joueur, « publie ce qui a été trouvé pour le moment ») : `node outils/publier_voies.mjs --niveau 200` (→ `site/data/voies-200/`, jeu « avec l'Abyssal » non publié), le build écrit `site/data/pas-200/` et contrôle les dégâts recalculés comme le site (Glas, % mêlée ou distance coup par coup, dommages finaux du Nébuleux et du Turquoise : `finauxNiveau200` de `moteur/formule.mjs`, copiée sur le site) ; il échoue si un stuff du 200 porte l'Ébène, le Domakuro, l'Abyssal ou une arme (pas encore affichés). Choix du joueur : bascule « Niveau 199 / Niveau 200 » sur l'accueil, la page Stuffs et les pages de voie (199 par défaut, pas de version sans Sakochère au 200) ; sur les pages de voie, choix du cas du Nébuleux (moyenne par défaut, tour impair, tour pair, non équipé). La page des dégâts des sorts reste au niveau 199.

À faire ensuite (le joueur a dit « pas maintenant » le 01/12/2026) : coup d'arme (pas encore prévu pour l'Abyssal), passes par profil et 5 PM au niveau 200 (les modes à un seul profil lisent encore les combos publiés du 199) ; page des dégâts des sorts au niveau 200 (Glas).

## Plus tard

- Niveau 200 (le Glas est en cours, voir plus haut) ; exos PA/PM ; contributions de visiteurs ; saisie de son propre stuff ; placement libre du monstre avec recherche en direct ; simulateur libre des sorts Xélor ; PvP.
