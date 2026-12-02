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
const CFG = {
  element: args.element || 'air', niveau: +(args.niveau || 140), paMin: +(args.pa || 10), pmMin: +(args.pm || 5),
  bellaura: +(args.bellaura ?? 4), coup: +(args.coup || 300), plafondRes: 50,
  essais: +(args.essais || 6), iter: +(args.iter || 40000), ils: +(args.ils || 300), graine: +(args.graine || 1),
  impose: args.impose ? String(args.impose).split(';') : [],
};
if (!ELEMENTS[CFG.element]) { console.error('Élément : terre, feu, eau ou air'); process.exit(1); }
const CAR = ELEMENTS[CFG.element];
const POINTS = 5 * (CFG.niveau - 1);
// Parchemins (✅ joueur, 02/12/2026) : 50 Vitalité et 50 Agilité, rien ailleurs. --parchemins "vit:50,agi:50,fo:0,…"
const PARCH = { fo: 0, int: 0, cha: 0, agi: 0, vit: 0, sag: 0, ...Object.fromEntries(String(args.parchemins || "vit:50,agi:50").split(",").map((x) => x.split(":")).map(([k, v]) => [k, +v])) };

// ---------- Données ----------
const lire = (f) => JSON.parse(readFileSync(f, 'utf8')).data;
const CUR = join(HERE, '..', '..', 'data', 'current'), BAS = join(HERE, 'donnees');
const TYPES_AUTRES = [18, 121, 23, 151, 331, 332, 333];
const ITEMS = [...lire(join(BAS, 'items.json')), ...lire(join(CUR, 'items.json')).filter((i) => TYPES_AUTRES.includes(i.typeId))];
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
function stats(effects) {
  const s = {};
  for (const e of effects || []) { const v = valeur(e); if (v) s[v[0]] = (s[v[0]] || 0) + v[1]; }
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
const exclusions = {};
function exclu(it) {
  if (it.level > CFG.niveau) return 'niveau';
  if (/\bMJ\b/.test(nom(it))) return 'MJ';
  const cle = atomes(parseCond(it.criterions || '')).find((a) => !COND_STAT[a.cle] && a.cle !== 'pk');
  if (cle) return `condition ${cle.cle}`;
  if (EXCLUS.test(nom(it))) return 'mode sans';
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
    pk: /pk<\d/i.test(it.criterions || ''), cond: atomes(cond).some((a) => COND_STAT[a.cle]) ? cond : null });
}
// Gelano exo PM (✅ objet du joueur, 02/12/2026) : DofusDB donne au Gelano (id 2469, niveau 60) +1 PA seulement ; le
// joueur a un Gelano avec un exo PM jouable, soit +1 PA +1 PM. Il remplace le Gelano normal (même id : un seul porté).
const GELANO = CAND.anneau.find((c) => c?.id === 2469);
if (GELANO && !args['sans-gelano-exo']) { GELANO.nom = 'Gelano (exo PM)'; GELANO.s = { ...GELANO.s, pm: (GELANO.s.pm || 0) + 1 }; }
const EMERAUDE = CAND.dofus.find((c) => c?.nom === 'Dofus Émeraude');
if (!EMERAUDE) { console.error('Dofus Émeraude introuvable'); process.exit(1); }
const tous = Object.values(CAND).flat().filter(Boolean);
const IMPOSES = CFG.impose.map((n) => tous.find((c) => c.nom === n) || (console.error(`Objet imposé introuvable : ${n}`), process.exit(1)));
const candidats = (i) => {
  if (SLOTS[i] === 'dofus1') return [EMERAUDE];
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
    for (const k in it.s) t[k] += it.s[k];
    if (it.set) parSet.set(it.set, (parSet.get(it.set) || 0) + 1);
  }
  let setsActifs = 0; const detailSets = [];
  for (const [id, n] of parSet) {
    const bonus = SETS.get(id)?.effects?.[n - 1];
    const lignes = Array.isArray(bonus) ? bonus.filter(Boolean) : [];
    if (n >= 2 && lignes.length) {
      setsActifs++; detailSets.push(`${nom(SETS.get(id))} (${n})`);
      const s = stats(lignes); for (const k in s) t[k] += s[k];
    }
  }
  return { t, setsActifs, detailSets };
}
const SORT_FICTIF = { n: [22, 25], c: [26, 30], cb: 10 };
const DO_EL = { fo: 'doT', int: 'doF', cha: 'doE', agi: 'doA' };
const ELEM_MOTEUR = { fo: 'T', int: 'F', cha: 'E', agi: 'A' };
// Indicateurs d'un stuff (t) et d'une répartition (r : points ajoutés).
function indicateurs(t, r) {
  const pv = 50 + 5 * CFG.niveau + PARCH.vit + t.vit + (r.vit || 0);
  let facteur = 0; const resEff = [];
  for (let k = 0; k < 5; k++) {
    const pct = Math.min(CFG.plafondRes, t[RES[k]] + CFG.bellaura); resEff.push(pct);
    facteur += (1 - pct / 100) * Math.max(0, CFG.coup - t[FIX[k]]) / CFG.coup;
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
function repartir(t) {
  const i0 = indicateurs(t, {}), i1 = indicateurs(t, { [CAR]: 100 });
  const pente = (i1.frappe - i0.frappe) / 100, facteur = i0.pv / i0.ehp;
  const pv0 = i0.pv, tac0 = t.tacle + (t.agi + PARCH.agi) / 10, fr0 = i0.frappe;
  const sc = (r) => {
    const fr = fr0 + pente * (r[CAR] || 0), tac = tac0 + (r.agi || 0) / 10; // voie Air : r.agi est aussi r[CAR]
    return wE * Math.log((pv0 + (r.vit || 0)) / facteur) + wT * Math.log(Math.max(1, tac)) + wF * Math.log(Math.max(1, fr));
  };
  const r = Object.fromEntries(CIBLES.map((c) => [c, 0]));
  let budget = POINTS, cur = sc(r);
  for (;;) {
    let best = null;
    for (const c of CIBLES) {
      const dc = pas(c, r[c]);
      if (dc > budget) continue;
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
  const { t, setsActifs, detailSets } = assembler(etat);
  let pen = 0;
  const ids = etat.filter(Boolean).map((x) => x.id);
  if (new Set(ids).size !== ids.length) pen += 1e6;
  if (etat.some((x) => x?.pk) && setsActifs > 1) pen += 1e6;
  const pa = 7 + t.pa, pm = 3 + t.pm;
  pen += 3 * Math.max(0, CFG.paMin - pa) + 3 * Math.max(0, CFG.pmMin - pm); // en unités de score (ln) : 1 PA manquant ≈ ×20
  const r = repartir(t);
  const ind = indicateurs(t, r);
  const total = { fo: t.fo + PARCH.fo + (r.fo || 0), int: t.int + PARCH.int + (r.int || 0), cha: t.cha + PARCH.cha + (r.cha || 0), agi: ind.agi,
    vit: PARCH.vit + t.vit + (r.vit || 0), sag: PARCH.sag + t.sag, pa, pm };
  const conds = etat.filter((x) => x?.cond);
  if (!conds.every((x) => evalCond(x.cond, (a) => (COND_STAT[a.cle] ? comparer(total[COND_STAT[a.cle]], a.op, +a.val) : true)))) pen += 5;
  const brut = scoreInd(ind);
  return { score: brut - pen, brut, pen, t, r, ind, pa: Math.min(12, pa), pm: Math.min(6, pm), detailSets, total };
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
    const libres = sl.filter((i) => !pris.has(i) && !(SLOTS[i] === 'dofus1'));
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
  niveau: CFG.niveau, element: CFG.element, poids: { pvEffectifs: wE, tacle: wT, frappe: wF }, bellaura: CFG.bellaura, coupReference: CFG.coup,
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
const dossier = join(HERE, 'resultats'); mkdirSync(dossier, { recursive: true });
const f = args.sortie || join(dossier, `tank-${CFG.niveau}-${CFG.element}-${[wE, wT, wF].join('_')}${IMPOSES.length ? '-impose' : ''}.json`);
writeFileSync(f, JSON.stringify(sortie, null, 2));
console.log(`\nÉcrit : ${f}`);
if (ev.pen) console.log('ATTENTION : contraintes non respectées.');
