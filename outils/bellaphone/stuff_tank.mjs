// Stuff tank Bellaphone (nouvelle classe), voie Ivoire, PvM, niveau 140 (demande du joueur du 01/12/2026).
// Outil à part : ne modifie ni l'optimiseur du Xélor (outils/optimiseur_stuff.mjs) ni ses tests.
//
// ⚠️ Aucune donnée de sort du Bellaphone n'est lue ni affichée (le joueur ne veut pas se spoiler la classe).
//
// Choix du joueur (01/12/2026) :
//   - niveau 140 : équipements de niveau ≤ 140 (outils/bellaphone/donnees/, récupérés par recuperer.mjs) ; familiers,
//     montures, Dofus et trophées de niveau ≤ 140 (data/current/) ;
//   - au moins 10 PA / 5 PM ; Dofus Émeraude imposé ; Casque Dragoeuf libre ; Gelano exo PM du joueur (+1 PA +1 PM) ;
//   - objets : mode habituel sans Sakochère (sans Dolmanax, Vulbis, Dofus des Glaces, Arcaniste, Pugiliste, Impétueux,
//     Barbare, Ciseaux du Destin, Sakochère, Kwaltess, Kougnard, Monture du Vénérable, montures « Sauvage ») ;
//   - points de caractéristiques répartis par l'outil (élément de la voie, Vitalité, Agilité pour le tacle) ;
//   - frappe mesurée sur un sort FICTIF (celui de l'optimiseur Xélor : base 22-25, critique 26-30, 10 % de critique) ;
//   - score pondéré : poids × ln(PV effectifs) + poids × ln(tacle) + poids × ln(frappe). Avec des logarithmes, un poids
//     dit combien vaut 1 % de plus : frappe 0,5 = 1 % de frappe vaut 0,5 % de PV effectifs.
//
// Hypothèses (à confirmer par le joueur, rien de tout ça n'est validé en jeu pour le Bellaphone) :
//   - PV de base = 50 + 5 × niveau (1 045 au niveau 199, comme le Xélor) + Vitalité (parchemin compris) ;
//   - 7 PA et 3 PM de base au niveau 140 ; parchemins : 50 Vitalité, 50 Agilité par défaut (✅ joueur, 02/12/2026), rien
//     ailleurs (les 12 résultats de resultats/ ont été calculés avec 100 partout : --parchemins "fo:100,int:100,…") ;
//   - 5 points de caractéristiques par niveau (695 au niveau 140) ; Vitalité 1 point = 1 ; Force, Intelligence, Chance,
//     Agilité : barème de CLAUDE.md (1, puis 2 au-delà de 100, 3 au-delà de 200…) ;
//   - tacle = Agilité / 10 + tacle des objets ; fuite = Agilité / 10 + fuite des objets ;
//   - Bellaura Ivoire : +4 % de résistance sur les cinq éléments (✅ joueur, 02/12/2026 ; bêta DofusDB, sort 33271, niveau de
//     sort 87100, effet 1076 « #1% Résistance », valeur 4, sur le lanceur et ses alliés ; elle peut changer à la sortie).
//     Avant : environ 10 % (estimation du joueur, valeur pas encore chiffrée par
//     Ankama) ; résistance % plafonnée à 50 % ;
//   - PV effectifs : moyenne sur les cinq éléments des dégâts subis par un coup de référence de 300 (fixe, puis %).
//
// Usage : node outils/bellaphone/stuff_tank.mjs --element air --poids "1,0.25,0.5" [--essais 6 --iter 40000 --ils 300]
//         --bellaura 4   --coup 300   --pa 10   --pm 5   --niveau 140   --impose "Casque Dragoeuf"   --sortie f.json
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { degatsLigne } from '../../moteur/formule.mjs';
import { parseCond, atomes, evalCond, comparer } from '../conditions.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, t) => (x.startsWith('--') ? [...a, [x.slice(2), t[i + 1]?.startsWith('--') || t[i + 1] === undefined ? true : t[i + 1]]] : a), []));
const ELEMENTS = { terre: 'fo', feu: 'int', eau: 'cha', air: 'agi' };
const [wE, wT, wF] = String(args.poids || '1,0.25,0.5').split(',').map(Number);
// Tranches de niveau (✅ joueur, 10/12/2026) : --tranche N. Objets de niveau ≤ N + 9 (≤ 200 pour la tranche 200) ; le
// personnage est calculé au niveau de l'objet le plus haut du stuff (Dofus, trophées et familiers compris), jamais sous N :
// points de caractéristiques, PV, PA de base (6 avant le niveau 100, 7 ensuite) et coup de référence (2 × niveau + 20,
// soit 300 au niveau 140) en dépendent. Dofus Émeraude imposé à partir de la tranche 100. Sans --tranche : niveau fixe
// (--niveau, 140 par défaut), 7 PA de base, coup de 300, comme les calculs du 02/12/2026.
const TRANCHE = args.tranche ? +args.tranche : null;
const CFG = {
  element: args.element || 'air', niveau: args['niveau-objets'] ? +args['niveau-objets'] : TRANCHE ? Math.min(200, TRANCHE >= 200 ? 200 : TRANCHE + 9) : +(args.niveau || 140), paMin: +(args.pa || 10), pmMin: +(args.pm || 5),
  bellaura: +(args.bellaura ?? 4), coup: +(args.coup || 300), plafondRes: 50,
  essais: +(args.essais || 6), iter: +(args.iter || 40000), ils: +(args.ils || 300), graine: +(args.graine || 1),
  impose: args.impose ? String(args.impose).split(';') : [],
};
if (!ELEMENTS[CFG.element]) { console.error('Élément : terre, feu, eau ou air'); process.exit(1); }
const CAR = ELEMENTS[CFG.element];
// Niveau du personnage pour le stuff évalué (fixé au début de evaluer) et ce qui en dépend.
let NIV = CFG.niveau, POINTS = 5 * (NIV - 1), COUP = CFG.coup, PA_BASE = 7;
function fixerNiveau(etat) {
  if (!TRANCHE) return;
  NIV = Math.min(200, Math.max(TRANCHE, ...etat.map((x) => x?.niveau || 0)));
  POINTS = 5 * (NIV - 1); PA_BASE = NIV >= 100 ? 7 : 6; COUP = args.coup ? CFG.coup : 2 * NIV + 20;
}
// Parchemins (✅ joueur, 02/12/2026) : 50 Vitalité et 50 Agilité, rien ailleurs. --parchemins "vit:50,agi:50,fo:0,…"
const PARCH = { fo: 0, int: 0, cha: 0, agi: 0, vit: 0, sag: 0, ...Object.fromEntries(String(args.parchemins || "vit:50,agi:50").split(",").map((x) => x.split(":")).map(([k, v]) => [k, +v])) };

