// Optimiseur de stuff du niveau 200 (28/12/2026). Les combos étant fixes et sans coup d'arme, la note d'un stuff est
// LINÉAIRE en caractéristiques et en dommages pour un critique donné : les coefficients sont calculés d'avance pour chaque
// critique, ce qui permet d'évaluer des centaines de milliers de stuffs par seconde (recuit, puis descente objet par objet,
// par paires et par panoplies). Le résultat est recalculé avec la formule complète (outils/degats.mjs) : écart interdit.
// Usage (lancé par outils/pilote_200.mjs) :
//   node outils/optimiseur_200.mjs --voie terre-feu --profil offensif --exo aucun|pa|pm|papm --pm 6|5 --graine 1
//        [--iter 2000000] [--departs fichier.json] [--descente-seule] [--panoplies] [--sortie fichier.json]
// --departs : liste de stuffs ({ objets: { emplacement: identifiant } }) ; le meilleur sert de départ.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { VOIES, CARAC, DO, meilleurJeu, probaCritique } from './degats.mjs';
import { SP, DMG } from '../moteur/sorts.mjs';
import { degatsLigne, facteurDegressif, multiplicateursTurquoise } from '../moteur/formule.mjs';
import { parseCond, atomes, evalCond, comparer } from './conditions.mjs';
import { PV_BASE, POINTS, PROFILS_200, EXOS, SLOTS_EXO, MALUS_UN, exclu200 } from './regles_200.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf(`--${k}`); return i >= 0 ? argv[i + 1] : d; };
const VOIE = opt('voie', 'terre-feu'), PROFIL = opt('profil', 'offensif'), EXO = opt('exo', 'aucun'), PM_MIN = +opt('pm', 6);
const GRAINE = +opt('graine', 1), ITER = +opt('iter', 2000000), PAIRES = +opt('paires', 30);
if (!VOIES[VOIE] || !PROFILS_200[PROFIL] || !EXOS[EXO] || ![5, 6].includes(PM_MIN)) throw new Error('Paramètre inconnu (voie, profil, exo ou pm)');
const P = PROFILS_200[PROFIL], [EXO_PA, EXO_PM] = EXOS[EXO], ELV = VOIES[VOIE].elementsPoints, ECART = VOIES[VOIE].ecart;
const ECART_MAX = ELV.length > 1 ? 1 + ECART / 100 : Infinity;

// ---------- Objets ----------
const DATA = join(HERE, '..', 'data', 'current');
const load = (f) => JSON.parse(readFileSync(join(DATA, f), 'utf8')).data;
const EFFECTS = new Map(load('effects.json').map((e) => [e.id, e]));
const SETS = new Map([...load('item-sets.json'), ...load('item-sets-bas-niveau.json')].map((s) => [s.id, s]));
const ITEMS = [...load('items.json'), ...load('items-bas-niveau.json')];
const nom = (o) => o?.name?.fr ?? o?.name ?? `#${o?.id}`;
const K = ['fo', 'int', 'cha', 'agi', 'pui', 'do', 'doT', 'doF', 'doE', 'doA', 'crit', 'doCrit', 'sorts', 'dist', 'melee', 'pa', 'pm', 'vit', 'sag',
  'rT', 'rF', 'rE', 'rA', 'rN', 'po', 'doN', 'turquoise'];
const I = Object.fromEntries(K.map((k, i) => [k, i])), N = K.length;
const CH = { 10: 'fo', 15: 'int', 13: 'cha', 14: 'agi', 25: 'pui', 16: 'do', 88: 'doT', 89: 'doF', 90: 'doE', 91: 'doA', 92: 'doN', 18: 'crit', 86: 'doCrit',
  123: 'sorts', 120: 'dist', 125: 'melee', 1: 'pa', 23: 'pm', 11: 'vit', 12: 'sag', 33: 'rT', 34: 'rF', 35: 'rE', 36: 'rA', 37: 'rN', 19: 'po' };
