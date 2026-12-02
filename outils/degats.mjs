// Calcul des dégâts moyens (crits compris) : formule de CLAUDE.md, règle 8.
// Utilisé par l'optimiseur de stuff et par les tests de référence.

// Bases des sorts au niveau 199 (grade le plus haut avec minPlayerLevel ≤ 199), relevées sur DofusDB.
// [élément, [normal min, max], [critique min, max], bonus de crit du sort en %]
// Les variantes « +24 » et « +12 » incluent déjà le bonus de base (Horloge sur cible en Téléfrag,
// Rayon Obscur avec une entité en Téléfrag).
export const SORTS = {
  sab1:    ['F', [10, 12], [13, 15], 5],   // Sablier, coup immédiat
  sab2:    ['F', [23, 25], [28, 30], 5],   // Sablier, explosion
  frappe:  ['T', [22, 25], [26, 30], 10],  // Frappe de Xélor
  refr:    ['F', [16, 18], [19, 22], 5],   // Réfraction
  pert:    ['F', [23, 26], [28, 31], 10],  // Perturbation
  eng:     ['T', [22, 24], [26, 29], 10],  // Engrenage
  pous:    ['F', [29, 32], [35, 38], 15],  // Poussière
  sables:  ['F', [33, 36], [40, 43], 15],  // Sables du Temps
  souv:    ['A', [10, 12], [13, 15], 5],   // Souvenir
  horl24:  ['T', [47, 49], [52, 54], 15],  // Horloge, cible en Téléfrag (+24)
  rouage:  ['T', [20, 22], [24, 26], 15],  // Rouage
  rayon12: ['F', [43, 46], [49, 53], 15],  // Rayon Obscur, 1 Téléfrag (+12)
};

// Combos par voie : nombre de lancers de chaque ligne de dégâts.
// Terre-Feu : voir docs/RESULTATS_REFERENCE.md. Les autres voies sont à ajouter (ROADMAP, étape 3).
export const VOIES = {
  'terre-feu': {
    combos: {
      // T1 dissocié le 13/11/2026 : 13 PA (Ocre actif) et 12 PA (Ocre inactif), tous deux vérifiés en jeu.
      T1_13:  { eng: 1, sables: 1, pous: 1, sab1: 1, rayon12: 1, souv: 1, refr: 1, sab2: 1 },
      T1_12:  { sab1: 1, eng: 1, sables: 1, pous: 1, refr: 2, souv: 1, sab2: 1 },
      // T2 retenu le 12/11/2026 (départ à 4 cases, Rouage puis marche de 2 PM).
      T2_22:  { pous: 1, sab1: 1, rayon12: 1, sables: 1, horl24: 1, sab2: 1, rouage: 1, eng: 1, souv: 1, refr: 1, frappe: 1 },
      T2_23:  { pous: 1, sab1: 1, rayon12: 1, sables: 1, horl24: 2, sab2: 1, rouage: 1, eng: 1, souv: 1, refr: 1 },
    },
    elementsPoints: ['T', 'F'], // caractéristiques où vont les 990 points
    ecart: 10,                  // équilibre entre éléments, en % (✅ choix du joueur)
    sansPerturbation: true,     // le joueur garde Rouage en Terre-Feu
  },
};
// Les autres voies (✅ choix du joueur, 13/11/2026) : points dans les caractéristiques de la voie ; équilibre à 10 %
// pour les bi-éléments, 20 % pour la multi ; Perturbation autorisée. Leurs combos sont calculés par
// outils/pilote_voies.mjs et passés à l'optimiseur avec --combos (fichier JSON).
for (const [voie, el, ecart] of [
  ['terre-eau', 'TE', 10], ['terre-air', 'TA', 10], ['feu-eau', 'FE', 10], ['feu-air', 'FA', 10], ['eau-air', 'EA', 10],
  ['terre', 'T', 0], ['feu', 'F', 0], ['eau', 'E', 0], ['air', 'A', 0], ['multi', 'TFEA', 20],
]) VOIES[voie] = { combos: null, elementsPoints: [...el], ecart, sansPerturbation: false };