// ---------- Données ----------
const lire = (f) => JSON.parse(readFileSync(f, 'utf8')).data;
const CUR = join(HERE, '..', '..', 'data', 'current'), BAS = join(HERE, 'donnees');
const TYPES_AUTRES = [18, 121, 23, 151, 331, 332, 333];
// Équipements : niveau ≤ 159 dans outils/bellaphone/donnees/ (recuperer.mjs --niveau-max 159), 160 à 200 dans data/current/.
const ITEMS = [...lire(join(BAS, 'items.json')), ...lire(join(CUR, 'items.json')).filter((i) => TYPES_AUTRES.includes(i.typeId) || i.level >= 160)];
const SETS = new Map(lire(join(BAS, 'item-sets.json')).map((s) => [s.id, s]));
const EFFECTS = new Map(lire(join(CUR, 'effects.json')).map((e) => [e.id, e]));
const nom = (o) => (o?.name?.fr ?? o?.name ?? `#${o?.id}`);

const CH = { 1: 'pa', 23: 'pm', 19: 'po', 10: 'fo', 15: 'int', 13: 'cha', 14: 'agi', 11: 'vit', 12: 'sag', 25: 'pui', 18: 'crit', 16: 'do',
  88: 'doT', 89: 'doF', 90: 'doE', 91: 'doA', 92: 'doN', 86: 'doCrit', 123: 'sorts', 120: 'dist', 125: 'melee',
  33: 'rT', 34: 'rF', 35: 'rE', 36: 'rA', 37: 'rN', 54: 'fT', 55: 'fF', 56: 'fE', 57: 'fA', 58: 'fN',
  79: 'tacle', 78: 'fuite', 87: 'rCrit', 85: 'rPou', 27: 'esqPA', 28: 'esqPM', 44: 'ini', 49: 'soins' };