// Même lecture que outils/optimiseur_stuff.mjs : meilleur jet ; pour un malus, le plus petit (✅ joueur, 17/11/2026).
function vecteur(effets) {
  const v = new Float64Array(N);
  for (const e of effets || []) {
    const k = e && CH[e.characteristic]; if (!k) continue;
    const d = EFFECTS.get(e.effectId)?.description, neg = String(d?.fr ?? d ?? '').trim().startsWith('-');
    const m = [e.from, e.to].filter(Boolean).map(Math.abs);
    v[I[k]] += neg ? -(m.length ? Math.min(...m) : 0) : Math.max(e.from || 0, e.to || 0);
  }
  return v;
}
const SLOT_DE_TYPE = { 16: 'coiffe', 1: 'amulette', 9: 'anneau', 10: 'ceinture', 11: 'bottes', 17: 'cape', 81: 'cape', 82: 'bouclier', 18: 'familier', 121: 'familier',
  331: 'familier', 332: 'familier', 333: 'familier', 23: 'dofus', 151: 'dofus', ...Object.fromEntries([2, 3, 4, 5, 6, 7, 8, 19, 21, 22, 114, 271].map((t) => [t, 'arme'])) };
const SLOTS = [...SLOTS_EXO, 'familier', 'dofus1', 'dofus2', 'dofus3', 'dofus4', 'dofus5', 'dofus6'], NS = SLOTS.length, NEXO = SLOTS_EXO.length;
const famille = (s) => s.replace(/\d$/, '');
const COND_STAT = { CS: 'fo', CI: 'int', CC: 'cha', CA: 'agi', CV: 'vit', CW: 'sag', CP: 'pa', CM: 'pm' };
const setIdx = new Map(), SETV = []; // panoplies : bonus par nombre de pièces (null si aucun)
function indexSet(id) {
  if (!(id > 0) || !SETS.has(id)) return -1;
  if (!setIdx.has(id)) { setIdx.set(id, SETV.length); SETV.push([null, ...(SETS.get(id).effects || []).map((l, k) => { const x = (l || []).filter(Boolean); return k >= 1 && x.length ? vecteur(x) : null; })]); }
  return setIdx.get(id);
}
const parFamille = {}, PAR_ID = new Map();
for (const it of ITEMS) {
  const f = SLOT_DE_TYPE[it.typeId];
  if (!f || exclu200(it) || (MALUS_UN.test(nom(it)) && !P.malusMax)) continue;
  const c = parseCond(it.criterions || '');
  const o = { id: it.id, nom: nom(it), niveau: it.level, f, setId: it.itemSetId, set: indexSet(it.itemSetId), v: vecteur(it.effects), pk: /pk<\d/i.test(it.criterions || ''), malus: MALUS_UN.test(nom(it)),
    cond: atomes(c).some((a) => COND_STAT[a.cle]) ? c : null };
  if (it.id === 739) o.v[I.turquoise] = 1;
  (parFamille[f] ||= []).push(o); PAR_ID.set(it.id, o);
}
// Objets dominés : un objet sans panoplie est retiré si assez d'autres objets du même emplacement (2 anneaux, 5 Dofus /
// trophées, 1 sinon), sans panoplie ni condition, font au moins aussi bien sur TOUTES les lignes. Ne change pas le résultat.
const PLACES = { anneau: 2, dofus: 5 }, avantTri = {}, DIMS = K.map((_, i) => i).filter((i) => !['pm', 'doN'].includes(K[i]));
const CAND = {};
for (const [f, l] of Object.entries(parFamille)) {
  const surs = l.filter((o) => o.set < 0 && !o.cond && !o.pk && !o.malus), rang = new Map(l.map((o, i) => [o, i]));
  avantTri[f] = l.length;
  CAND[f] = l.filter((a) => {
    if (a.set >= 0 || a.nom === 'Dofus Ocre') return true;
    let n = 0;
    for (const b of surs) if (b !== a && b.v[I.pm] === a.v[I.pm] && DIMS.every((d) => b.v[d] >= a.v[d]) && (DIMS.some((d) => b.v[d] > a.v[d]) || rang.get(b) < rang.get(a)) && ++n >= (PLACES[f] || 1)) return false;
    return true;
  });
}
const OCRE = CAND.dofus.find((o) => o.nom === 'Dofus Ocre');
const candidats = SLOTS.map((s) => (s === 'dofus1' ? [OCRE] : CAND[famille(s)].filter((o) => o !== OCRE)));