// Variantes de l'élément de la voie (✅ règle du joueur, 01/12/2026) : dans une paire de variantes dont un sort tape dans
// un élément de la voie et l'autre non, on garde celui de la voie, même s'il fait moins de dégâts (Terre-Feu : Poussière
// et pas Gelure). Une paire dont les deux sorts sont dans la voie, ou tous deux hors de la voie, reste libre. Multi : rien.
// Renvoie les sorts à bannir de la recherche des combos.
export function bannisHorsVoie(voie) {
  const els = new Set(VOIES[voie].elementsPoints), parPaire = {};
  for (const [k, s] of Object.entries(SP)) if (DMG[k]) (parPaire[s.p] ||= []).push(k);
  return Object.values(parPaire).flatMap((l) => {
    const dans = l.filter((k) => els.has(DMG[k][0]));
    return dans.length && dans.length < l.length ? l.filter((k) => !els.has(DMG[k][0])) : [];
  });
}

// Lignes de dégâts du moteur de combat : « Sort|bonus de base », par exemple « Horloge|24 » ou « SablierBoom|0 »
// (voir lignesCombo dans moteur/simulateur.mjs). Mêmes bases et bonus de crit que le moteur.
import { SP, DMG } from '../moteur/sorts.mjs';
import { degatsLigneArme, puissanceMaitrise, degatsPoussee, comboJouableAvec } from '../moteur/armes.mjs';
// Coup d'arme : « Arme|<contact par ligne>|<Maîtrise d'Arme> » (moteur/simulateur.mjs, castArme), évalué avec l'arme
// portée (arme du moteur, moteur/armes.mjs). Avec une autre arme que celle du combo (sans déplacement, voir
// comboJouableAvec), toutes ses lignes sont à la distance de la première ligne du combo.
// « Poussee|k » : dommages de poussée, k cases restantes.
// Troisième champ d'une ligne de sort (01/12/2026) : cases entre le monstre et le centre de la zone (dégressivité,
// « Poussiere|0|1 » : −10 %) ; absent = pleins dégâts.
export function ligneMoteur(cle, s, resist = null, arme = null) {
  const [nom, x, y] = cle.split('|'), extra = +x || 0;
  if (nom === 'Arme') {
    if (!arme) throw new Error(`Coup d'arme sans arme : ${cle}`);
    const pArme = y === '1' ? puissanceMaitrise(s) : 0, lignes = arme.effets.filter((e) => e.type === 'degats');
    let moyenne = 0;
    lignes.forEach((e, i) => { moyenne += degatsLigneArme(e, arme, s, { melee: (x.length === lignes.length ? x[i] : x[0]) === '1', pArme, resist }).moyenne; });
    return { moyenne };
  }
  if (nom === 'Poussee') return { moyenne: degatsPoussee(s, extra, s.niveau ?? 199) }; // niveau 200 : stats.niveau (29/11/2026)
  if (nom === 'Glas') {
    const k = extra; let tot = 0, normal = 0, crit = 0;
    for (const el of 'TFAE') {
      const r = degatsLigne(el, [3 + 3 * k, 3 + 3 * k], [4 + 3 * k, 4 + 3 * k], 5, s, { resist, degressif: +y || 0 });
      tot += r.moyenne; normal += r.normal; crit += r.crit;
    }
    return { moyenne: tot, normal, crit };
  }
  if (!DMG[nom]) throw new Error(`Ligne de dégâts inconnue : ${cle}`);
  const [el, n, c] = DMG[nom];
  return degatsLigne(el, n, c, SP[nom] ? SP[nom].cb : 5, s, { extra, resist, degressif: +y || 0 });
}

// Anciens combos (remplacés), gardés pour les tests de non-régression. Ils ne comptent pas dans le score des stuffs.
export const ANCIENS_COMBOS = {
  'terre-feu': {
    T1:    { sab1: 1, eng: 1, sables: 1, pous: 1, refr: 2, souv: 2, sab2: 1 }, // ancien T1 à 13 PA (2e Souvenir en bonus)
    T2_22: { eng: 2, sab1: 1, horl24: 2, sables: 1, sab2: 1, pous: 1, souv: 1, rouage: 1, refr: 1 },
    T2_23: { eng: 1, sab1: 1, horl24: 2, sables: 1, sab2: 1, pous: 1, souv: 1, rayon12: 1, refr: 2 },
  },
};

// La formule est partagée avec le moteur de combat : moteur/formule.mjs.
import { degatsLigne, CARAC, DO, TURQUOISE, multiplicateursTurquoise, NEBULEUX, finauxNiveau200 } from '../moteur/formule.mjs';
export { CARAC, DO };

