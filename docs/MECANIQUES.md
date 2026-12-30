# Mécaniques Xélor modélisées

Trois niveaux de confiance :

- ✅ **Validé en jeu** par le joueur : c'est la vérité, même si DofusDB dit autre chose.
- 📘 **DofusDB** : tiré de la description ou des effets du sort, non contredit en jeu.
- ❓ **Hypothèse** : choix de modélisation à confirmer.

## Le Téléfrag

- 📘 **Comment il s'applique.** L'état Téléfrag s'applique à 2 entités quand elles échangent leur position, soit par un échange classique, soit par la téléportation d'un sort Xélor. Il dure alors 2 tours. Certains sorts l'appliquent aussi directement, pour 1 tour.
- 📘 ✅ **Les PA rendus.** Quand un Téléfrag est généré, le lanceur gagne **+2 PA, une seule fois par sort et par tour** (deux sorts différents = deux fois +2 ; deux lancers du même sort = une seule fois).
- 📘 **Les échanges.** Téléporter une entité sur une case occupée provoque un échange de positions, donc un Téléfrag. Une entité **Indéplaçable** (le Cadran après Paradoxe) ne peut pas être échangée.
- 📘 **La consommation.** « Consommer » le Téléfrag retire l'état sur la cible. Sorts concernés : Horloge, Réfraction, Régulateur, Rayon Obscur, Dessèchement, Pétrification, Clepsydre, Gousset.
- ✅ **Les PA d'un Téléfrag généré hors du tour du joueur** (en fin de tour, par exemple) sont conservés pour son tour suivant.

## La position précédente (règle validée en jeu, essentielle)

Chaque entité a un **historique de positions**.

- ✅ Quand une entité est téléportée **à sa position précédente** par un effet qui la vise, cette position est **retirée** de l'historique : elle « revient en arrière ».
- ✅ Quand une entité est déplacée **comme partenaire d'échange**, ou par un autre effet (symétrie, marche), sa position de départ est **ajoutée** à l'historique.
- ✅ Quand un même sort renvoie **plusieurs entités** à leur position précédente (Instabilité, Distorsion, Compte-goutte), chacune revient en arrière, même si c'est par un échange.
- ✅ Exemple vérifié : après le set-up, le Cadran n'a plus de position précédente, donc le glyphe d'Instabilité ne le déplace pas en début de tour.

## Sorts

Pour chaque sort : PA, portée (PO), limites par tour et par cible, éléments. Les dégâts exacts sont sur DofusDB, au grade max accessible à 199.

### Sorts validés en jeu ✅