// ---------- Coefficients des combos ----------
const JEUX = JSON.parse(readFileSync(join(HERE, 'combos-sans-arme', 'rejoues.json'), 'utf8'))[VOIE].jeux;
const EL = ['T', 'F', 'E', 'A'], CAR_I = EL.map((e) => I[CARAC[e]]), DO_I = EL.map((e) => I[DO[e]]);
// TAB[turquoise][critique] : pour les coups à distance puis en mêlée, base ×4 éléments, nombre de coups ×4, part de crit.
const TAB = [0, 1].map((turq) => Array.from({ length: 101 }, (_, crit) => {
  const t = new Float64Array(18), cs = Object.values(JEUX[0].combos), s = { crit };
  for (const c of cs) {
    const pcs = c.sequence.map((k) => probaCritique(k, s)), fin = turq ? multiplicateursTurquoise(pcs.map((pc) => ({ pc }))) : pcs.map(() => 1);
    c.sequence.forEach((k, i) => {
      const [n, x, y] = k.split('|'), [el, b, bc] = DMG[n], pc = pcs[i], f = fin[i] * facteurDegressif(+y || 0) / cs.length, e = EL.indexOf(el), g = c.melee[i] === 1 ? 9 : 0;
      t[g + e] += f * ((1 - pc) * ((b[0] + b[1]) / 2 + (+x || 0)) + pc * ((bc[0] + bc[1]) / 2 + (+x || 0)));
      t[g + 4 + e] += f; t[g + 8] += f * pc;
    });
  }
  return t;
}));

// ---------- Points de caractéristiques ----------
const COUT = new Int32Array(705); for (let i = 1; i < 705; i++) COUT[i] = COUT[i - 1] + (i <= 100 ? 1 : i <= 200 ? 2 : i <= 300 ? 3 : 4);
const maxAvec = (b) => { let i = 0; while (i < 700 && COUT[i + 1] <= b) i++; return i; };
const EV = ELV.map((e) => EL.indexOf(e)), NE = EV.length, REP = [];
if (NE === 1) REP.push([maxAvec(POINTS)]);
else if (NE === 2) for (let a = 0; COUT[a] <= POINTS; a += 5) REP.push([a, maxAvec(POINTS - COUT[a])]);

const NREP = REP.length, RA = Float64Array.from(REP, (x) => x[0]), RB = Float64Array.from(REP, (x) => x[1] || 0);