// s : stats finales { fo, int, cha, agi, pui, doT, doF, doE, doA, doN, crit, doCrit, sorts, dist, melee }
// Les dommages d'élément doivent déjà inclure les « Dommages » génériques.
// resist (optionnel) : { T: {pct, fixe}, ... }  — ordre validé par le joueur : fixe, puis %.
export function ligne(cle, s, resist = null) {
  const [el, n, c, cb] = SORTS[cle];
  return degatsLigne(el, n, c, cb, s, { resist });
}

// Lignes d'un combo comparées sans tenir compte du nombre de lignes de l'arme (28/11/2026). Un combo trouvé avec une arme
// et joué avec une autre (comboJouableAvec) garde dans sa fiche la clé de l'arme d'origine (« Arme|111|0 » pour le
// Katana de Spiritueur, 3 lignes) alors que le rejeu avec l'arme portée donne la sienne (« Arme|1|0 », Épée d'Otomaï,
// 1 ligne). Si tous les contacts sont égaux, les deux clés valent la même chose avec n'importe quelle arme (ligneMoteur :
// toutes ses lignes à la distance du premier contact) : on les ramène à un seul contact. Sert aux contrôles de rejeu.
export const cleComparable = (k) => k.replace(/^Arme\|(\d)\1*\|/, 'Arme|$1|');
export const lignesComparables = (l) => JSON.stringify(Object.entries(Object.entries(l).reduce((o, [k, n]) => {
  const c = cleComparable(k); o[c] = (o[c] || 0) + n; return o;
}, {})).sort());

// comboDef : { ligne: nombre de coups }, avec les clés de SORTS (Terre-Feu historique) ou celles du moteur (« Sort|bonus »).
// arme : arme du moteur portée par le stuff (nécessaire si le combo frappe à l'arme).
export function combo(comboDef, s, resist = null, arme = null) {
  let total = 0;
  for (const [cle, nb] of Object.entries(comboDef)) total += nb * (cle.includes('|') ? ligneMoteur(cle, s, resist, arme) : ligne(cle, s, resist)).moyenne;
  return total;
}