const RES = ['rT', 'rF', 'rE', 'rA', 'rN'], FIX = ['fT', 'fF', 'fE', 'fA', 'fN'];
const NOMS_EL = ['terre', 'feu', 'eau', 'air', 'neutre'];
const KEYS = [...new Set(Object.values(CH))];
// Meilleur jet, comme l'optimiseur Xélor (malus : le plus petit, ✅ validé le 17/11/2026).
function valeur(e) {
  const k = CH[e.characteristic];
  if (!k) return null;
  const desc = EFFECTS.get(e.effectId)?.description;
  const neg = String(desc?.fr ?? desc ?? '').trim().startsWith('-');
  const hi = Math.max(e.from || 0, e.to || 0), mags = [e.from, e.to].filter(Boolean).map(Math.abs);
  return [k, neg ? -(mags.length ? Math.min(...mags) : 0) : hi];
}
// Effet 2897 « #2 #1 max. » (10/12/2026) : plafond d'une caractéristique tant que l'objet est porté ; from = −(id de la
// caractéristique), to = −(maximum). Parure de Mandragon et Parure d'Ombrâme : 7 PA max (✅ joueur : « PA <= 7 » en jeu,
// Dofusbook affiche à tort des PM) ; Sandales Thalassydres et Ailes de Zéphyvernes : 4 PM max.
// Panoplie Malédiction de Cire Momore (niveau 200) : PM, Portée et Invocation max. selon le nombre d'objets ; seuls les
// plafonds de PA et de PM changent le score (Portée et Invocation : gardés, sans effet).
const PLAFONDS = { 1: 'capPA', 23: 'capPM', 19: 'capPO', 26: 'capInvo' };
const EST_PLAFOND = (k) => k.startsWith('cap');
function stats(effects) {
  const s = {};
  for (const e of effects || []) {
    if (e.effectId === 2897) {
      const k = PLAFONDS[-e.from];
      if (!k) throw new Error(`Plafond (effet 2897) sur une caractéristique non gérée : ${-e.from}`);
      s[k] = Math.min(s[k] ?? Infinity, -e.to); continue;
    }
    const v = valeur(e); if (v) s[v[0]] = (s[v[0]] || 0) + v[1];
  }
  return s;
}

// ---------- Candidats ----------
const ARMES = [2, 3, 4, 5, 6, 7, 8, 19, 21, 22, 114, 271];
const SLOT_DE_TYPE = { 16: 'coiffe', 1: 'amulette', 9: 'anneau', 10: 'ceinture', 11: 'bottes', 17: 'cape', 81: 'cape', 82: 'bouclier',
  18: 'familier', 121: 'familier', 331: 'familier', 332: 'familier', 333: 'familier', 23: 'dofus', 151: 'dofus', ...Object.fromEntries(ARMES.map((t) => [t, 'arme'])) };
const SLOTS = ['coiffe', 'amulette', 'anneau1', 'anneau2', 'ceinture', 'bottes', 'cape', 'arme', 'bouclier', 'familier',
  'dofus1', 'dofus2', 'dofus3', 'dofus4', 'dofus5', 'dofus6'];