// ---------- Évaluation rapide ----------
const T = new Float64Array(N), nb = new Int8Array(SETV.length), vus = new Int32Array(NS), w = new Float64Array(4), q = new Float64Array(4), rep = new Int32Array(4), repBest = new Int32Array(4), RESI = [I.rT, I.rF, I.rE, I.rA, I.rN];
let brut = 0, penalite = 0, banni = null; // banni : objet interdit pendant un essai (--bannir)
const penEcart = (r) => { // équilibre entre éléments : même sort fictif que outils/optimiseur_stuff.mjs
  let a = -Infinity, b = Infinity;
  for (let i = 0; i < NE; i++) { const v = q[i] + r[i] * eqB; if (v > a) a = v; if (v < b) b = v; }
  const x = a / b - ECART_MAX; return x > 1e-12 ? 500 + 20000 * x : 0;
};
let eqB = 0;
function evaluer(et) {
  T.fill(0); let nv = 0, actifs = 0, pk = false, malus = 0, pen = 0, conds = null;
  for (let i = 0; i < NS; i++) {
    const o = et[i]; if (!o) { pen += 50; continue; }
    const v = o.v; for (let k = 0; k < N; k++) T[k] += v[k];
    if (o.set >= 0 && nb[o.set]++ === 0) vus[nv++] = o.set;
    if (o === banni) pen += 1e6;
    if (o.pk) pk = true; if (o.malus) malus++; if (o.cond) (conds ||= []).push(o.cond);
  }
  for (let j = 0; j < nv; j++) { const s = vus[j], v = SETV[s][nb[s]]; nb[s] = 0; if (v) { actifs++; for (let k = 0; k < N; k++) T[k] += v[k]; } }
  if (et[2] && et[2] === et[3]) pen += 1e6;
  for (let i = NS - 5; i < NS; i++) for (let j = i + 1; j < NS; j++) if (et[i] && et[i] === et[j]) pen += 1e6;
  if (pk && actifs > 1) pen += 1e6;
  if (malus > P.malusMax) pen += 1e6;
  const pa = 7 + T[I.pa] + EXO_PA, pm = 3 + T[I.pm] + EXO_PM, pv = PV_BASE + T[I.vit];
  if (pa < 12) pen += 3000 * (12 - pa); if (pm < PM_MIN) pen += 3000 * (PM_MIN - pm); if (pv < P.pv) pen += 2 * (P.pv - pv);
  // Portée : jamais négative (les combos sont calculés avec la portée de base des sorts), comme au niveau 199.
  if (T[I.po] < 0) pen += 400 * -T[I.po];
  let sr = 0, mq = 0; for (let k = 0; k < 5; k++) { const r = T[RESI[k]]; sr += r; if (r < P.resMin) mq += P.resMin - r; }
  if (mq > 0) pen += 200 + 300 * mq; if (sr / 5 < P.resMoy - 1e-9) pen += 200 + 300 * (P.resMoy - sr / 5);
  // Score : S0 + Σ w[élément de la voie] × points.
  const crit = T[I.crit] < 0 ? 0 : T[I.crit] > 100 ? 100 : T[I.crit], t = TAB[T[I.turquoise] ? 1 : 0][crit];
  const mul = 1 + T[I.sorts] / 100, gd = mul * (1 + T[I.dist] / 100), gm = mul * (1 + T[I.melee] / 100);
  let S0 = (gd * t[8] + gm * t[17]) * T[I.doCrit];
  for (let e = 0; e < 4; e++) {
    const B = gd * t[e] + gm * t[9 + e], D = gd * t[4 + e] + gm * t[13 + e];
    S0 += B * (1 + (T[CAR_I[e]] + 100 + T[I.pui]) / 100) + D * (T[DO_I[e]] + T[I.do]); w[e] = B / 100;
  }
  if (NE > 1) { const pc = Math.min(100, crit + 10) / 100; eqB = ((1 - pc) * 23.5 + pc * 28) / 100; for (let i = 0; i < NE; i++) { const e = EV[i]; q[i] = eqB * (200 + T[CAR_I[e]] + T[I.pui]) + T[DO_I[e]] + T[I.do] + pc * T[I.doCrit]; } }
  const condOk = (r) => {
    if (!conds) return true;
    const val = (c) => { const k = COND_STAT[c]; if (k === 'pa') return pa; if (k === 'pm') return pm; let x = T[I[k]] + 100; for (let i = 0; i < NE; i++) if (CARAC[ELV[i]] === k) x += r[i]; return x; };
    return conds.every((c) => evalCond(c, (a) => (COND_STAT[a.cle] ? comparer(val(a.cle), a.op, +a.val) : true)));
  };
  let best = -Infinity, bs = 0, bp = 0;
  const essai = (r) => {
    let s = S0; for (let i = 0; i < NE; i++) s += w[EV[i]] * r[i];
    const p = (NE > 1 ? penEcart(r) : 0) + (condOk(r) ? 0 : 5000);
    if (s - p > best) { best = s - p; bs = s; bp = p; for (let i = 0; i < NE; i++) repBest[i] = r[i]; }
    return s - p;
  };
  // Conditions d'objets : la meilleure répartition est d'abord cherchée sans elles ; si elle les remplit, c'est la bonne.
  const c0 = conds; conds = null;
  if (NE === 1) { best = bs = S0 + w[EV[0]] * REP[0][0]; repBest[0] = REP[0][0]; }
  else if (NE === 2) {
    const wa = w[EV[0]], wb = w[EV[1]], qa = q[0], qb = q[1]; let bj = 0;
    for (let j = 0; j < NREP; j++) {
      const s = S0 + wa * RA[j] + wb * RB[j]; if (s <= best) continue;
      const x = qa + RA[j] * eqB, y = qb + RB[j] * eqB, e = (x > y ? x / y : y / x) - ECART_MAX, pe = e > 1e-12 ? 500 + 20000 * e : 0;
      if (s - pe > best) { best = s - pe; bs = s; bp = pe; bj = j; }
    }
    repBest[0] = RA[bj]; repBest[1] = RB[bj];
  } else { // multi : répartition gloutonne par pas de 5 (exacte sans l'équilibre), puis échanges entre caractéristiques
    rep.fill(0); let budget = POINTS;
    const val = () => { let s = S0; for (let i = 0; i < NE; i++) s += w[EV[i]] * rep[i]; return s - penEcart(rep); };
    let cur = val();
    for (;;) {
      let bi = -1, bg = -Infinity, bv = 0;
      for (let i = 0; i < NE; i++) { const d = COUT[rep[i] + 5] - COUT[rep[i]]; if (d > budget) continue; rep[i] += 5; const v = val(); rep[i] -= 5; if ((v - cur) / d > bg) { bg = (v - cur) / d; bi = i; bv = v; } }
      if (bi < 0) break;
      budget -= COUT[rep[bi] + 5] - COUT[rep[bi]]; rep[bi] += 5; cur = bv;
    }
    essai(rep);
  }
  conds = c0;
  if (conds && !condOk(repBest)) { best = -Infinity; if (NE <= 2) for (let j = 0; j < REP.length; j++) essai(REP[j]); else essai(rep); }
  brut = bs; penalite = pen + bp;
  // Départage à dégâts égaux : un peu de Vitalité et de résistances (moins de 1 dégât en tout).
  return bs - penalite + 1e-4 * T[I.vit] + 1e-3 * sr;
}