// ---------- Dofus Turquoise (24/11/2026) ----------
// Effet spécial donné par le joueur (DofusDB ne le décrit pas). Règle et hypothèses : moteur/formule.mjs
// (multiplicateursTurquoise), partagée avec le site. stats.turquoise = 1 si le stuff porte le Turquoise.
export { TURQUOISE };
// Chance de critique d'un coup (même règle que les dégâts) ; 0 pour les dommages de poussée.
export function probaCritique(cle, s, arme = null) {
  const [nom] = cle.split('|');
  if (nom === 'Poussee') return 0;
  if (nom === 'Arme') return arme && arme.cc > 0 ? Math.min(100, arme.cc + (s.crit || 0)) / 100 : 0;
  if (nom === 'Glas') return Math.min(100, (s.crit || 0) + 5) / 100;
  if (!DMG[nom]) return Math.min(100, (s.crit || 0) + 5) / 100; // anciennes clés Terre-Feu (SORTS) : non utilisées ici
  return Math.min(100, (s.crit || 0) + (SP[nom] ? SP[nom].cb : 5)) / 100;
}
// Dégâts moyens d'un combo donné dans l'ordre de ses coups (sequence : [« Sort|bonus », …], voir sequenceCombo dans
// moteur/simulateur.mjs), avec le bonus du Turquoise si le stuff le porte. Sans Turquoise : exactement combo(lignes).
export function comboOrdonne(sequence, s, resist = null, arme = null) {
  const memo = new Map(), val = (k) => { if (!memo.has(k)) memo.set(k, ligneMoteur(k, s, resist, arme).moyenne); return memo.get(k); };
  if (!s.turquoise) return sequence.reduce((a, k) => a + val(k), 0);
  const m = multiplicateursTurquoise(sequence.map((k) => ({ pc: probaCritique(k, s, arme), bonus: !k.startsWith('Poussee|') })));
  return sequence.reduce((a, k, i) => a + val(k) * m[i], 0);
}
// ---------- Niveau 200 : effets des Dofus (✅ règles du joueur, 29/11/2026, docs/MECANIQUES.md) ----------
// Seulement si stats.niveau vaut 200 (le niveau 199 ne change pas). Drapeaux posés par l'optimiseur (mode n200) :
// turquoise, nebuleux, ebene, domakuro, abyssal (l'Abyssal ne change que les départs des combos : 4 PM).
//  - dommages finaux : bonus additionnés (Turquoise, Nébuleux), appliqués avant les résistances ;
//  - Nébuleux : +20 % aux tours impairs, −10 % aux tours pairs ; +5 % en moyenne pour la recherche des stuffs
//    (stats.nebuleuxCas : 'impair', 'pair', 'moyenne' ou 'aucun', choix du site) ;
//  - Domakuro : +16 Dommages aux combos à 22 et 23 PA (et au corps à corps du T2), le set-up n'attaquant pas ;
//  - Ébène : un coup en mêlée (monstre sur une case voisine) donne +2 % de dommages à distance aux coups suivants, un
//    coup à distance +2 % de dommages en mêlée (5 cumuls chacun) ; après une attaque en mêlée ET une à distance, l'attaque
//    suivante pose un poison de 16 dans son élément : un tic compté, 16 × (1 + (carac + Puissance)/100) + dommages de
//    l'élément, sans critique ni multiplicateur, puis résistances (une fois par combo, relance de 2 tours) ;
//  - chaque coup reçoit son % de dommages mêlée ou distance (au lieu de la moyenne des deux, règle 8).
// Les dégâts déclenchés (explosion du Sablier, poison de l'Aiguille, poussée) ne sont pas des attaques pour l'Ébène.
export { NEBULEUX }; // défini dans moteur/formule.mjs (copié sur le site, 01/12/2026)
export const EFFETS_200 = { domakuro: 16, ebeneParCumul: 2, ebeneCumulsMax: 5, poisonEbene: 16 };
const SITUATIONS_T2 = new Set(['T2_22', 'T2_23', 'CAC_T2']);
const DECLENCHES = new Set(['Poussee', 'SablierBoom', 'Aiguille']);
const estAttaque = (k) => !DECLENCHES.has(k.split('|')[0]);
const avecDommages = (s, v) => ({ ...s, doT: (s.doT || 0) + v, doF: (s.doF || 0) + v, doE: (s.doE || 0) + v, doA: (s.doA || 0) + v, doN: (s.doN || 0) + v });
// Un coup (clé du moteur) au niveau 200 : melee (coup en mêlée), s2 : stats avec les cumuls de l'Ébène, finaux.
function coup200(cle, s2, { resist, arme, melee, finaux }) {
  const [nom, x, y] = cle.split('|'), extra = +x || 0;
  if (nom === 'Arme') {
    if (!arme) throw new Error(`Coup d'arme sans arme : ${cle}`);
    const pArme = y === '1' ? puissanceMaitrise(s2) : 0, lignes = arme.effets.filter((e) => e.type === 'degats');
    return lignes.reduce((a, e, i) => a + degatsLigneArme(e, arme, s2, { melee: (x.length === lignes.length ? x[i] : x[0]) === '1', pArme, resist, finaux }).moyenne, 0);
  }
  if (nom === 'Poussee') return degatsPoussee(s2, extra, s2.niveau ?? 199);
  const dm = melee ? s2.melee || 0 : s2.dist || 0;
  if (nom === 'Glas') {
    const b = [3 + 3 * extra, 3 + 3 * extra], bc = [4 + 3 * extra, 4 + 3 * extra];
    return ['T', 'F', 'A', 'E'].reduce((a, el) => a + degatsLigne(el, b, bc, 5, s2, { resist, dm, finaux, degressif: +y || 0 }).moyenne, 0);
  }
  if (!DMG[nom]) throw new Error(`Ligne de dégâts inconnue : ${cle}`);
  const [el, n, c] = DMG[nom];
  return degatsLigne(el, n, c, SP[nom] ? SP[nom].cb : 5, s2, { extra, resist, dm, finaux, degressif: +y || 0 }).moyenne;
}
// Poison de l'Ébène posé par l'attaque `cle`, dans son élément (Glas et « meilleur élément » : le plus fort).
function poisonEbene(cle, s, resist, arme) {
  const tic = (el) => {
    const v = EFFETS_200.poisonEbene * (1 + ((s[CARAC[el]] || 0) + (s.pui || 0)) / 100) + (s[DO[el]] || 0);
    const r = resist && resist[el];
    return r ? Math.max(0, (v - (r.fixe || 0)) * (1 - (r.pct || 0) / 100)) : v;
  };
  const nom = cle.split('|')[0];
  let els = ['T', 'F', 'E', 'A', 'N'];
  if (DMG[nom]) els = [DMG[nom][0]];
  if (nom === 'Glas') els = ['T', 'F', 'A', 'E'];
  if (nom === 'Arme' && arme) { const e = arme.effets.find((x) => x.type === 'degats'); if (e && e.el !== 'meilleur') els = [e.el]; }
  return Math.max(...els.map(tic));
}
// Dégâts moyens d'un combo au niveau 200 (c : { sequence, melee }) ; situation : clé de la situation (T1_13…).
export function combo200(c, s, { resist = null, arme = null, situation = null } = {}) {
  if (!c.sequence) throw new Error("Niveau 200 : il faut l'ordre des coups du combo (sequence)");
  const seq = c.sequence, mel = c.melee || seq.map(() => 0);
  const st = s.domakuro && SITUATIONS_T2.has(situation) ? avecDommages(s, EFFETS_200.domakuro) : s;
  const fin = finauxNiveau200(seq.map((k) => ({ pc: probaCritique(k, st, arme), bonus: !k.startsWith('Poussee|') })), s, s.nebuleuxCas || 'moyenne');
  const max = EFFETS_200.ebeneParCumul * EFFETS_200.ebeneCumulsMax;
  let bm = 0, bd = 0, aMelee = false, aDist = false, pret = false, pose = false, total = 0;
  seq.forEach((k, i) => {
    const melee = mel[i] === 1;
    const s2 = s.ebene ? { ...st, melee: (st.melee || 0) + bm, dist: (st.dist || 0) + bd } : st;
    total += coup200(k, s2, { resist, arme, melee, finaux: fin[i] });
    if (!s.ebene || !estAttaque(k)) return;
    if (pret && !pose) { total += poisonEbene(k, st, resist, arme); pose = true; }
    if (melee) { bd = Math.min(max, bd + EFFETS_200.ebeneParCumul); aMelee = true; } else { bm = Math.min(max, bm + EFFETS_200.ebeneParCumul); aDist = true; }
    if (aMelee && aDist) pret = true;
  });
  return total;
}

