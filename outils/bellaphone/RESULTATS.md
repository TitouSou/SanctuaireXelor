# Stuff tank Bellaphone, voie Ivoire, niveau 140 (02/12/2026)

> **11/12/2026 :** les stuffs par tranche de niveau (50 à 200) sont dans [TRANCHES.md](TRANCHES.md). Ils suivent des règles plus récentes (aucune résistance négative, parchemins 50 partout, Platypus retiré, Broche Céleste forgemagée) ; le stuff 140 ci-dessous date d'avant.

Outil : `outils/bellaphone/stuff_tank.mjs` (à part de l'optimiseur Xélor, qui n'est pas modifié). Données : DofusDB uniquement.
Équipements de niveau 1 à 140 récupérés par `outils/bellaphone/recuperer.mjs` dans `outils/bellaphone/donnees/` ; familiers,
montures, Dofus et trophées lus dans `data/current/`. **Aucune donnée de sort du Bellaphone n'est utilisée** (seule la Bellaura
Ivoire a été lue, à la demande du joueur).

## Règles (choix du joueur, 01-02/12/2026)

- Niveau 140 ; au moins **10 PA / 5 PM** ; **Dofus Émeraude imposé** ; Casque Dragoeuf libre (il ressort dans 11 stuffs sur 12).
- Objets : mode habituel **sans Sakochère** (ni Dolmanax, Vulbis, Dofus des Glaces, Arcaniste, Pugiliste, Impétueux, Barbare,
  Ciseaux du Destin, Kwaltess, Kougnard, Monture du Vénérable, montures « Sauvage »). Objets à condition de quête, d'alignement,
  de métier, etc. : exclus par prudence.
- **Gelano exo PM** du joueur : +1 PA +1 PM (DofusDB ne donne que +1 PA).
- **Bellaura Ivoire : +4 % de résistance** sur les cinq éléments (bêta DofusDB, `spell-levels/87100`, effet 1076, `diceNum` 4).
  Résistance % plafonnée à 50 %.
- Points : 695 (5 par niveau) + parchemins 100 partout pour les 12 calculs (le parchotage réel du joueur, 50 Vitalité et 50 Agilité, est évalué plus bas sur le stuff retenu) ; l'outil répartit entre l'élément, la Vitalité et l'Agilité (tacle).
  Coûts lus sur la bêta DofusDB (`breeds/21`) : Vitalité 1 pour 1, Force / Intelligence / Chance / Agilité 1, 2, 3, 4.
- Score pondéré : `ln(PV effectifs) + 0,25 × ln(tacle) + p × ln(frappe)`, avec p = 0,25 (Tank), 0,5 (Équilibré) ou 1 (Frappe).
  Un poids dit combien vaut 1 % de plus : en Équilibré, 1 % de frappe vaut 0,5 % de PV effectifs.
  - **PV effectifs** : PV / moyenne, sur les cinq éléments, de la part d'un coup de 300 qui passe (fixe, puis %, Bellaura comprise).
  - **Tacle** : Agilité / 10 + tacle des objets.
  - **Frappe** : sort FICTIF (base 22-25, critique 26-30, 10 % de critique) dans l'élément : caractéristique, Puissance,
    dommages de l'élément, Dommages, critiques, dommages critiques. Ce n'est pas un sort du Bellaphone.

## Hypothèses à confirmer