const famille = (s) => s.replace(/\d$/, '');
// Conditions : seules les conditions de caractéristiques (vérifiées sur le total) et pk (trophées) sont gérées ;
// toute autre condition (quête, alignement, métier, MJ, nom, abonnement, objet possédé…) exclut l'objet par prudence.
const COND_STAT = { CS: 'fo', CI: 'int', CC: 'cha', CA: 'agi', CV: 'vit', CW: 'sag', CP: 'pa', CM: 'pm' };
const EXCLUS = /Dolmanax|Vulbis|Dofus des Glaces|Arcaniste|Pugiliste|Impétueux|Barbare|Ciseaux du Destin/i;
const EXCLUS_SAKO = /^(Sakochère|Kwaltess|Kougnard|Monture du Vénérable)$/;
// Objets retirés du jeu (✅ joueur, 10/12/2026) : le Platypus n'est plus disponible.
const RETIRES = /^(Platypus)$/;
const exclusions = {};
function exclu(it) {
  if (it.level > CFG.niveau) return 'niveau';
  if (/\bMJ\b/.test(nom(it))) return 'MJ';
  const cle = atomes(parseCond(it.criterions || '')).find((a) => !COND_STAT[a.cle] && a.cle !== 'pk');
  if (cle) return `condition ${cle.cle}`;
  if (EXCLUS.test(nom(it))) return 'mode sans';
  if (RETIRES.test(nom(it))) return 'retiré du jeu';
  if (EXCLUS_SAKO.test(nom(it)) || ([331, 332, 333].includes(it.typeId) && /Sauvage/i.test(nom(it)))) return 'sans Sakochère';
  return null;
}
const CAND = Object.fromEntries([...new Set(SLOTS.map(famille))].map((f) => [f, [null]]));
const vus = new Set();
for (const it of ITEMS) {
  const f = SLOT_DE_TYPE[it.typeId];
  if (!f || vus.has(it.id)) continue;
  vus.add(it.id);
  const x = exclu(it);
  if (x) { exclusions[x] = (exclusions[x] || 0) + 1; continue; }
  const cond = parseCond(it.criterions || '');
  CAND[f].push({ id: it.id, nom: nom(it), niveau: it.level, set: it.itemSetId > 0 ? it.itemSetId : null, s: stats(it.effects),
    type: it.typeId, pk: /pk<\d/i.test(it.criterions || ''), cond: atomes(cond).some((a) => COND_STAT[a.cle]) ? cond : null });
}
// Gelano exo PM (✅ objet du joueur, 02/12/2026) : DofusDB donne au Gelano (id 2469, niveau 60) +1 PA seulement ; le
// joueur a un Gelano avec un exo PM jouable, soit +1 PA +1 PM. Il remplace le Gelano normal (même id : un seul porté).
const GELANO = CAND.anneau.find((c) => c?.id === 2469);
if (GELANO && !args['sans-gelano-exo']) { GELANO.nom = 'Gelano (exo PM)'; GELANO.s = { ...GELANO.s, pm: (GELANO.s.pm || 0) + 1 }; }
// --gelano-vit N (12/12/2026, stuff de l'ami du joueur) : Gelano forgemagé avec N Vitalité (avec --sans-gelano-exo : sans PM).
if (GELANO && args['gelano-vit'] !== undefined) {
  GELANO.nom = args['sans-gelano-exo'] ? 'Gelano (forgemagé)' : GELANO.nom; GELANO.s = { ...GELANO.s, vit: +args['gelano-vit'] };
}
// Broche Céleste forgemagée du joueur (✅ 10/12/2026) : DofusDB (La Broche Céleste, id 159, niveau 40) donne +1 PA, −20
// Vitalité, −300 Initiative ; celle du joueur a +1 PA, +130 Vitalité, −300 Initiative. Elle remplace la broche normale.
const BROCHE = CAND.amulette.find((c) => c?.id === 159);
if (BROCHE && !args['sans-broche-fm']) { BROCHE.nom = 'La Broche Céleste (forgemagée)'; BROCHE.s = { ...BROCHE.s, vit: 130 }; }
const EMERAUDE = CAND.dofus.find((c) => c?.nom === 'Dofus Émeraude');
const EMERAUDE_IMPOSE = !TRANCHE || TRANCHE >= 100;
if (EMERAUDE_IMPOSE && !EMERAUDE) { console.error('Dofus Émeraude introuvable'); process.exit(1); }
const tous = Object.values(CAND).flat().filter(Boolean);
const IMPOSES = CFG.impose.map((n) => tous.find((c) => c.nom === n) || (console.error(`Objet imposé introuvable : ${n}`), process.exit(1)));
const candidats = (i) => {
  if (SLOTS[i] === 'dofus1' && EMERAUDE_IMPOSE) return [EMERAUDE];
  if (args['sans-familier'] && famille(SLOTS[i]) === 'familier') return [null]; // --sans-familier : case vide (10/12/2026)
  // --montures-seules (12/12/2026) : pas de familier, seulement une monture (montiliers et montures, types 121, 331 à 333).
  if (args['montures-seules'] && famille(SLOTS[i]) === 'familier') return [null, ...CAND.familier.filter((c) => c && c.type !== 18)];
  const imp = IMPOSES.find((c) => SLOTS[i] === (famille(SLOTS[i]) === 'anneau' ? 'anneau1' : famille(SLOTS[i])) && CAND[famille(SLOTS[i])].includes(c));
  return imp ? [imp] : CAND[famille(SLOTS[i])];
};

// ---------- Points de caractéristiques ----------
const cout = (x) => { let c = 0; for (let i = 0; i < x; i++) c += i < 100 ? 1 : i < 200 ? 2 : i < 300 ? 3 : 4; return c; };
const COUT = Array.from({ length: 800 }, (_, i) => cout(i));
// Ce qui peut recevoir des points : la caractéristique de l'élément, la Vitalité, et l'Agilité (tacle) si l'élément n'est
// pas l'Air. Coût d'un pas de 5 points.
const CIBLES = [...new Set([CAR, 'vit', 'agi'])];
const pas = (c, x) => (c === 'vit' ? 5 : COUT[x + 5] - COUT[x]);