// Dégâts d'un combo d'un jeu ({ lignes, coups, sequence? }). Avec le Turquoise, l'ordre des coups est obligatoire.
// situation (clé T1_13…) : utile au niveau 200 seulement (Domakuro).
export function comboJeu(c, s, resist = null, arme = null, situation = null) {
  if (s.niveau === 200) return combo200(c, s, { resist, arme, situation });
  if (!s.turquoise) return combo(c.lignes, s, resist, arme);
  if (!c.sequence) throw new Error("Stuff avec le Dofus Turquoise : il faut l'ordre des coups du combo (sequence)");
  return comboOrdonne(c.sequence, s, resist, arme);
}

// Jeux de combos candidats (18/11/2026). Un jeu = les combos des situations notées, trouvés ensemble (même jeu de
// variantes) avec une arme ou sans : { nom, arme (nom de l'arme qui frappe dans ses combos, ou null),
// combos: { situation: { lignes, coups } } }. Un jeu est jouable avec l'arme du stuff si chacun de ses coups d'arme
// l'est (moteur/armes.mjs, comboJouableAvec). Le stuff est noté sur le meilleur jeu jouable.
// Renvoie { score : moyenne des situations du jeu retenu, choix : indice du jeu, degats : { situation: dégâts } }.
export const jouable = (jeu, arme) => Object.values(jeu.combos).every((c) => comboJouableAvec(c.coups, jeu.arme, arme));
// Niveau 200 : un jeu cherché avec l'Abyssal (jeu.abyssal : 4 PM) n'est jouable que par un stuff qui le porte.
export function meilleurJeu(jeux, s, arme = null, resist = null) {
  let best = { score: -Infinity, choix: -1, degats: {} };
  jeux.forEach((jeu, i) => {
    if (!jouable(jeu, arme) || (jeu.abyssal && !s.abyssal)) return;
    const degats = Object.fromEntries(Object.entries(jeu.combos).map(([k, c]) => [k, comboJeu(c, s, resist, arme, k)]));
    const v = Object.values(degats), score = v.reduce((a, b) => a + b, 0) / v.length;
    if (score > best.score) best = { score, choix: i, degats };
  });
  if (best.choix < 0) best.score = 0;
  return best;
}

// Score d'un stuff pour une voie : moyenne des combos de la voie (combos : ceux de VOIES, ou ceux passés en paramètre).
export function scoreVoie(voie, s, resist = null, combos = null, arme = null) {
  const cs = Object.values(combos || VOIES[voie].combos);
  return cs.reduce((a, c) => a + combo(c, s, resist, arme), 0) / cs.length;
}