| Sort | Ce qui est validé |
|---|---|
| **Engrenage** | Zone en croix de rayon 1. Téléporte symétriquement par rapport au centre. Ne vise pas directement le lanceur, mais si un ennemi est envoyé **sur** le lanceur, l'échange a bien lieu. |
| **Sables du Temps** | La cible retourne à sa position précédente. Le rebond **touche bien le lanceur** : la cible du rebond est choisie avec les positions **d'avant** la téléportation, depuis la position initiale de la cible. Quand monstre et Xélor s'échangent, le rebond renvoie le Xélor à sa position précédente : **chacun garde sa case de départ**, mais le Téléfrag est généré (+2 PA). **Pas de rebond** si aucune entité n'est à 2 cases ou moins de la position initiale de la cible (vérifié avec le Xélor à 4 cases, 13/11/2026). |
| **Poussière** | Téléporte symétriquement autour du centre les entités en Téléfrag dans la zone (cercle de 2). **Téléporte bien le lanceur**, même si l'ennemi n'est pas en Téléfrag. |
| **Souvenir** | La cible retourne à sa position précédente, ce qui crée un échange si elle est occupée. |
| **Réfraction** | Ne rend **pas** de PA (même quand elle propage le Téléfrag). |
| **Rouage** | Zone en **anneau de rayon 2** (cases à distance exactement 2). Échange symétrique autour du centre. |
| **Momification** | Ne rend **pas** de PA. Elle donne +2 PM, l'état Téléfrag sur le lanceur et le rend Intaclable. |
| **Rembobinage** (sur soi) | Effet en **fin de tour** : retour à la position de début de tour. Échange avec l'entité qui l'occupe. |
| **Instabilité** | Deux glyphes (cercle de 3) sur la même case. Ils se déclenchent **à chaque** Téléfrag généré ou consommé par le lanceur, jusqu'au **début de son prochain tour**, et renvoient les entités du glyphe à leur position précédente. Ils donnent leurs +2 PA une fois, au tour où ils se déclenchent. Au début du tour suivant : **d'abord le glyphe, puis la Prémonition**. |
| **Prémonition** | Lancée sur sa propre case : au **début du tour suivant**, le lanceur échange avec l'entité qui se trouve sur cette case. Téléfrag, +2 PA. |
| **Cadran de Xélor** | C'est une invocation : ses effets s'appliquent **après le tour du joueur**. Il donne **+2 PA** aux alliés en Téléfrag dans un cercle de 4 et retire 2 PA esquivables aux ennemis. Un seul par équipe. |
| **Flou Temporel** | Le lanceur ne subit pas le retrait de PA mais **gagne bien +2 PA** au tour suivant. |
| **Synchro** | Invocation statique (2 PA). Explosion Air en **cercle de rayon 3**, **sans dégressivité**, **sans crit**, **indépendante des stats du lanceur**. Dégâts par niveau, pour un monstre à 0 % Air : 366, 1 098, 1 830, 2 562, 3 294, 4 026, 4 758, 5 490, 6 222, 6 954, 7 686, 8 418 (niveaux 1 à 12, soit 366 × (2 × niveau − 1)). Résistances Air du monstre : fixe, puis %, comme les autres sorts. Elle gagne **un niveau par Téléfrag généré, au plus un par tour** ; niveau 0 à l'invocation. Elle entre en Téléfrag comme le monstre (échange, retour à sa position précédente…) et explose alors ; le Xélor gagne les +2 PA du Téléfrag, et les sorts de déplacement la ciblent normalement. Elle explose **au moins au niveau 1**, puisqu'il faut un échange pour la faire exploser. Si elle n'a pas encore gagné son niveau du tour, elle le gagne **avant** d'exploser (niveau 3 au début du tour, échangée : explose au niveau 4), sauf si le sort de l'échange a déjà servi à lui faire gagner un niveau ce tour. Exceptions : après **Faille**, la Synchro ne peut plus entrer en Téléfrag de tout le tour (même posée après), mais un échange direct avec elle lui fait gagner un niveau sans la faire exploser ; **Paradoxe** ne téléporte ni la Synchro ni le lanceur, mais les échange avec une entité qui arrive sur leur case (voir « Paradoxe » plus bas). **Décision du joueur** : la Synchro n'entre dans **aucun combo** (le set-up prend les 12 PA du tour 1 et elle ne gagne qu'un niveau par tour) ; le site affiche seulement ses dégâts par niveau, selon les résistances choisies (15/11/2026). |
| **Désynchronisation** | Piège à zone en **cercle de rayon 2**, sans dégâts, posé sur une case libre (sans entité ni autre piège). Se déclenche quand une entité **marche** dessus **et** quand elle y est **téléportée** ; **la marche s'arrête sur le piège** (on ne le traverse pas). L'entité qui le déclenche ne bouge pas ; **toutes les autres** entités du cercle, Xélor compris, sont téléportées en symétrie par rapport au piège. Chacune bouge une seule fois : si l'une est envoyée sur une autre, elles échangent, et l'entité échangée n'est plus téléportée. Le piège **disparaît** après s'être déclenché. Un échange donne **+2 PA** (au nom de Désynchronisation, une fois par tour) et déclenche les glyphes d'Instabilité. Conséquence : avec seulement le Xélor et le monstre sur le plateau, le piège ne peut pas créer d'échange (13/11/2026). |
| **Espace-temps** | État sur la cible, qui se déclenche **à chaque sort** qui lui inflige des dégâts tant qu'il dure, mais **une seule fois par sort**, même si le sort touche deux fois (par exemple Horloge qui fait exploser le Sablier). Il se résout **après tous les effets du sort** (téléportations, consommation du Téléfrag) : la cible retourne à sa position précédente, **puis** le Xélor retourne à la sienne. Le partenaire d'un échange enregistre sa position, comme dans un échange normal. Exemple vérifié : monstre sans position précédente, Engrenage les échange, puis le monstre revient sur sa case, puis le Xélor revient dessus, soit 3 échanges et +4 PA (+2 d'Engrenage, +2 d'Espace-temps). Si la position précédente de la cible est la case du Xélor (après une Astrolabe), une frappe sans échange les fait échanger deux fois : personne ne bouge, mais la cible **garde son Téléfrag** (consommé par le sort, puis redonné), ce qui est vérifié en jeu. Le Téléfrag est **toujours généré par Espace-temps** (+2 PA à son nom, une fois par tour), jamais par le sort qui frappe. Renvoie aussi 30 % des dégâts à l'attaquant si c'est un ennemi en Téléfrag, ce qui est sans effet en PvM (13/11/2026). ✅ Vérifié aussi dans les combos au corps à corps (13/11/2026) : si la position précédente de la cible est une case libre et que le Xélor n'en a pas, **la cible y va seule** (Sablier en 2e sort) ; et la cible frappée **garde son Téléfrag** après chaque sort qui le consomme (Rayon Obscur, Horloge, Réfraction), puisqu'Espace-temps le redonne par l'échange. |
| **Glas** | Niveau 200 : indisponible à 199. Au niveau 200 (✅ règles données par le joueur le 29/11/2026, valeurs DofusDB de la version 3.7.14.18, après la baisse des dégâts de la 3.7) : 3 PA, portée 0 à 3 en ligne, ligne de vue, un lancer par tour, un tour sur deux ; 4 lignes Feu, Eau, Air et Terre à 3 (4 en critique), crit de base 5 % ; **zone carré 3×3** ; **+3 à chaque ligne par Téléfrag consommé** depuis son dernier lancer, au plus 6 fois (21 par ligne, 22 en critique) ; il faut en avoir consommé au moins un. **Consommer n'est pas générer** : seuls les sorts qui consomment un Téléfrag (Réfraction, Rayon Obscur, Horloge, Gousset…) comptent ; le set-up n'en consomme aucun, le T2 commence donc à 0. Combos avec Glas : « simulé » tant que le joueur n'est pas niveau 200. |
| **Sablier de Xélor** | L'état explose au 2e Téléfrag consommé sur la cible : vérifié avec Rayon Obscur puis Horloge (T2 Terre-Feu, 13/11/2026). |
| **PM au tour 2** | Après le set-up, il reste au moins 2 PM dans la grande majorité des cas : on le considère comme acquis. |
| **Horloge** (lancer) | Se lance **en ligne uniquement** (validé le 12/11/2026, comme DofusDB ; le prototype ne l'imposait pas). |
| **Aiguille, Régulateur** (lancer) | Se lancent **en ligne ou en diagonale** (validé le 12/11/2026, comme DofusDB). |
| **Astrolabe** | Sur une case ou une entité : le Xélor s'y téléporte (échange, Téléfrag et +2 PA si la case est occupée). Sur soi : retour à sa position précédente. Une fois par cible ; relance réinitialisée quand le lanceur génère ou consomme un Téléfrag (14/11/2026). |
| **Gelure** | Comme Souvenir : la cible revient à sa position précédente (échange si la case est occupée). En ligne, sans ligne de vue (14/11/2026). |
| **Flétrissement** | Chaque lancer sur un monstre en Téléfrag ajoute +6 de base aux Flétrissements suivants du tour. Ne consomme pas le Téléfrag (14/11/2026). |
| **Ralentissement** | Si la cible est en Téléfrag : vole 1 PA (+1 PA au lanceur). Ne consomme pas le Téléfrag (14/11/2026). |
| **Perturbation** | La cible est téléportée en symétrie par rapport au lanceur, comme Frappe de Xélor. En ligne (14/11/2026). |
| **Distorsion** | Dans un carré de 3×3, toutes les entités sauf le Xélor reviennent à leur position précédente (14/11/2026). |
| **Dessèchement** | Consomme le Téléfrag de la cible (+1 PM), puis rebondit sur une entité à 2 cases ou moins de la dernière entité touchée et pas encore touchée par ce lancer, et ainsi de suite **sans limite** (en théorie, autant de PM que d'entités). Avec le Xélor et le monstre seuls, il touche au plus les deux, comme dans le moteur (14/11/2026). |
| **Permutation** | Le Xélor échange sa place avec la cible, à exactement 2 cases : Téléfrag, +2 PA (14/11/2026). |
| **Pétrification** | Consomme le Téléfrag ; chaque lancer sur une cible en Téléfrag baisse son coût de 1 PA, jusqu'à 2 PA (14/11/2026). |
| **Pendule** | L'ennemi ciblé prend **toujours** les dégâts, même à plus de 2 cases du lanceur, et **une seule fois**, même à 2 cases ou moins. Les autres ennemis dans le cercle de 2 autour du lanceur les prennent aussi. Le retour à la position précédente a lieu **même si la téléportation symétrique est impossible** (bord de carte) : comme un Souvenir sur soi, avec échange si un ennemi occupe la case (14/11/2026). Avec un seul ennemi, le moteur fait déjà exactement cela. |
| **Compte-goutte** | **La cible revient d'abord** à sa position précédente, **puis le Xélor**. Si la position précédente de la cible est la case du Xélor : un premier échange, puis le Xélor revient sur sa case. À la fin personne n'a bougé, mais le Téléfrag est généré : +2 PA (14/11/2026 ; le prototype faisait l'inverse, corrigé dans le moteur). |
| **Régulateur** | Consomme le Téléfrag (ce qui fait avancer le Sablier, comme toute consommation), mais **ne retire pas l'état Sablier**. Il raccourcit l'Aiguille d'un tour (2 → 1 ; retirée si elle n'avait plus qu'un tour) : sans effet sur une Aiguille posée dans le même tour (14/11/2026 ; le prototype retirait le Sablier et l'Aiguille, corrigé dans le moteur). |
| **Aiguille** | Pas de dégâts au lancer. Tant qu'elle est active, elle agit comme un **poison au début du tour du monstre** : ces dégâts **comptent dans le burst**, puisque le monstre n'a pas encore joué. Elle s'active **une fois de plus par tour** quand un Xélor consomme le Téléfrag de la cible : ses dégâts s'ajoutent à ceux de l'attaque. L'activation ne retire pas l'état. Durée 2 tours (14/11/2026). |
| **Gousset** | Consomme le Téléfrag. Si la cible était en Téléfrag : à la **fin du prochain tour du Xélor**, dégâts supplémentaires en cercle de 2 autour de la case visée, 30 à 32 Air (36 à 38 en crit), **−10 % par case** d'éloignement du centre. Hors du burst : **affichés à part**, pas comptés dans le combo (14/11/2026). |
| **Clepsydre** | Consomme le Téléfrag. Si la cible était en Téléfrag : PA en plus au **tour suivant**, cumulable 3 fois. Hors du burst : **affiché à part** (14/11/2026). |

### Dégressivité des zones ✅ règles du joueur (28/11 et 01/12/2026)

- Un monstre touché par la **zone** d'un sort perd **10 % de dégâts par case** entre lui et le **centre de la zone**, **4 fois au plus** (−40 %). DofusDB : `damageDecreaseStepPercent` 10, `maxDamageDecreaseApplyCount` 4.
- La réduction s'applique **avant les résistances** du monstre, au coup normal et au critique.
- Distance comptée **en pas**, comme pour un cercle : dans le carré du Glas, une case en diagonale du centre est à 2 cases (−20 %).
- **Dégressifs** : **Poussière** (✅ vérifié en jeu le 28/11/2026 : −10 % à 1 case du centre) ; **Réfraction** (zone autour d'une cible en Téléfrag ; dans nos combos, elle est toujours lancée sur le monstre : pleins dégâts) ; **Sablier de Xélor** (explosion, centrée sur le monstre qui porte l'état) ; **Pendule** (zone autour du lanceur ; l'ennemi ciblé prend toujours pleins dégâts) ; **Glas** (niveau 200) ; **Gousset** (dégâts différés, hors du burst, déjà comptés −10 % par case).
- **Pleins dégâts** (DofusDB : 0 % ou forme sans centre utile) : **Rayon Obscur**, **Engrenage**, **Distorsion**, **Rouage** (anneau : toutes ses cases sont à la même distance du centre, choix du joueur).
- Dans nos combos à un seul monstre, seule Poussière change quelque chose (lancée à 1 ou 2 cases du monstre). Les autres règles servent pour plus tard (plusieurs ennemis).
- Moteur : option `degressivite` (vraie par défaut) ; la ligne de dégâts porte le nombre de cases (« Poussiere|0|1 »). Les combos et stuffs de référence (`docs/RESULTATS_REFERENCE.md`) ont été calculés sans : leurs tests la désactivent.

### Sorts modélisés d'après DofusDB 📘 (pas encore testés en jeu)

- **Horloge** : +24 dégâts de base si la cible est en Téléfrag. Consomme le Téléfrag. ❓ Le bonus est compté seulement quand la cible est en Téléfrag au moment du lancer (cohérent avec les combos Terre-Feu vérifiés en jeu).
- **Rayon Obscur** : zone en ligne de 3 cases, depuis la case ciblée et dans la direction lanceur → cible. +12 de base **par entité en Téléfrag** dans la zone (alliés compris). Consomme tous les Téléfrags de la zone. (Vérifié dans les combos Terre-Feu avec le monstre seul en Téléfrag dans la zone.)
- **Téléportation** : relance réinitialisée quand le lanceur génère ou consomme un Téléfrag.
- **Faille** : liée au Cadran ou au Complice.

### Paradoxe ✅ règles du joueur (02/12/2026)

Lancé sur soi (2 PA, niveau 198) ; il agit autour du Cadran ou du Complice du lanceur, **de la même façon pour les deux**. DofusDB : pas au premier tour (`initialCooldown` 1), puis un tour sur deux (`minCastInterval` 2).

- **Zone** : cercle de 4 cases autour de l'invocation. Toutes les entités de la zone, **alliées comprises**, sont téléportées en symétrie par rapport à l'invocation, sauf **le lanceur et la Synchro**.
- **Case d'arrivée occupée** : échange (Téléfrag), y compris quand l'occupant est le lanceur ou la Synchro (la Synchro peut donc exploser). Deux entités symétriques l'une de l'autre n'échangent leurs places **qu'une fois**. Le symétrique d'une case du cercle est toujours dans le cercle.
- **Au début du tour de l'invocation**, qui joue juste après le lanceur : les entités téléportées par le lancer, **et seulement elles**, sont de nouveau téléportées en symétrie par rapport à l'invocation, **même si elles sont maintenant à plus de 4 cases**. Case d'arrivée occupée par une entité : échange (Téléfrag). Case hors de la carte ou bloquée : l'entité ne bouge pas.
- L'invocation devient **Indéplaçable**. Le temps de relance du Cadran et du Complice passe à **1 tour** (le Cadran, 3 tours d'habitude, se relance au tour suivant).
- **Utilisation** (vidéo d'INFI sur le Xélor, en Kolizéum) : envoyer une entité à l'autre bout de la carte. Cadran entre soi et le monstre, plus près du monstre ; Paradoxe le fait passer entre le Cadran et soi ; Perturbation ou Frappe de Xélor le renvoie loin derrière soi ; au tour du Cadran, Paradoxe le renvoie de l'autre côté de la carte. Page « Mécaniques complexes » du site (`site/js/complexes.js`, qui a son propre petit modèle).
- Moteur des combos : Paradoxe et Faille restent **exclus des recherches**. `moteur/simulateur.mjs` garde le modèle du prototype Python (première symétrie seulement, avec le Cadran), testé contre `sim/` ; il ne fait pas la seconde symétrie.

## Le coup d'arme (réponses du joueur, 18/11/2026)

Données : champs DofusDB de l'arme (`apCost`, `minRange`, `range`, `criticalHitProbability`, `criticalHitBonus`, `maxCastPerTurn`, `castInLine`, `castInDiagonal`, `castTestLos`) et ses lignes d'effet de catégorie 2.

- ✅ **Lancer** : coût en PA, portée minimale et maximale, utilisations par tour, lancer en ligne ou en diagonale, ligne de vue : ceux de DofusDB, tels quels. **La portée d'une arme n'est pas modifiable** (la PO du stuff ne compte pas).
- ✅ **Formule d'une ligne** : `floor(base × (1 + (carac + Puissance + Puissance d'arme)/100) + dommages de l'élément + Dommages)`. En **critique** : `floor((base + bonus de critique de l'arme) × le même multiplicateur + mêmes dommages + Dommages critiques)`. Le bonus de critique s'ajoute **à chaque ligne**. Vérifié sur le Katana de Spiritueur (3 lignes 10 à 16 Terre / Feu / Air, bonus +7), avec Force 889, Intelligence 885, Agilité 153, Puissance 135, dommages Terre 89, Feu 89, Air 13, Do crit 29, sur un Poutch à 0 % : 453 à 611 sans Maîtrise d'Arme ; 543 à 755 (877 à 1 089 en critique) avec Maîtrise d'Arme ; 561 à 783 (908 à 1 131) avec Maîtrise d'Arme en critique ; coup critique réel 429 Terre + 458 Feu + 206 Air, retrouvé ligne par ligne (jets 14, 16, 15). La capture sans Maîtrise donnait 617 à 751 en critique au lieu de 724 à 882 : problème pendant le test, la formule est retenue (joueur, 18/11/2026).
- ✅ **Multiplicateurs** : × (1 + % dommages d'armes) au lieu de × (1 + % dommages aux sorts). Aucun autre modificateur propre aux armes connu.
- ✅ **Plusieurs lignes** : chaque ligne reçoit ses propres dommages fixes (élément, Dommages, Dommages critiques) et subit séparément les résistances du monstre (fixe, puis %).
- ✅ **Critique** : crit de l'arme + crit du stuff, plafonné à 100 %. Une arme à **0 % de critique ne fait jamais de coup critique** (19 armes, surtout au niveau 200). Ciseaux du Destin : 100 % de critique de base, c'est bien la valeur du jeu.
- ✅ **Valeur unique** (`from` 30, `to` 0) : 30 de base, qui se multiplie par les caractéristiques comme toute attaque.
- ✅ **Neutre** : dégâts et vols Neutre utilisent la Force et les dommages Neutre. **« Meilleur élément »** (effets 2822 et 2828) : l'élément qui fait le **plus de dégâts**.
- ✅ **Vol de vie** : compté comme des dégâts de son élément (le soin est ignoré).
- ✅ **Effets sans dégâts** (retraits de PA ou de PM, vol de PM, soins) : ignorés, sans intérêt pour un burst. **Les déplacements d'arme (repousse, attire, avance) doivent être modélisés** et pris en compte dans les combos.
- ✅ **Espace-temps** : le coup d'arme le déclenche **à chaque ligne de dégâts** (contrairement aux sorts, une seule fois par sort). Un coup de Katana (3 lignes) renvoie donc 3 fois la cible puis le Xélor à leur position précédente ; si la position précédente de la cible est la case du Xélor, cela fait 6 échanges. **Ordre** (18/11/2026) : toutes les lignes de l'arme s'appliquent d'abord (elles frappent toutes le monstre, sur sa case de départ), dans l'ordre de DofusDB, déplacements compris ; **puis** Espace-temps se déclenche autant de fois qu'il y a de lignes de dégâts. Après une poussée, le monstre revient donc sur sa case (sa case de départ est sa position précédente).
- ✅ **Déplacements d'arme** (18/11/2026) : dans l'ordre de DofusDB (la Ferveur d'Amayiro avance avant de frapper). Direction : en général l'axe Xélor → monstre. Une poussée, une attirance ou une avance **ajoute la case de départ à l'historique** des positions (comme une marche). Les **dommages de poussée comptent dans le burst**. ❓ Formule trouvée (sources communautaires, non vérifiée en jeu) : `(niveau / 2 + dommages de poussée − résistance de poussée + 32) × cases de poussée restantes / 4`, divisé par 2 par entité intermédiaire. Dans nos situations (Xélor et monstre seuls sur le plateau), une poussée éloigne le monstre du Xélor sans obstacle : elle ne fait jamais de dégâts. Choix du moteur, par prudence : un coup d'arme qui déplace n'est proposé que si le Xélor et le monstre sont alignés (ligne ou diagonale) et si le déplacement ne passe sur aucun piège de Désynchronisation.
- ✅ **Armes en diagonale** (`castInDiagonal`, haches, Ciseaux du Destin) : elles frappent **une seule case**, à 1 case en ligne **ou en diagonale** (la case en diagonale collée). La Hachebarde de Guerre (PO 1-2, en diagonale) : seule la diagonale collée est autorisée (la diagonale à 2 cases n'est pas confirmée). La case en diagonale collée compte comme de la **distance** (pas de la mêlée).
- ✅ **Le coup d'arme ne consomme pas le Téléfrag.**
- ✅ **Maîtrise d'Arme** (sort commun 3506, DofusDB) : 2 PA, sur soi, **+300 Puissance d'arme** (+360 en critique, 5 % de critique de base), 3 tours, relance 5 tours. Le joueur l'utilisera probablement dans les combos qui frappent à l'arme. La capture confirme qu'elle s'ajoute à la Puissance, pour l'arme seulement.
- ✅ **Mêlée ou distance** (sources retenues par le joueur le 18/11/2026 : wiki Dofus, forum officiel, guide Dofus 3) : c'est la **distance entre le lanceur et la cible au moment du coup** qui compte : **mêlée au contact (4 cases voisines)**, distance à partir de 2 cases (la case en diagonale collée est à 2 cases). Pour le coup d'arme, toutes les lignes sont à la même distance (elles s'appliquent avant Espace-temps), sauf après une avance.
- ✅ **Interactions** : le Téléfrag généré par Espace-temps rend +2 PA (une fois par tour, au nom d'Espace-temps), relance Téléportation et Astrolabe, comme tout Téléfrag. Le coup d'arme n'a aucun autre effet sur les sorts Xélor ni sur l'Ocre.
- ✅ **Critique de Maîtrise d'Arme** : compté en moyenne, (1 − p) × 300 + p × 360, avec p = 5 % + crit du stuff, plafonné à 100 %.

## Objets ✅ validé par le joueur

- Les **conditions de caractéristiques** d'un objet (par exemple « Intelligence > 299 ») portent sur les stats **totales** : base + objets.
- **Plus d'armes à deux mains** dans Dofus 3 : toutes les armes se portent avec un bouclier (validé le 12/11/2026). Le champ `twoHanded` de DofusDB est à faux partout, ce qui est cohérent.
- **Malus au jet max** (validé le 17/11/2026) : pour un malus donné en plage dans DofusDB (« −11 à −15 % Critique » sur l'Amulette Rangleur), le jet parfait est le **plus petit malus** (−11). Avant cette date, les outils comptaient le plus fort (−15) : les stuffs Offensifs publiés qui portent la Rangleur (Air, Eau-Air, Feu-Air, Feu-Eau, Feu, multi) ont été calculés avec −15 ; ils ont tous été recalculés le 19/11/2026, avec le coup d'arme (`outils/pilote_voies.mjs --avec-arme`).
- Les objets à condition non identifiée (Kroliméa, Dragouf, Ceinture Bine encrassée, Couteaux sacrés, Le Thanos rongé, Canne Hassukre Édulcorée, Boufbamu) ne sont pas accessibles au joueur : ils restent exclus.

- **Objets exclus** (24/11/2026) : le mode du joueur devient « sans Dolmanax, Vulbis, Dofus des Glaces, Arcaniste ». Le Dofus Turquoise est autorisé (le joueur l'a obtenu) ; le trophée **Arcaniste** est banni (+6 % de dommages aux sorts, mais −6 % de résistance distance et mêlée : le joueur ne veut pas être plus vulnérable).
- ✅ **Aucun malus de résistance distance ou mêlée** (28/11/2026, décision du joueur, pour la même raison que l'Arcaniste) : sont bannis aussi le **Pugiliste** (+6 % dommages mêlée, −6 % résistance distance : DofusDB caractéristique 121, effet 2806, from −6), l'**Impétueux** (−6 % résistance distance), le **Barbare** (−3 % résistance distance et mêlée) et les **Ciseaux du Destin** (−5 % résistance mêlée). Ce sont tous les objets qui ont une ligne négative en caractéristique 121 (distance) ou 124 (mêlée). Les deux versions des stuffs (avec et sans Sakochère) suivent cette règle. Restent permis, au choix du joueur : les malus de résistance élémentaire (en % ou fixes, aucun n'est porté dans les stuffs du 28/11) et les malus fixes de résistance aux critiques et à la poussée (Katana de Spiritueur, Amulette Rangleur, Fût d'Aspiratueur, Canne Harr…).
- ✅ **Stuffs à 5 PM** (24/11/2026) : autorisés pour l'Offensif comme pour l'Équilibré, 12 PA toujours obligatoires, **seulement s'ils font au moins +5 %** sur la moyenne des 4 combos T1 / T2 par rapport au meilleur stuff à 6 PM du même profil (mêmes règles d'objets) ; sinon on garde le 6 PM. Les combos gardent 3 PM. Un objet à condition `CP<12|CM<6` ou `CM<6` devient portable dans un stuff à 5 PM (16 objets au niveau 199), sa condition étant vérifiée sur les PA et PM totaux.
- ✅ **Effet spécial du Dofus Turquoise** (donné par le joueur, 24/11/2026 ; DofusDB ne le décrit pas : son effet 984, présent sur les 28 Dofus, n'a pas de texte) : « lorsque le porteur effectue un coup critique, il gagne **1 % de dommages finaux pendant 3 tours** (cumulable **10 fois**) ». Plus ses **+10 % de critique**. Le joueur accepte une **estimation**.
- ❓ **Modélisation du Turquoise** (hypothèses, à confirmer en jeu) : on compte l'effet en moyenne. Chaque coup du combo qui peut être critique (une ligne de sort, un coup d'arme entier) donne un cumul s'il est critique ; le bonus vaut pour les **coups suivants** du combo, pas pour celui qui fait le critique ; il multiplie les dégâts **après les résistances** du monstre ; **0 cumul au début de chaque combo** (prudent : les critiques des tours précédents, set-up compris, ne sont pas comptés) ; les dommages de poussée ne font pas de critique et ne reçoivent pas le bonus. Le coup k reçoit 1 % × E[min(nombre de critiques avant lui, 10)] (`moteur/formule.mjs`, `multiplicateursTurquoise` : une seule règle pour l'optimiseur, la publication et le site, qui recalcule l'effet selon les résistances choisies). Avec les stuffs du 26/11/2026, l'effet ajoute environ **+150 à +250** de dégâts par combo (3 à 4,5 %). La recherche des combos (moteur) ne le connaît pas encore : les combos ont été trouvés sans lui, seuls leurs dégâts en tiennent compte.
- ✅ **Dofus Pourpre** (précisé par le joueur, 24/11/2026) : son effet spécial donne 1 % de dommages finaux, comme le Turquoise, mais **quand un ennemi frappe le porteur** : il n'est **pas compté** dans les calculs (choix du joueur). Seuls ses +80 Puissance le sont.
- ✅ **Montures** (joueur, 28/11/2026) : une monture (Dragodinde, Muldo, Volkorne) se porte **dans la case du familier** : on a une monture **ou** un familier. Valeurs : celles des **objets** DofusDB (types 331, 332, 333), qui sont les valeurs d'une monture **niveau 200**. Vérifié par le joueur sur 5 montures : Volkorne Pourpre (90 Force), Volkorne Jade (14 % Terre), Volkorne Jade et Pourpre (70 Force, 8 % Terre), Dragodinde Ébène et Ivoire (400 Vitalité, 90 Agilité, 70 Puissance), Muldo Pourpre et Ivoire (1 PM, 10 % Terre, 40 Esquive PA), et Volkorne Pourpre et Orchidée (1 PA, 70 Force, 70 Intelligence). Toutes les Volkornes donnent +1 PA, tous les Muldos +1 PM. ⚠️ L'API `/mounts` de DofusDB a encore les anciennes valeurs (niveau 100) : elle n'est pas utilisée. Montures « Sauvage » écartées (aucune n'existe parmi les objets).
- ✅ **Stuffs sans Sakochère** (choix du joueur, 28/11/2026) : une deuxième version de chaque stuff, sans la Sakochère (14 millions de kamas) ni les montiliers à PA Kwaltess, Kougnard et Monture du Vénérable (hors de portée du joueur) ; montures autorisées. Même règle des 5 PM (par rapport au meilleur 6 PM sans Sakochère), mêmes combos (non recherchés à nouveau). Les stuffs avec Sakochère restent publiés tels quels, calculés sans les montures. Dofus Argenté Scintillant et Ivoire autorisés (le joueur ne les a pas, mais ils sont abordables).
- **Autres Dofus** : au niveau 199, seules leurs caractéristiques sont comptées ; leur effet spécial n'est pas modélisé (seuls ceux de l'Ocre et du Turquoise le sont).

## Niveau 200 : règles des stuffs ✅ joueur (28/12/2026)

Le joueur est niveau 200. Ces règles **remplacent** celles du 29/11/2026 (section suivante), sauf la lecture des dégâts qui reste valable. Code : `outils/regles_200.mjs`. Le niveau 199 ne change pas.

- **Personnage** : 1 050 PV de base + 100 de parchemin, 995 points de caractéristiques, jets max, parchemins 100. **Tous les niveaux d'objets** comptent.
- **PA / PM** : **12 PA et 6 PM**. L'Offensif est toujours à 6 PM. L'Équilibré peut passer à **5 PM seulement s'il fait au moins +10 %** de dégâts par rapport au meilleur stuff à 6 PM de la même voie et de la même version d'exo (✅ joueur, 29/12/2026 ; la veille, aucun 5 PM). La règle des +5 % reste celle du niveau 199.
- **Offensif** : aucun minimum de PV ni de résistance. **Équilibré** : au moins **4 000 PV**, **30 %** de résistance moyenne sur les cinq éléments (✅ joueur, 29/12/2026 ; 25 % avant), aucune résistance % négative.
- **Dofus Ocre** toujours porté. **Portée** jamais négative (comme au niveau 199) : les combos sont calculés avec la portée de base des sorts.
- **Exos** : 4 versions de chaque stuff (sans exo, exo PA, exo PM, exo PA + PM). Forgemagie **globale** : +1 PA et / ou +1 PM sur le total du personnage, sans désigner d'objet ; le joueur choisit lui-même où la mettre (✅ 28/12/2026). Les autres lignes restent au jet max ; l'exo compte dans le maximum de 12 PA / 6 PM.
- **Interdits partout** : légendaires (`isLegendary`), prysmaradites (le joueur en ajoutera une selon la situation), Dolmanax, les deux Vulbis, Argenté Scintillant, Sylvestre, Tacheté, Nébuleux, Ivoire, Ébène, Domakuro, Abyssal, Sakochère, Kwaltess, Kougnard, Monture du Vénérable.
- **Objets de Zuhul interdits** (✅ joueur, 29/12/2026) : trop chers, premiers prix à 30 millions de kamas. 18 objets sortis en décembre 2026 (numéros DofusDB 34737 à 34754) : Cendres de Guira, Reliques d'Elil, Souvenirs de Ninma, Trésors d'Utu, Stigmates d'Eresh et Vestiges de Tiama. À rouvrir quand les prix auront baissé (`TROP_CHERS` de `outils/regles_200.mjs`).
- **Arcaniste, Pugiliste, Impétueux, Barbare** : interdits en Équilibré, un seul au plus en Offensif.
- **Autorisés** : Ocre, Turquoise, Pourpre, Dofus des Glaces, Émeraude, et les montures dans la case du familier.
- **Effet 2897 « #2 #1 max. »** (« 7 PA max. » ou « 4 PM max. ») : Parure de Mandragon, Parure d'Ombrâme, Ailes de Zéphyvernes et Sandales Thalassydres sont exclus.
- **Dracorunes** (3.8) : ignorées dans le calcul des stuffs.
- **Conditions** : seules les conditions de caractéristiques, de PA / PM et de panoplie (`pk`) sont acceptées ; toute autre condition exclut l'objet.
- **Note d'un stuff** : moyenne des 4 anciens combos **sans coup d'arme** (T1 à 13 et 12 PA, T2 à 22 et 23 PA), sans Glas et sans nouvelle recherche, rejoués avec le moteur actuel (`outils/combos-sans-arme/`, `outils/rejouer_sans_arme.mjs`). L'arme ne compte que par ses caractéristiques. Les enchaînements sont gardés même quand ils utilisent un sort hors de l'élément de la voie (Eau-Air, Feu-Air, Feu-Eau, Terre-Eau).
- **Variante « Offensif cac »** (✅ choix du joueur, 30/12/2026) : un stuff peut être publié **en plus** de l'Offensif avec ses propres combos et son coup d'arme. L'Offensif noté sans coup d'arme reste en place. Pour l'instant : Multi, exos PA et PM, **Hache du Chalœil**, 12 PA / 6 PM, mêmes objets interdits et même équilibre (20 %). Combos « simulés », monstre collé au départ.

## Niveau 200 : anciennes règles d'objets et effets des Dofus (29/11/2026)

⚠️ Règles d'objets **remplacées le 28/12/2026** (section précédente). Gardé pour la règle 8 au niveau 200 et pour les effets des Dofus.

Stuffs de l'**arrivée au niveau 200**, pour les 11 voies, mêmes repères qu'au 199. Ces règles ne valent **qu'au niveau 200** : le 199 ne change pas.

- **Objets** : les 26 objets légendaires (`isLegendary` sur DofusDB) sont interdits. Tous les familiers et montiliers sont autorisés, Sakochère comprise, ainsi que les montures. Un familier « légendaire » est un familier normal avec un modificateur légendaire (par exemple Brutalité du Trool) ; ces modificateurs ne sont pas comptés.
- **Prysmaradites** : autorisées. ✅ Correction du joueur (01/12/2026) : une prysmaradite prend **une des 6 cases Dofus / trophées** (pas une case à part), et un stuff en porte **une au plus**. DofusDB va dans ce sens : le type Prysmaradite (217) a le même super-type (13) que Dofus (23) et Trophée (151). Seules leurs caractéristiques permanentes comptent, et leur PA compte dans les 12 PA. Leurs effets déclenchés (tours 1 à 3) sont ignorés : on veut être efficace sur la durée.
- **Trophées à malus de résistance %** (Arcaniste, Pugiliste, Impétueux, Barbare) : un seul par stuff.
- **Dofus autorisés** : Ocre, Turquoise, Pourpre, Glaces, Émeraude, Ivoire, Abyssal, Nébuleux, Ébène, Domakuro, et ceux qui n'ont aucun effet sur le calcul. ✅ 29/11/2026, après la mesure sur Terre-Feu : le joueur garde le **Dofus des Glaces** (dans les deux stuffs Terre-Feu) et le **Nébuleux** (dans l'Offensif).
- **Dofus interdits** : Dolmanax, Vulbis (les deux), Argenté Scintillant, Sylvestre (souvent le dernier obtenu) et Tacheté.
- **Effets des Dofus** : DofusDB les décrit comme un sort lancé par le Dofus (effet 1175, `diceNum` = identifiant du sort).
- **Dommages finaux** : les bonus en % s'**additionnent** (Turquoise, Nébuleux…). Le total s'applique **avant** les résistances du monstre.
- **Pourpre** (« attaqué → +1 % de dommages finaux pendant 2 tours ») : **non compté**, car il dépend trop du monstre.
- **Nébuleux** (« tours impairs +20 % de dommages finaux, tours pairs −10 % ») : dans la recherche des stuffs, il compte **+5 %** sur tous les combos (moyenne des deux tours). Le site laissera choisir : tour impair, tour pair, moyenne ou non équipé.
- **Abyssal** (« début de tour : +1 PM si aucun ennemi au contact, sinon +1 PA ») :
  - combos notés (monstre à distance) : **4 PM** au lieu de 3 ;
  - corps à corps : **13 et 23 PA** ;
  - ce PA ou PM de début de tour dépasse le plafond 12 PA / 6 PM, comme le PA de l'Ocre.
- **Domakuro** (« fin des 4 premiers tours : +16 Dommages jusqu'à la fin du combat, 8 si une attaque, 0 si deux ou plus ») :
  - +16 Dommages aux combos à **22 et 23 PA**, car le set-up n'attaque pas ;
  - rien à 12 et 13 PA, qui se jouent au tour 1.
- **Ébène** (« mêlée → +2 % de dommages à distance, distance → +2 % de dommages en mêlée, pendant 3 tours, 5 cumuls ; les deux dans le tour → la prochaine attaque pose un poison de 16 dans son élément pendant 2 tours ») :
  - modélisé coup par coup ;
  - un coup est **en mêlée** si la cible est sur une case voisine du Xélor (1 case), **à distance** sinon ;
  - le poison compte **un tic**, au début du tour du monstre, comme celui de l'Aiguille : base 16 × (1 + (carac + Puissance)/100) + dommages de l'élément, sans critique.
- **Règle 8 au niveau 200** : chaque coup reçoit son vrai % de dommages mêlée ou distance, au lieu de la moyenne des deux.
- **Cauchemar** (+100 Puissance après des dommages de poussée) : sans effet. Le Xélor n'a pas de sort qui repousse, et nos combos n'ont jamais de dommages de poussée.
- **Ocre et Turquoise** : comme au 199.
- **Autres Dofus** : leurs effets ne jouent pas dans nos combos (boucliers, soins, esquive, invocations, effets sous 20 % de vie).
- **Validation** : si un Dofus autre que l'Ocre, le Turquoise ou le Pourpre apparaît dans tous les stuffs, le joueur doit le valider.

## Stuffs ✅ choix du joueur

- Une voie bi-élément doit rester **équilibrée** : sur un même sort, l'élément le plus fort ne tape pas plus de **10 %** au-dessus de l'autre (choix du 13/11/2026 ; les stuffs de référence Terre-Feu sont à 16 % et 18 %). Raison : s'adapter facilement aux résistances des monstres.
- Toutes les voies (choix du 13/11/2026) : points dans les caractéristiques de la voie (Chance pour l'Eau, Agilité pour l'Air, les quatre pour la multi) ; équilibre à **10 %** pour les bi-éléments et à **20 %** pour la multi ; profil Équilibré : au moins **3 000 PV et PO ≥ 1**, comme Terre-Feu (remplacé le 16/11/2026, voir ci-dessous).
- ✅ **Nouveau profil Équilibré** (repères PvM du joueur, 16/11/2026), pour qu'il se distingue vraiment de l'Offensif : **12 PA / 6 PM** ; **3 500 à 4 500 PV** au total (en dessous, on est fragile en donjon 190+ ; au-dessus, on a pris trop de Vitalité au détriment des dégâts) ; **aucune résistance % négative** sur les cinq éléments (Terre, Feu, Eau, Air, Neutre) et **au moins 20 % de moyenne** sur les cinq (viser 20 à 30 % : on tient sans être un tank). Le reste ne change pas : le moins de dégâts perdus possible sur les combos de la voie. L'Offensif ne change pas. Précisions du 17/11/2026 : **4 500 PV est un repère, pas une limite** (seul le minimum de 3 500 PV est imposé) et la condition **« portée au moins +1 » est retirée**.
- Le score d'un stuff est la moyenne des 4 combos T1 / T2 de la voie : les combos **au corps à corps n'y comptent pas** (choix du 13/11/2026).

## Départ du monstre ✅ choix du joueur (01/12/2026)

- Pour les combos T1 et T2, le monstre part **à 1, 2 ou 4 cases** du Xélor : pour des dégâts maximums, il est toujours à 2 ou 4 cases, et 1 case couvre le monstre collé. Le Xélor part du centre, sans historique : le plateau est symétrique, une case par forme suffit (`CASES_MONSTRE_DEPART` de `moteur/situations.mjs`) : (1,0) ; (2,0) en ligne et (1,1) en diagonale ; (4,0), (3,1) et (2,2).
- Avant : les 32 cases à 4 cases au plus (`CASES_MONSTRE_4`, cases du prototype), gardées pour les tests de référence. Avec 6 départs au lieu de 32, la recherche des combos converge : sur Terre-Feu, un faisceau de 12 000 trouve les mêmes combos qu'un faisceau de 50 000.
- Un combo publié avant le 01/12/2026 peut garder un départ à 3 cases s'il reste le plus fort (Terre-Eau, Feu-Eau Offensif).

## Situation « monstre au corps à corps au départ » ✅ choix du joueur, combos vérifiés en jeu (13/11/2026)

**Retirée du site le 01/12/2026** (choix du joueur) : c'est le combo de la situation normale avec un Espace-temps en plus au début. Le moteur garde la situation et ses règles (tests), mais ses combos ne sont plus cherchés ni publiés.

- **Tours calculés** : le monstre vient de frapper le Xélor, donc l'Ocre ne donne pas son PA de début de tour. On calcule le **T1 à 12 PA** (X pas en Téléfrag) et le **T2 à 22 PA** (X en Téléfrag grâce au set-up, Cadran inutilisé). 3 PM, comme dans les autres combos.
- **Position** : M **collé en ligne** (une des 4 cases voisines, pas la diagonale). Dans le moteur : X en (0,0), M en (1,0).
- **Position précédente du monstre** : il vient de marcher jusqu'au Xélor, donc il en a une. On la place toujours **à l'opposé de X par rapport à M**, en (2,0) : Souvenir ou Sables du Temps l'y renvoient. ✅ Vérifié en jeu : le monstre qui vient de marcher jusqu'au Xélor a bien une position précédente (Souvenir et Espace-temps l'y renvoient).
- **Tacle** : le Xélor ne peut pas **quitter à pied** une case voisine du monstre (option `tacle` du moteur). Il peut s'y arrêter, mais pas en repartir. La marche redevient possible une fois décollé par un sort, ou s'il est **Intaclable** (Momification lancée ce tour). Choix de modélisation : aucun combo actuel ne marche, la règle n'a donc pas été mise à l'épreuve en jeu.

## Variantes en T2

- ✅ Toutes les variantes sont autorisées (sauf Glas, niveau 200), à condition de garder **le même choix de variantes à 22 et à 23 PA**.
- ✅ Plus largement (choix du 13/11/2026) : **un seul jeu de variantes par voie**, pour tous ses combos (T1 à 13 et 12 PA, T2 à 22 et 23 PA, corps à corps), car on ne change pas de variante en plein combat.
- ✅ **Depuis le 18/11/2026 : un jeu de variantes par stuff.** Les combos dépendent du stuff (son arme peut entrer dans les combos) : l'Offensif et l'Équilibré d'une voie ont chacun leurs combos et leur jeu de variantes, qui peuvent différer. Les Équilibrés gardent leur stuff (17-18/11/2026) : seuls leurs combos sont recherchés, avec ou sans coup d'arme. Terre-Feu : un nouveau stuff Offensif peut changer les dégâts affichés, et un combo plus fort est publié « simulé » à côté du combo vérifié en jeu (accord du joueur). Objectif : l'Offensif qui fait le plus de dégâts possible ; pour chaque Équilibré, les combos qui font le plus de dégâts avec son stuff. Fait le 19/11/2026 pour les 11 voies (statut « simulé », à tester en jeu).
- ✅ **Variantes de l'élément de la voie** (règle du joueur, 01/12/2026) : dans une paire de variantes dont un sort tape dans un élément de la voie et l'autre non, on garde celui de la voie, **même si les combos sont moins forts** (Terre-Feu : Poussière et pas Gelure, Eau). Une paire dont les deux sorts sont dans la voie (Terre-Feu : Réfraction / Régulateur) ou tous deux hors de la voie (Terre-Feu : Souvenir / Permutation, Pétrification / Gousset) reste libre. La Multi n'est pas concernée. Code : `bannisHorsVoie` de `outils/degats.mjs`.
- ✅ **Perturbation** est exclue en Terre-Feu seulement (le joueur y garde Rouage) ; elle est autorisée dans les autres voies.

### Hypothèses encore ouvertes ❓

- **Ligne de vue** : approchée par une ligne entre les centres des cases. Les entités bloquent la vue.
- **Rebond de Sables du Temps ou de Dessèchement** quand deux entités sont à égale distance : non modélisé (cas évité).
- ✅ **Tacle et fuite** (règle du joueur, 01/12/2026) : avec **80 de fuite ou moins**, le Xélor ne peut pas quitter à pied une case voisine (en ligne) du monstre, sauf s'il est Intaclable (Momification lancée ce tour) ; au-dessus de 80, il marche librement. **Fuite = Agilité / 10 + fuite des objets et des panoplies** (caractéristique DofusDB 78 ; effets 752 et 754, par exemple Katana de Spiritueur −20). Vérifié par le joueur sur Dofusbook : Terre-Feu Offensif sans Sakochère 41, Air Offensif 94, Air Équilibré 116. Code : `outils/fuite.mjs`. Au 01/12/2026, seuls les deux stuffs Air dépassent 80.
- **Glas** (pour le niveau 200) : +3 de base à chacune de ses 4 lignes par Téléfrag consommé depuis son dernier lancer, au plus 6 (✅ joueur, 29/11/2026 ; voir le tableau des sorts).

## Paires de variantes (une seule variante par paire en combat ; on ne change pas en plein combat)

| Paire | Variante A | Variante B |
|---|---|---|
| 1 | Téléportation (13249) | Astrolabe (13282) |
| 2 | Perturbation (13288) | Rouage (13283) |
| 3 | Souvenir (13281) | Permutation (13285) |
| 4 | Flétrissement (13254) | Aiguille (13244) |
| 5 | Rembobinage (13243) | Rémanence (13255) |
| 6 | Réfraction (13286) | Régulateur (13248) |
| 7 | Complice (13287) | Cadran de Xélor (13258) |
| 8 | Gelure (13245) | Poussière (13257) |
| 9 | Ralentissement (13242) | Sablier de Xélor (13261) |
| 10 | Engrenage (13299) | Compte-goutte (13259) |
| 11 | Flou Temporel (13246) | Conservation (13291) |
| 12 | Distorsion (13289) | Sables du Temps (13292) |
| 13 | Fuite du Temps (13251) | Prémonition (13293) |
| 14 | Rayon Obscur (13253) | Dessèchement (13284) |
| 15 | Paradoxe (13250) | Faille (13295) |
| 16 | Synchro (13247) | Glas (13300, niveau 200) |
| 17 | Pétrification (13290) | Gousset (14651) |
| 18 | Horloge (13256) | Clepsydre (13298) |
| 19 | Frappe de Xélor (13252) | Pendule (13294) |
| 20 | Momification (13260) | Vingt-cinquième Heure (14650) |
| 21 | Raulebaque (13262) | Instabilité (13301) |
| 22 | Désynchronisation (13296) | Espace-temps (13297) |

Le **set-up** impose : Cadran (7), Flou Temporel (11), Rembobinage (5), Prémonition (13), Instabilité (21).

Le joueur préfère **Rouage à Perturbation** (paire 2), car Rouage est plus polyvalent pour générer des Téléfrags.

## Éléments des sorts d'attaque (pour classer par voie)

- **Terre** : Frappe de Xélor, Engrenage, Rouage (vol), Aiguille, Régulateur, Horloge.
- **Feu** : Perturbation (vol), Réfraction, Poussière, Sablier, Sables du Temps, Rayon Obscur.
- **Eau** : Ralentissement, Gelure, Compte-goutte, Permutation (vol), Pétrification, Clepsydre.
- **Air** : Souvenir (vol), Flétrissement, Distorsion, Dessèchement, Pendule, Gousset, Synchro.
- **Multi** : Glas (niveau 200).

Un sort d'un autre élément peut quand même servir dans une voie, pour ses PA rendus ou pour un échange. Souvenir est utilisé en Terre-Feu.