// ---------- Évaluation ----------
function assembler(etat) {
  const t = Object.fromEntries(KEYS.map((k) => [k, 0]));
  const parSet = new Map();
  for (const it of etat) if (it) {
    for (const k in it.s) if (EST_PLAFOND(k)) t[k] = Math.min(t[k] ?? Infinity, it.s[k]); else t[k] += it.s[k];
    if (it.set) parSet.set(it.set, (parSet.get(it.set) || 0) + 1);
  }
  let setsActifs = 0; const detailSets = [];
  for (const [id, n] of parSet) {
    const bonus = SETS.get(id)?.effects?.[n - 1];
    const lignes = Array.isArray(bonus) ? bonus.filter(Boolean) : [];
    if (n >= 2 && lignes.length) {
      setsActifs++; detailSets.push(`${nom(SETS.get(id))} (${n})`);
      const s = stats(lignes); for (const k in s) if (EST_PLAFOND(k)) t[k] = Math.min(t[k] ?? Infinity, s[k]); else t[k] += s[k];
    }
  }
  return { t, setsActifs, detailSets };
}
const SORT_FICTIF = { n: [22, 25], c: [26, 30], cb: 10 };
const DO_EL = { fo: 'doT', int: 'doF', cha: 'doE', agi: 'doA' };
const ELEM_MOTEUR = { fo: 'T', int: 'F', cha: 'E', agi: 'A' };
// Indicateurs d'un stuff (t) et d'une répartition (r : points ajoutés).
function indicateurs(t, r) {
  const pv = 50 + 5 * NIV + PARCH.vit + t.vit + (r.vit || 0);
  let facteur = 0; const resEff = [];
  for (let k = 0; k < 5; k++) {
    const pct = Math.min(CFG.plafondRes, t[RES[k]] + CFG.bellaura); resEff.push(pct);
    facteur += (1 - pct / 100) * Math.max(0, COUP - t[FIX[k]]) / COUP;
  }
  facteur /= 5;
  const ehp = pv / Math.max(facteur, 1e-3);
  const agi = t.agi + PARCH.agi + (r.agi || 0);
  const tacle = Math.floor(agi / 10) + t.tacle;
  const car = t[CAR] + PARCH[CAR] + (r[CAR] || 0);
  const s = { [CAR]: car, pui: t.pui, [DO_EL[CAR]]: t[DO_EL[CAR]] + t.do, crit: t.crit, doCrit: t.doCrit, sorts: t.sorts, dist: t.dist, melee: t.melee };
  const frappe = degatsLigne(ELEM_MOTEUR[CAR], SORT_FICTIF.n, SORT_FICTIF.c, SORT_FICTIF.cb, s).moyenne;
  return { pv, ehp, tacle, tacleContinu: agi / 10 + t.tacle, frappe, resEff, agi, car };
}
// Score : le tacle y est compté sans arrondi (Agilité / 10), pour que la répartition des points garde une pente.
const scoreInd = (ind) => wE * Math.log(ind.ehp) + wT * Math.log(Math.max(1, ind.tacleContinu ?? ind.tacle)) + wF * Math.log(Math.max(1, ind.frappe));
// Répartition gloutonne par pas de 5 : à chaque pas, la cible qui rapporte le plus par point dépensé. Rapide : les PV
// effectifs sont proportionnels aux PV, le tacle et la frappe du sort fictif sont affines en Vitalité, Agilité et
// caractéristique (constantes calculées une fois par stuff).
const PV_MIN = +(args['pv-min'] || 0);
function repartir(t) {
  const i0 = indicateurs(t, {}), i1 = indicateurs(t, { [CAR]: 100 });
const POINTS_FIXES = new Map(String(args['points-fixes'] || '').split(',').filter(Boolean).map((x) => { const [c, v] = x.split(':'); return [c.trim(), +v]; }));
  const pente = (i1.frappe - i0.frappe) / 100, facteur = i0.pv / i0.ehp;
  const pv0 = i0.pv, tac0 = t.tacle + (t.agi + PARCH.agi) / 10, fr0 = i0.frappe;
  const sc = (r) => {
    const fr = fr0 + pente * (r[CAR] || 0), tac = tac0 + (r.agi || 0) / 10; // voie Air : r.agi est aussi r[CAR]
    return wE * Math.log((pv0 + (r.vit || 0)) / facteur) + wT * Math.log(Math.max(1, tac)) + wF * Math.log(Math.max(1, fr));
  };
  const r = Object.fromEntries(CIBLES.map((c) => [c, 0]));
  let budget = POINTS;
  // --pv-min N (12/12/2026) : les points de Vitalité qui manquent pour atteindre N PV sont posés en premier.
  if (PV_MIN > pv0) { r.vit = Math.min(budget, Math.ceil((PV_MIN - pv0) / 5) * 5); budget -= r.vit; }
  let cur = sc(r);
  for (;;) {
  // --points-fixes "agi:100" (17/12/2026) : ces caractéristiques reçoivent exactement ces points (choix du joueur) ; le reste est réparti.
  for (const [c, v] of POINTS_FIXES) { for (let x = r[c]; x < v; x += 5) budget -= pas(c, x); r[c] = v; }
    let best = null;
    for (const c of CIBLES) {
      const dc = pas(c, r[c]);
      if (dc > budget) continue;
      if (POINTS_FIXES.has(c)) continue;
      r[c] += 5; const v = sc(r); r[c] -= 5;
      const g = (v - cur) / dc;
      if (!best || g > best.g) best = { c, dc, v, g };
    }
    if (!best) break;
    r[best.c] += 5; budget -= best.dc; cur = best.v;
  }
  return r;
}
function evaluer(etat) {
  fixerNiveau(etat);
  const { t, setsActifs, detailSets } = assembler(etat);
  let pen = 0;
  const ids = etat.filter(Boolean).map((x) => x.id);
  if (new Set(ids).size !== ids.length) pen += 1e6;
  // Deux objets du même nom (10/12/2026) : DofusDB a deux « Dofus Cacao » (ids 20833 et 20987), on n'en porte qu'un.
  const noms = etat.filter(Boolean).map((x) => x.nom);
  if (new Set(noms).size !== noms.length) pen += 1e6;
  if (etat.some((x) => x?.pk) && setsActifs > 1) pen += 1e6;
  // --panos-max N (✅ joueur, 10/12/2026, tranche 40) : au plus N panoplies à bonus actif. Avec 1, le stuff de niveau 49 garde
  // la place des trophées à condition (pk<2 : une seule panoplie active) que le joueur ajoute au niveau 50.
  if (args['panos-max'] !== undefined && setsActifs > +args['panos-max']) pen += 1 + (setsActifs - +args['panos-max']);
  // --panos-min N (12/12/2026) : au moins N panoplies à bonus actif (pour comparer avec le meilleur stuff à une seule).
  if (args['panos-min'] !== undefined && setsActifs < +args['panos-min']) pen += 1 + (+args['panos-min'] - setsActifs);
  const pa = Math.min(PA_BASE + t.pa, t.capPA ?? Infinity), pm = Math.min(3 + t.pm, t.capPM ?? Infinity);
  pen += 3 * Math.max(0, CFG.paMin - pa) + 3 * Math.max(0, CFG.pmMin - pm); // en unités de score (ln) : 1 PA manquant ≈ ×20
  const r = repartir(t);
  const ind = indicateurs(t, r);
  // Aucune résistance % négative (✅ joueur, 10/12/2026), Bellaura comprise : chaque point manquant coûte 0,1 (en ln), plus
  // 0,5 dès qu'il en manque un (le recuit garde une pente, le résultat final doit être à 0). --res-negatives : sans contrainte.
  if (ind.pv < PV_MIN) pen += 0.5 + (PV_MIN - ind.pv) / 1000;
  if (!args['res-negatives']) {
    const manque = ind.resEff.reduce((m, x) => m + Math.max(0, -x), 0);
    if (manque > 0) pen += 0.5 + 0.1 * manque;
  }
  const total = { fo: t.fo + PARCH.fo + (r.fo || 0), int: t.int + PARCH.int + (r.int || 0), cha: t.cha + PARCH.cha + (r.cha || 0), agi: ind.agi,
    vit: PARCH.vit + t.vit + (r.vit || 0), sag: PARCH.sag + t.sag, pa, pm };
  const conds = etat.filter((x) => x?.cond);
  if (!conds.every((x) => evalCond(x.cond, (a) => (COND_STAT[a.cle] ? comparer(total[COND_STAT[a.cle]], a.op, +a.val) : true)))) pen += 5;
  const brut = scoreInd(ind);
  return { score: brut - pen, brut, pen, t, r, ind, pa: Math.min(12, pa), pm: Math.min(6, pm), detailSets, total, niveauPerso: NIV, coup: COUP };
}