// ---------- Recherche ----------
let graine = (GRAINE * 7919) | 0;
const r = () => { graine = (graine + 0x6d2b79f5) | 0; let t = Math.imul(graine ^ (graine >>> 15), 1 | graine); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const PANOS = [];
{ const m = new Map(); candidats.forEach((l, i) => l.forEach((o) => { if (o.set >= 0) { if (!m.has(o.set)) m.set(o.set, new Map()); const x = m.get(o.set); if (!x.has(o)) x.set(o, []); x.get(o).push(i); } })); for (const x of m.values()) if (x.size >= 2) PANOS.push([...x]); }
// Tirage orienté : chaque objet est classé par sa valeur seule (dégâts apportés à un stuff courant, PA, PM, part de son
// meilleur bonus de panoplie) ; les mieux classés sont tirés plus souvent, mais tous restent possibles.
const valeurV = (() => {
  const t = TAB[1][65], x = new Float64Array(N), M = 1 + 800 / 100 + 1.5;
  for (let e = 0; e < 4; e++) { const B = t[e] + t[9 + e], D = t[4 + e] + t[13 + e]; x[CAR_I[e]] += B / 100; x[I.pui] += B / 100; x[DO_I[e]] += D; x[I.do] += D; x[I.sorts] += B * M / 100; x[I.dist] += t[e] * M / 100; x[I.melee] += t[9 + e] * M / 100; }
  x[I.doCrit] = t[8] + t[17]; x[I.crit] = 12; x[I.pa] = 350; x[I.pm] = 200; x[I.turquoise] = 150;
  if (P.pv) { x[I.vit] = 0.15; for (const k of RESI) x[k] = 8; }
  return (v) => { let a = 0; for (let k = 0; k < N; k++) a += v[k] * x[k]; return a; };
})();
const partSet = SETV.map((l) => Math.max(0, ...l.map((v, n) => (v ? valeurV(v) / n : 0))));
const TIRAGE = candidats.map((c) => { const l = c.map((o) => [o, valeurV(o.v) + (o.set >= 0 ? partSet[o.set] : 0)]).sort((a, b) => b[1] - a[1]).map(([o]) => o); let z = 0; const cum = l.map((_, i) => (z += 1 / (i + 8))); return { l, cum, z }; });
function tirer(i) { const { l, cum, z } = TIRAGE[i], x = r() * z; let a = 0, b = l.length - 1; while (a < b) { const m = (a + b) >> 1; if (cum[m] < x) a = m + 1; else b = m; } return l[a]; }
const PSETS = (() => { const l = PANOS.map((p) => [p, partSet[p[0][0].set] + p.reduce((a, [o]) => a + valeurV(o.v), 0) / p.length]).sort((a, b) => b[1] - a[1]).map(([p]) => p); let z = 0; return { l, cum: l.map((_, i) => (z += 1 / (i + 10))), z }; })();
function tirerPano() { const x = r() * PSETS.z; return PSETS.l[PSETS.cum.findIndex((c) => c >= x)]; }
function poser(et, choisis) { const pris = new Set(); for (const [o, sl] of choisis) { const lib = sl.filter((i) => !pris.has(i)); if (!lib.length) continue; const i = lib[Math.floor(r() * lib.length)]; et[i] = o; pris.add(i); } }
function descente(et) {
  let cur = evaluer(et), ok = true;
  while (ok) { ok = false; for (let i = 0; i < NS; i++) { let b = et[i]; for (const o of candidats[i]) { et[i] = o; const s = evaluer(et); if (s > cur + 1e-9) { cur = s; b = o; ok = true; } } et[i] = b; } }
  return cur;
}
function descentePaires(et, nK) {
  let cur = descente(et);
  for (let tour = 0; tour < 30; tour++) {
    const tops = SLOTS.map((_, i) => { const g = et[i], l = []; for (const o of candidats[i]) if (o !== g) { et[i] = o; evaluer(et); l.push([o, brut - (penalite >= 1e6 ? 1e9 : 0)]); } et[i] = g; const parNote = l.sort((a, b) => b[1] - a[1]).slice(0, nK);
      // Les objets qui rapportent un PA ou un PM sont toujours essayés, même s'ils tapent moins.
      const pam = l.filter(([o]) => o.v[I.pa] > 0 || o.v[I.pm] > 0).slice(0, nK); return [...new Set([...parNote, ...pam].map(([o]) => o))]; });
    let ok = false;
    for (let i = 0; i < NS; i++) for (let j = i + 1; j < NS; j++) {
      const gi = et[i], gj = et[j]; let bi = gi, bj = gj;
      for (const a of tops[i]) { et[i] = a; for (const b of tops[j]) { et[j] = b; const s = evaluer(et); if (s > cur + 1e-9) { cur = s; bi = a; bj = b; ok = true; } } }
      et[i] = bi; et[j] = bj;
    }
    if (!ok) break;
    cur = descente(et);
  }
  return cur;
}
// Voisinage « panoplie » : chaque sous-ensemble (2 pièces ou plus) de chaque panoplie est posé, puis le reste redescend.
const LIMITE_PANOS = +opt('limite-panoplies', 40) * 1000; // en millisecondes
function descentePanoplies(et) {
  const fin = Date.now() + LIMITE_PANOS;
  let best = et.slice(), cur = descentePaires(best, PAIRES), ok = true;
  for (let tour = 0; ok && tour < 6; tour++) {
    ok = false;
    for (const pano of PSETS.l) for (let m = 3; m < 1 << Math.min(pano.length, 9); m++) {
      if (Date.now() > fin) return best;
      const ch = pano.filter((_, i) => m & (1 << i)); if (ch.length < 2) continue;
      const e = best.slice(); poser(e, ch); evaluer(e);
      if (brut < 0.75 * cur) continue;
      if (descente(e) > cur + 1e-6) { cur = descentePaires(e, PAIRES); best = e; ok = true; }
    }
  }
  return best;
}
function marcheRecuit(et, iter, T0, T1) {
  let cur = evaluer(et), bs = cur, best = et.slice(), Tm = T0; const av = new Array(NS);
  for (let k = 0; k < iter; k++) {
    if (k % 500 === 0) Tm = T0 * Math.pow(T1 / T0, k / iter);
    for (let i = 0; i < NS; i++) av[i] = et[i];
    const x = r();
    if (x < 0.15) { const ch = tirerPano().filter(() => r() < 0.7); if (ch.length < 2) continue; poser(et, ch); }
    else { const nm = x < 0.65 ? 1 : x < 0.92 ? 2 : 3; for (let j = 0; j < nm; j++) { const i = Math.floor(r() * NS); et[i] = tirer(i); } }
    const s = evaluer(et);
    if (s >= cur || r() < Math.exp((s - cur) / Tm)) { cur = s; if (s > bs) { bs = s; best = et.slice(); } } else for (let i = 0; i < NS; i++) et[i] = av[i];
  }
  return best;
}
// Un recuit complet (la moitié du budget), puis des réchauffes depuis le meilleur stuff.
function recuit(depart) {
  let best = depart ? depart.slice() : marcheRecuit(candidats.map((_, i) => tirer(i)), ITER / 2, 500, 3);
  descente(best); let bs = evaluer(best);
  const nR = 6;
  for (let k = 0; k < nR; k++) {
    const e = marcheRecuit(best.slice(), ITER / 2 / nR, [150, 100, 60][k % 3], 2); descente(e);
    const s = evaluer(e); if (s > bs) { bs = s; best = e; }
  }
  descentePaires(best, PAIRES);
  return best;
}
const t0 = Date.now();
let depart = null;
if (opt('departs')) {
  let b = -Infinity;
  for (const d of JSON.parse(readFileSync(opt('departs'), 'utf8'))) {
    const e = SLOTS.map((s) => (s === 'dofus1' ? OCRE : PAR_ID.get(d.objets[s]) || null)), s = evaluer(e);
    if (s > b) { b = s; depart = e; }
  }
}
// --essais n : n recuits dans le même processus (le premier depuis le départ donné, les autres au hasard) ; le meilleur est gardé.
const notes = [];
let etat = null;
if (argv.includes('--descente-seule')) etat = depart.slice();
else for (let k = 0, b = -Infinity; k < +opt('essais', 1); k++) { const e = recuit(k === 0 ? depart : null), n = evaluer(e); notes.push(Math.round(brut * 100) / 100 * (penalite ? -1 : 1)); if (n > b) { b = n; etat = e; } }
if (argv.includes('--descente-seule')) descentePaires(etat, PAIRES);
// --bannir : pour chaque objet du meilleur stuff, un recuit au hasard où cet objet est interdit, puis une descente avec tous
// les objets. Oblige à visiter d'autres familles de stuffs. --part i/n : seulement une partie des objets (processus en parallèle).
if (argv.includes('--bannir')) {
  const [pi, pn] = opt('part', '0/1').split('/').map(Number), base = etat.slice(); let b = evaluer(etat);
  for (let i = 0; i < NS; i++) {
    if (i % pn !== pi || SLOTS[i] === 'dofus1' || !base[i]) continue;
    banni = base[i]; const e = recuit(null); banni = null; descentePaires(e, PAIRES);
    const n = evaluer(e); notes.push(Math.round(brut * 100) / 100 * (penalite ? -1 : 1)); if (n > b) { b = n; etat = e; }
  }
}
if (argv.includes('--panoplies')) etat = descentePanoplies(etat);

// ---------- Résultat, recalculé avec la formule complète ----------
const note = evaluer(etat), points = Object.fromEntries(ELV.map((e, i) => [CARAC[e], repBest[i]])), scoreRapide = brut, pen = penalite, tot = Object.fromEntries(K.map((k, i) => [k, T[i]]));
const st = { fo: tot.fo + 100, int: tot.int + 100, cha: tot.cha + 100, agi: tot.agi + 100, pui: tot.pui, doT: tot.doT + tot.do, doF: tot.doF + tot.do, doE: tot.doE + tot.do, doA: tot.doA + tot.do, doN: tot.doN + tot.do,
  crit: tot.crit, doCrit: tot.doCrit, sorts: tot.sorts, dist: tot.dist, melee: tot.melee, ...(tot.turquoise ? { turquoise: 1 } : {}), niveau: 200 };
for (const [k, v] of Object.entries(points)) st[k] += v;
const mj = meilleurJeu(JEUX, st, null, null);
if (Math.abs(mj.score - scoreRapide) > 0.01) throw new Error(`Évaluation rapide ${scoreRapide} ≠ formule complète ${mj.score}`);
const compte = {}; etat.forEach((o) => { if (o && o.setId > 0) compte[o.setId] = (compte[o.setId] || 0) + 1; });
const ecartV = ELV.map((e) => degatsLigne(e, [22, 25], [26, 30], 10, st).moyenne), res = RESI.map((k) => T[k]);
const NR = ['terre', 'feu', 'eau', 'air', 'neutre'];
const sortie = { voie: VOIE, niveau: 200, profil: PROFIL, exo: EXO, pmDemande: PM_MIN, objets: Object.fromEntries(SLOTS.map((s, i) => [s, etat[i]?.nom ?? null])), ids: Object.fromEntries(SLOTS.map((s, i) => [s, etat[i]?.id ?? null])),
  panoplies: Object.entries(compte).filter(([id, n]) => n >= 2 && SETV[setIdx.get(+id)]?.[n]).map(([id, n]) => `${nom(SETS.get(+id))} ${n}`),
  points, pa: Math.min(12, 7 + tot.pa + EXO_PA), pm: Math.min(6, 3 + tot.pm + EXO_PM), paTotal: 7 + tot.pa + EXO_PA, pmTotal: 3 + tot.pm + EXO_PM, pv: PV_BASE + tot.vit, po: tot.po,
  resistancesPct: { ...Object.fromEntries(NR.map((n, i) => [n, res[i]])), min: Math.min(...res), moyenne: Math.round(res.reduce((a, b) => a + b, 0) * 2) / 10 },
  ecartElements: ELV.length > 1 ? Math.round((Math.max(...ecartV) / Math.min(...ecartV) - 1) * 1000) / 10 : 0,
  stats: st, combos: Object.fromEntries(Object.entries(mj.degats).map(([k, v]) => [k, Math.round(v)])), score: Math.round(mj.score * 100) / 100, note, contraintesRespectees: pen === 0, essais: notes, graine: GRAINE, secondes: Math.round((Date.now() - t0) / 100) / 10 };
if (opt('sortie')) writeFileSync(opt('sortie'), JSON.stringify(sortie, null, 1));
else { console.log(Object.entries(CAND).map(([f, l]) => `${f} ${l.length}/${avantTri[f]}`).join(', ')); console.log(JSON.stringify(sortie, null, 1)); }