- PV de base = 50 + 5 × niveau (750 au niveau 140, comme le Xélor) + 100 (parchemin) ; 7 PA et 3 PM de base.
- Les montures gardent les valeurs de DofusDB (celles d'une monture de niveau 200, comme pour le Xélor).
- Trophées à condition (`pk<2`) : permis si une seule panoplie a un bonus actif (règle 6 de `CLAUDE.md`).
- Résistances fixes de poussée et de critique, esquives PA / PM : affichées, pas comptées dans le score.

## Comparaison des quatre voies (profil Équilibré)

| Voie | Score | PV | PV effectifs | Tacle | Fuite | Sort fictif |
|---|---|---|---|---|---|---|
| **Air** | **12,793** | 3 495 | 6 786 | 127 | 57 | 249 |
| Feu | 12,698 | 3 655 | 7 097 | 92 | 22 | 222 |
| Terre | 12,664 | 3 615 | 6 382 | 118 | 8 | 226 |
| Eau | 12,645 | 3 475 | 6 848 | 94 | 17 | 212 |

L'Air arrive premier dans les trois profils (Tank, Équilibré, Frappe) : l'Agilité donne à la fois la frappe et le tacle.

## Stuff retenu : Air, profil Équilibré

| Emplacement | Objet |
|---|---|
| Coiffe | Casque Dragoeuf (129) |
| Amulette | Amulette d'Ali Grothor (133) |
| Anneaux | Anneau Cérémonial du Seigneur des Rats (131), Anneau du Chêne Mou (139) |
| Ceinture | Ceinture Cérémoniale du Seigneur des Rats (133) |
| Bottes | Bottes Cérémoniales du Seigneur des Rats (134) |
| Cape | Caracape Minotoris (121) |
| Arme | Baguette Ourderie (127), condition Intelligence > 149 et Agilité > 149 (remplie : 265 et 670) |
| Bouclier | Bouclier de Boufbowler Bontarien (135) |
| Familier | Dragodinde Ébène et Ivoire |
| Dofus / trophées | Dofus Émeraude, Bloqueur, Obstructeur, Cascadeur, Miraculé, Remueur |

Panoplie active : Cérémoniale (3 objets : +1 PA, +100 Vitalité, +6 % Feu, +20 Agilité, +20 Intelligence).

- **PA / PM** : 10 / 5 (7 + Amulette d'Ali Grothor + Remueur + panoplie Cérémoniale ; 3 + Bottes Cérémoniales + Baguette Ourderie).
  Le Gelano exo PM n'est pas utilisé ici.
- **Points** : 200 Agilité, 395 Vitalité (et les parchemins).
- **PV** : 3 495 ; PV effectifs (coup de 300) : 6 786.
- **Résistances %** (stuff seul) : Terre 41, Feu 41, Eau 44, Air 40, Neutre 35 ; avec la Bellaura : 45, 45, 48, 44, 39.
- **Résistances fixes** : Terre 22, Feu 22, Eau 25, Air 15, Neutre 31 ; poussée 15.
- **Tacle 127**, fuite 57 ; esquive PA 7, esquive PM 7.
- **Frappe** : Agilité 670, Puissance 140, Dommages 29, 6 % de critique, aucun dommage Air ni dommage critique.

### Avec le parchotage du joueur : 50 Vitalité, 50 Agilité, rien ailleurs (02/12/2026)

Choix du joueur : on garde le même stuff, sans recalcul (les autres stuffs restent calculés avec les parchemins 100).
Évaluation : `node outils/bellaphone/stuff_tank.mjs --element air --poids "1,0.25,0.5" --evaluer outils/bellaphone/resultats/tank-140-air-1_0.25_0.5.json`
(résultat : `tank-140-air-1_0.25_0.5-parchemins-50.json`).

- Le stuff reste **utilisable** : la Baguette Ourderie demande Intelligence > 149 et Agilité > 149 ; on a **165** et 620.
  Attention : l'Intelligence ne vient que des objets au jet max (Anneau du Chêne Mou 30, Ceinture Cérémoniale 30, Bottes
  Cérémoniales 35, Baguette 50, panoplie Cérémoniale 20) ; avec 16 points de moins sur ces jets, la Baguette ne s'équipe plus.
- Points inchangés : 200 Agilité, 395 Vitalité. PA / PM 10 / 5, résistances inchangées.
- **PV 3 445** (−50), PV effectifs 6 689 ; **Agilité 620** (−50), **tacle 122**, fuite 52 ; Sagesse 105.

### Variantes Air

| Profil | PV | PV effectifs | Résistances % (stuff) | Tacle | Agilité | Puissance | Différences |
|---|---|---|---|---|---|---|---|
| Tank | 3 745 | 7 451 | 38 / 45 / 48 / 37 / 42 | 142 | 420 | 70 | Glaive Icération, Bouclier de Boufbowler Brâkmarien, Platypus, Nomade au lieu de Cascadeur ; 100 Agilité, 595 Vitalité |
| Équilibré | 3 495 | 6 786 | 41 / 41 / 44 / 40 / 35 | 127 | 670 | 140 | (stuff retenu) |
| Frappe | 3 145 | 5 668 | 45 / 35 / 34 / 33 / 29 | 115 | 850 | 220 | Gruchette, Anneau Moutheur, Dofus Pourpre au lieu de Bloqueur ; 300 Agilité, 95 Vitalité |

Résultats complets (12 stuffs, 4 voies × 3 profils) : `outils/bellaphone/resultats/tank-140-*.json`.

```
node outils/bellaphone/recuperer.mjs
node outils/bellaphone/stuff_tank.mjs --element air --poids "1,0.25,0.5" --essais 3 --iter 150000 --ils 120
node outils/bellaphone/stuff_tank.mjs --element air --poids "1,0.25,0.5" --departs outils/bellaphone/resultats/passe1 --ils 30
```