// ---------- Recherche (recuit + descente + recherche locale itérée, comme l'optimiseur Xélor) ----------
function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function descente(etat) {
  let cur = evaluer(etat).score, amelio = true;
  while (amelio) {
    amelio = false;
    for (let i = 0; i < SLOTS.length; i++) {
      const garde = etat[i]; let bestIt = garde;
      for (const c of candidats(i)) { etat[i] = c; const sc = evaluer(etat).score; if (sc > cur + 1e-9) { cur = sc; bestIt = c; amelio = true; } }
      etat[i] = bestIt;
    }
  }
  return cur;
}
const PANOS = new Map();
for (let i = 0; i < SLOTS.length; i++) for (const c of candidats(i)) {
  if (!c?.set) continue;
  if (!PANOS.has(c.set)) PANOS.set(c.set, new Map());
  const m = PANOS.get(c.set); if (!m.has(c)) m.set(c, []); m.get(c).push(i);
}
const LISTE_PANOS = [...PANOS.values()].filter((m) => m.size >= 2).map((m) => [...m]);
function mouvementPanoplie(etat, r) {
  const pano = LISTE_PANOS[Math.floor(r() * LISTE_PANOS.length)];
  const choisis = pano.filter(() => r() < 0.75);
  if (choisis.length < 2) return null;
  const avant = etat.slice(), pris = new Set();
  for (const [it, sl] of choisis) {
    const libres = sl.filter((i) => !pris.has(i) && !(SLOTS[i] === 'dofus1' && EMERAUDE_IMPOSE));
    if (!libres.length) continue;
    const i = libres[Math.floor(r() * libres.length)]; etat[i] = it; pris.add(i);
  }
  return avant;
}
function recuit(r) {
  const etat = SLOTS.map((_, i) => { const c = candidats(i); return c[Math.floor(r() * c.length)]; });
  let cur = evaluer(etat).score, best = cur, bestEtat = etat.slice();
  const T0 = 0.5, T1 = 0.001;
  for (let k = 0; k < CFG.iter; k++) {
    const T = T0 * Math.pow(T1 / T0, k / CFG.iter);
    let annuler;
    if (r() < 0.15 && LISTE_PANOS.length) {
      const avant = mouvementPanoplie(etat, r); if (!avant) continue;
      annuler = () => { for (let i = 0; i < etat.length; i++) etat[i] = avant[i]; };
    } else {
      const i = Math.floor(r() * SLOTS.length), c = candidats(i), garde = etat[i];
      etat[i] = c[Math.floor(r() * c.length)]; annuler = () => { etat[i] = garde; };
    }
    const sc = evaluer(etat).score;
    if (sc >= cur || r() < Math.exp((sc - cur) / T)) { cur = sc; if (sc > best) { best = sc; bestEtat = etat.slice(); } } else annuler();
  }
  return rechercheLocale(bestEtat, r, CFG.ils);
}
// Descente objet par objet, puis recherche locale itérée : n perturbations (1 à 3 objets, ou une panoplie) redescendues.
function rechercheLocale(depart, r, n) {
  descente(depart);
  let b = depart.slice(), bSc = evaluer(b).score;
  for (let k = 0; k < n; k++) {
    const e = b.slice(), nb = 1 + Math.floor(r() * 3);
    for (let j = 0; j < nb; j++) {
      if (r() < 0.4 && LISTE_PANOS.length) mouvementPanoplie(e, r);
      else { const i = Math.floor(r() * SLOTS.length), c = candidats(i); e[i] = c[Math.floor(r() * c.length)]; }
    }
    const sc = descente(e); if (sc > bSc + 1e-9) { b = e; bSc = sc; }
  }
  return b;
}

