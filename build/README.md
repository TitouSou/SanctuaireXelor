# Build

`construire_site.mjs` prépare les données du site à partir des voies publiées (`site/data/voies/*.json`, écrites par `outils/publier_voies.mjs`) et du moteur (`moteur/`). Le navigateur ne simule rien : il lit les étapes rejouées ici et recalcule seulement les dégâts selon le stuff et les résistances choisis, avec la même formule que le moteur.

| Fichier écrit | Contenu |
|---|---|
| `site/data/index.json` | Les voies, leurs moyennes et leurs statuts (page d'accueil) |
| `site/data/sorts.json` | Dégâts de base de chaque sort (lignes « Sort\|bonus de base »), noms, PA, Synchro par niveau |
| `site/data/pas/<voie>.json` | Format 2 (18/11/2026) : l'arme de chaque stuff (`armes`), puis, pour chaque stuff, chaque combo (et le combo vérifié en jeu quand il est gardé à côté) : départ, puis chaque étape (positions, positions précédentes, Téléfrags, PA, PM, Sablier, Aiguille, Espace-temps, case visée, zone, déplacements, événements, effets différés, lignes de dégâts) |
| `site/data/pas-sans-sako/<voie>.json` | (28/11/2026) Même format, pour les stuffs sans Sakochère (`site/data/voies-sans-sako/`, Terre-Feu seulement) |
| `site/data/pas-200/<voie>.json` | (01/12/2026) Même format, pour les stuffs du niveau 200 (`site/data/voies-200/`, `outils/publier_voies.mjs --niveau 200`) ; chaque coup de l'ordre des coups porte aussi « mêlée » (1) ou « distance » (0). Le build recalcule les dégâts comme le site (Glas, % mêlée ou distance du coup, Nébuleux en moyenne et Turquoise) et échoue s'ils diffèrent des dégâts publiés, ou si un stuff porte un effet que le site n'affiche pas encore (Ébène, Domakuro, Abyssal, coup d'arme) |
| `site/data/objets.json` | Pour chaque objet des stuffs publiés : niveau, type, panoplie, adresse du sprite (`img`, telle que DofusDB la donne, 20/11/2026 ; le build échoue si un objet n'en a pas), effets au jet max (même règle que l'optimiseur) ; bonus des panoplies actives (page Stuffs) |
| `site/data/dofusbook.json` | (01/12/2026) L'adresse d'import Dofusbook de chaque stuff (`outils/lien_dofusbook.mjs`), par version (`avec`, `sans`, `200`) |
| `site/js/formule.mjs` | Copie de `moteur/formule.mjs` |
| `site/mecaniques.html` | `docs/MECANIQUES.md` mis en page (gabarit : `gabarit_mecaniques.html`) |

```
node build/construire_site.mjs              # écrit les fichiers
node build/construire_site.mjs --verifier   # n'écrit rien : échoue si un fichier n'est pas à jour, ou si la formule du site
                                            # ne redonne pas exactement les dégâts publiés (lancé par moteur/tests/test_moteur.mjs)
```

À relancer après chaque `outils/publier_voies.mjs`, chaque modification de `moteur/formule.mjs` ou de `docs/MECANIQUES.md`.

## Sprites des objets et crédits (20/11/2026)

- Les pages Stuffs et de voie chargent les sprites officiels **directement depuis DofusDB** (adresse `img` de `objets.json`) : aucune image d'Ankama n'est copiée dans le dépôt. Si une image ne se charge pas, une case vide en pointillés laiton la remplace (`spriteObjet` dans `site/js/commun.js`).
- Infobulle des objets : au survol d'un objet (sprite et nom), au focus clavier ou au toucher sur mobile, ses effets au jet max (ceux de `objets.json`) s'affichent. Tout élément marqué `data-objet="<nom>"` en profite (`activerInfobulles` dans `site/js/commun.js`).
- La mention de crédits Ankama (`CREDITS` dans `site/js/commun.js`) est ajoutée en pied de page par `entete()` : toute page qui a l'en-tête a aussi les crédits.

## Voir le site en local

Les pages utilisent des modules JavaScript : il faut un petit serveur, pas un double-clic sur le fichier.

```
py -m http.server 8765 --directory site
```

Puis ouvrir http://localhost:8765.

## Page Bellaphone (16/12/2026)

`construire_bellaphone.mjs` écrit `site/data/bellaphone.json` à partir des stuffs calculés par `outils/bellaphone/stuff_tank.mjs` (`outils/bellaphone/resultats/tranches/` et `resultats/pote/`) : pour chaque Bellaphone (Ivoire, le joueur ; Turquoise, un ami), chaque tranche de niveau, le stuff recommandé, les choix du joueur, l'échelle PA / PM, et les objets portés (effets au jet max, sprite DofusDB). Aucune donnée de sort du Bellaphone n'est lue. La page `site/bellaphone.html` a son propre thème (`site/css/bellaphone.css`, ivoire et ébène, fait maison) : on change de classe, on change de style.

```
node build/construire_bellaphone.mjs              # écrit le fichier
node build/construire_bellaphone.mjs --verifier   # n'écrit rien : échoue s'il n'est pas à jour
```

À relancer après chaque nouveau calcul Bellaphone qu'on veut publier (les stuffs publiés sont choisis dans `TRANCHES` du script).