console.log(`Bellaphone tank niveau ${CFG.niveau} · voie ${CFG.element} · ≥ ${CFG.paMin} PA / ${CFG.pmMin} PM · poids PV effectifs ${wE}, tacle ${wT}, frappe ${wF} · bellaura ${CFG.bellaura} % · coup de référence ${CFG.coup}${IMPOSES.length ? ` · imposé : ${CFG.impose.join(', ')}` : ''}`);
console.log(`Candidats : ${Object.entries(CAND).map(([k, v]) => `${k} ${v.length - 1}`).join(', ')} · exclus : ${JSON.stringify(exclusions)}`);
const r = rng(CFG.graine);
let meilleur = null;
// --departs <dossier> : finition. On repart de chacun des stuffs déjà trouvés (fichiers tank-*.json du dossier, toutes
// configurations confondues), avec descente et recherche locale ; pas de recuit (sauf --essais donné).
const DEPARTS = [];
if (args.departs) {
  const { readdirSync } = await import('node:fs');
  for (const f of readdirSync(args.departs).filter((x) => /^tank-.*\.json$/.test(x))) {
    const o = JSON.parse(readFileSync(join(args.departs, f), 'utf8')).objets;
    DEPARTS.push({ f, etat: SLOTS.map((sl, i) => (o[sl] ? candidats(i).find((c) => c && `${c.nom} (niv. ${c.niveau})` === o[sl]) || null : null)) });
  }
  if (!args.essais) CFG.essais = 0;
}
for (const d of DEPARTS) {
  const etat = rechercheLocale(d.etat.slice(), r, CFG.ils), ev = evaluer(etat);
  console.log(`  départ ${d.f} : score ${ev.brut.toFixed(4)}${ev.pen ? ` (pénalité ${ev.pen.toFixed(2)})` : ''}`);
  if (!meilleur || ev.score > meilleur.ev.score) meilleur = { etat, ev };
}
// --evaluer <fichier.json> : évalue le stuff de ce résultat tel quel (aucune recherche d'objets) ; seuls les points de
// caractéristiques sont répartis à nouveau. Sert à revoir un stuff après un changement de règle (parchemins, Bellaura…).
if (args.evaluer) {
  const o = JSON.parse(readFileSync(args.evaluer, 'utf8')).objets;
  const etat = SLOTS.map((sl, i) => {
    if (!o[sl]) return null;
    const c = candidats(i).find((x) => x && `${x.nom} (niv. ${x.niveau})` === o[sl]);
    if (!c) { console.error(`Objet introuvable : ${o[sl]}`); process.exit(1); }
    return c;
  });
  // --ajouter "a;b;…" (avec --evaluer, 10/12/2026) : objets ajoutés au stuff, chacun dans une case libre de son type ; s'il
  // n'y en a plus, il prend la place de l'objet du stuff d'origine (pas d'un objet ajouté) dont le retrait coûte le moins.
  // Exemple : le stuff de niveau 49 au niveau 50 avec des trophées mineurs (--niveau-objets 50).
  const ajoutes = new Set();
  for (const n of String(args.ajouter || '').split(';').map((x) => x.trim()).filter(Boolean)) {
    const it = tous.find((c) => c.nom === n);
    if (!it) { console.error(`Objet à ajouter introuvable ou exclu : ${n}`); process.exit(1); }
    const places = SLOTS.map((_, i) => i).filter((i) => candidats(i).includes(it) && !ajoutes.has(i));
    const libre = places.find((i) => !etat[i]);
    let i = libre;
    if (i === undefined) {
      let best = -Infinity;
      for (const k of places) { const g = etat[k]; etat[k] = it; const sc = evaluer(etat).score; etat[k] = g; if (sc > best) { best = sc; i = k; } }
    }
    if (i === undefined) { console.error(`Plus de place pour : ${n}`); process.exit(1); }
    if (etat[i]) console.log(`  ${n} remplace ${etat[i].nom}`);
    etat[i] = it; ajoutes.add(i);
  }
  meilleur = { etat, ev: evaluer(etat) };
  CFG.essais = 0;
}
for (let e = 0; e < CFG.essais; e++) {
  const etat = recuit(r), ev = evaluer(etat);
  console.log(`  essai ${e + 1}/${CFG.essais} : score ${ev.brut.toFixed(4)}${ev.pen ? ` (pénalité ${ev.pen.toFixed(2)})` : ''}`);
  if (!meilleur || ev.score > meilleur.ev.score) meilleur = { etat, ev };
}
const { etat, ev } = meilleur, t = ev.t, ind = ev.ind;
const sortie = {
  ...(TRANCHE ? { tranche: TRANCHE, niveauObjetsMax: CFG.niveau, niveauPerso: ev.niveauPerso, paMin: CFG.paMin, pmMin: CFG.pmMin } : { niveau: CFG.niveau }),
  element: CFG.element, poids: { pvEffectifs: wE, tacle: wT, frappe: wF }, bellaura: CFG.bellaura, coupReference: ev.coup,
  objets: Object.fromEntries(SLOTS.map((s, i) => [s, etat[i] ? `${etat[i].nom} (niv. ${etat[i].niveau})` : null])),
  panoplies: ev.detailSets, parchemins: PARCH, points: ev.r, pa: ev.pa, pm: ev.pm, pv: ind.pv, pvEffectifs: Math.round(ind.ehp),
  resistancesPct: Object.fromEntries(NOMS_EL.map((n, k) => [n, t[RES[k]]])),
  resistancesPctAvecBellaura: Object.fromEntries(NOMS_EL.map((n, k) => [n, ind.resEff[k]])),
  resistancesFixes: Object.fromEntries(NOMS_EL.map((n, k) => [n, t[FIX[k]]])),
  tacle: ind.tacle, fuite: Math.floor(ind.agi / 10) + t.fuite,
  frappe: { caracteristique: ind.car, puissance: t.pui, dommagesElement: t[DO_EL[CAR]], dommages: t.do, critiquePct: t.crit, dommagesCritiques: t.doCrit, sortFictifMoyen: Math.round(ind.frappe * 10) / 10 },
  autres: { resCritiquesFixe: t.rCrit, resPousseeFixe: t.rPou, esquivePA: t.esqPA, esquivePM: t.esqPM, sagesse: ev.total.sag, initiative: t.ini, portee: t.po },
  totaux: ev.total, score: Math.round(ev.brut * 10000) / 10000, contraintesRespectees: ev.pen === 0,
};
console.log('\n' + JSON.stringify(sortie, null, 2));
const dossier = join(HERE, 'resultats'); mkdirSync(join(dossier, 'tranches'), { recursive: true });
const f = args.sortie || (TRANCHE ? join(dossier, 'tranches', `t${TRANCHE}-${CFG.element}-${CFG.paMin}pa${CFG.pmMin}pm.json`) : null) || join(dossier, `tank-${CFG.niveau}-${CFG.element}-${[wE, wT, wF].join('_')}${IMPOSES.length ? '-impose' : ''}.json`);
writeFileSync(f, JSON.stringify(sortie, null, 2));
console.log(`\nÉcrit : ${f}`);
if (ev.pen) console.log('ATTENTION : contraintes non respectées.');
