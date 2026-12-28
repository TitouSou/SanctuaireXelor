// Pilote des voies : calcule, pour chaque voie, les stuffs Offensif et Équilibré et les combos de toutes les
// situations (T1 à 13 et 12 PA, T2 à 22 et 23 PA, corps à corps), en faisant des allers-retours stuff ↔ combos.
//
// Usage :  node outils/pilote_voies.mjs [--voies terre-eau,feu] [--travailleurs 7] [--beam 4000] [--beam-final 12000]
//                                        [--essais 16] [--iter 100000] [--paires 12] [--tours 3] [--dossier outils/resultats/voies]
// Par défaut : toutes les voies sauf Terre-Feu (déjà vérifiée en jeu ; --voies terre-feu la relance comme contrôle).
//
//         node outils/pilote_voies.mjs --equilibres-seulement [--voies …]
//         [--passes-max 10] [--passes-stables 2] [--trouve-min 3]
// Recalcule seulement les stuffs Équilibrés (nouveau profil du 16/11/2026), sur les combos déjà publiés
// (site/data/voies/<voie>.json, les 4 combos T1 / T2), sans toucher aux Offensifs ni aux combos. Par défaut : les
// 11 voies, Terre-Feu comprise. Le 1er essai part de l'Offensif. Les dégâts « equilibre » de chaque combo (corps à
// corps compris) et la moyenne sont recalculés avec le nouveau stuff dans outils/resultats/voies/<voie>.json ; il
// reste à lancer outils/publier_voies.mjs. Une voie dont aucun essai ne respecte toutes les contraintes n'est pas
// modifiée : son meilleur compromis est écrit à part (<voie>.equilibre-compromis.json).
//
//         node outils/pilote_voies.mjs --offensifs-seulement [--voies …] [--passes-max 10] [--passes-stables 2] [--trouve-min 3]
// Même chose pour les stuffs Offensifs (18/11/2026) : sur les combos publiés, sans toucher aux Équilibrés ni aux
// combos. Le 1er essai part de l'Offensif actuel, un essai de plus part de l'Équilibré (il respecte aussi les
// contraintes de l'Offensif : l'Offensif ne peut donc pas taper moins que lui). Les dégâts « offensif » de chaque
// combo (corps à corps compris) et la moyenne sont recalculés.
//
// Méthode des passes (les deux modes ci-dessus) : une passe = --essais essais (16) de l'optimiseur, chacun avec sa
// graine (passe 1 : graines 1 à 16, passe 2 : 17 à 32…) ; le 1er essai de chaque passe part du meilleur stuff trouvé,
// les 15 autres partent au hasard. On s'arrête quand le meilleur n'a pas bougé pendant --passes-stables passes ET a
// été retrouvé au moins --trouve-min fois par des essais partis au hasard ; au plus --passes-max passes.
//
// Règles (✅ choix du joueur, 13/11/2026) :
//  - un seul jeu de variantes par voie pour tous ses combos (on ne change pas de variante en plein combat) ;
//  - Glas exclu (niveau 200) ; Perturbation exclue en Terre-Feu seulement ;
//  - le score d'un stuff est la moyenne des 4 combos T1 / T2 ; le corps à corps n'y compte pas ;
//  - équilibre entre éléments : 10 % (bi-éléments), 20 % (multi) ;
//  - Équilibré (nouveau profil, 16/11/2026) : 12 PA / 6 PM, au moins 3 500 PV (4 500 PV n'est qu'un repère), aucune
//    résistance % négative sur les cinq éléments, moyenne des cinq ≥ 20 %, pas de condition de portée.
//
// Méthode, pour chaque voie :
//  0. stuff fictif de la voie (bonnes stats dans ses éléments) → recherche des 4 combos → un seul jeu de variantes ;
//  1. optimisation du stuff Offensif sur ces combos → nouvelle recherche des combos avec ce stuff ; on recommence
//     tant que les combos changent et progressent (--tours au plus) ;
//  2. recherche finale (--beam-final), stuff Offensif et Équilibré optimisés sur les combos retenus, recherche des
//     combos avec l'Équilibré (on garde, situation par situation, le combo le plus fort sur les deux stuffs) ;
//  3. corps à corps (T1 à 12 PA, T2 à 22 PA) avec le jeu de variantes de la voie.
// Variantes en conflit : on essaie chaque variante de la paire et on garde celle qui maximise la moyenne des combos.
// Chaque tâche (recherche ou essai d'optimiseur) est mise en cache : relancer le pilote reprend où il s'était arrêté.
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SP } from '../moteur/sorts.mjs';
import { VOIES, combo, comboJeu, comboOrdonne, jouable, lignesComparables, bannisHorsVoie } from './degats.mjs';
import { fuiteStuff, FUITE_SANS_TACLE } from './fuite.mjs';
import { lireArme, degatsCoupArme, TYPES_ARMES } from '../moteur/armes.mjs';
import { SITUATIONS_SCORE, SITUATIONS, departCombo } from '../moteur/situations.mjs';
import { creerSimulateur } from '../moteur/simulateur.mjs';
import { empecheLesPAPM } from './conditions.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(`--${k}`); return i >= 0 ? argv[i + 1] : d; };
const EQ_SEUL = argv.includes('--equilibres-seulement'), OFF_SEUL = argv.includes('--offensifs-seulement');
const AVEC_ARME = argv.includes('--avec-arme');
// --combos-seulement (01/12/2026, demande du joueur) : nouvelle recherche des combos des stuffs publiés (Terre-Feu sans
// Sakochère compris), sans toucher aux stuffs ; voir traiterVoieCombos.
const COMBOS_SEULS = argv.includes('--combos-seulement');
const PROFIL_SEUL = EQ_SEUL ? 'equilibre' : OFF_SEUL ? 'offensif' : null;
if (EQ_SEUL && OFF_SEUL) { console.error('--equilibres-seulement et --offensifs-seulement : un seul à la fois'); process.exit(1); }
// --niveau 200 (29/11/2026, demande du joueur : stuffs de l'arrivée au niveau 200) : Glas autorisé dans les combos,
// optimiseur en mode « n200 » (règles d'objets du niveau 200, voir outils/optimiseur_stuff.mjs), résultats à part dans
// outils/resultats/voies-200/ (le niveau 199 n'est jamais touché).
const NIVEAU = +opt('niveau', 199);
if (![199, 200].includes(NIVEAU)) { console.error(`Niveau inconnu : ${NIVEAU} (199 ou 200)`); process.exit(1); }
const N200 = NIVEAU === 200;
if (N200) { console.error('Niveau 200 : utiliser outils/pilote_200.mjs (règles du 28/12/2026). Les résultats et le cache de voies-200/ sont faux.'); process.exit(1); }
const CFG = {
  voies: (opt('voies') || Object.keys(VOIES).filter((v) => PROFIL_SEUL || AVEC_ARME || COMBOS_SEULS || v !== 'terre-feu').join(',')).split(','),
  armes: +opt('armes', 4), // --avec-arme : nombre d'armes essayées au départ (les meilleures en dégâts par PA)
  travailleurs: +opt('travailleurs', 7), beam: +opt('beam', 4000), beamFinal: +opt('beam-final', 12000),
  essais: +opt('essais', 16), iter: +opt('iter', 100000), tours: +opt('tours', 3), paires: +opt('paires', 12),
  dossier: opt('dossier', join(HERE, 'resultats', N200 ? 'voies-200' : COMBOS_SEULS ? 'voies-combos' : 'voies')),
  // --equilibres-seulement / --offensifs-seulement : passes jusqu'à convergence (voir recalculerProfil).
  passesMax: +opt('passes-max', 10), passesStables: +opt('passes-stables', 2), trouveMin: +opt('trouve-min', 3),
};
// PM du stuff (✅ 24/11/2026) : --pm-min 5 --pm-max 5 cherche des stuffs à exactement 5 PM (12 PA toujours obligatoires).
// --rapide (24/11/2026) : sans recuit, une descente (objet par objet, puis par paires) depuis chaque stuff de départ ; sert
// à refaire les stuffs à 6 PM en partant des stuffs publiés dont on retire l'Arcaniste (choix du joueur).
// --depistage (24/11/2026) : une seule passe (16 essais) ; sert à repérer les stuffs à 5 PM qui peuvent passer le seuil de +5 %.
const RAPIDE = argv.includes('--rapide'), DEPISTAGE = argv.includes('--depistage');
// (--depistage --passes-max 2 : une 2e passe, qui reprend la 1re depuis le cache.)
if (DEPISTAGE && opt('passes-max') === undefined) CFG.passesMax = 1;
const METHODE = RAPIDE ? 'rapide' : DEPISTAGE ? 'depistage' : 'complete';
// --sans-sako (28/11/2026, demande du joueur) : stuffs sans la Sakochère ni les montiliers à PA hors de portée, montures
// autorisées (optimiseur --mode sans-sako). Résultats à part : <dossier>/stuffs-sans-sako-<pm>/ ; les stuffs publiés et
// stuffs-pm6/, stuffs-pm5/ ne sont pas touchés. Seulement avec --offensifs-seulement / --equilibres-seulement.
const SANS_SAKO = argv.includes('--sans-sako');
// Niveau 200 : les modes à un seul profil lisent les combos publiés du site (niveau 199) : pas encore prévus au niveau 200.

if (SANS_SAKO && !PROFIL_SEUL) { console.error('--sans-sako va avec --offensifs-seulement ou --equilibres-seulement'); process.exit(1); }
if (SANS_SAKO && N200) { console.error('--sans-sako ne va pas avec --niveau 200'); process.exit(1); }
if (PROFIL_SEUL && N200) { console.error('--offensifs-seulement / --equilibres-seulement : pas encore prévus au niveau 200'); process.exit(1); }
const MODE_OBJETS = N200 ? 'n200' : SANS_SAKO ? 'sans-sako' : 'sans';
const PM_MIN = +opt('pm-min', 6), PM_MAX = opt('pm-max') === undefined ? Infinity : +opt('pm-max');
const PM_TAG = PM_MIN === 6 && !Number.isFinite(PM_MAX) ? 'pm6' : PM_MIN === PM_MAX ? `pm${PM_MIN}` : `pm${PM_MIN}-${PM_MAX}`;
const CACHE = join(CFG.dossier, 'cache');
mkdirSync(CACHE, { recursive: true });
for (const v of CFG.voies) if (!VOIES[v]) { console.error(`Voie inconnue : ${v}`); process.exit(1); }

const t0 = Date.now();
const horo = () => { const s = Math.round((Date.now() - t0) / 1000); return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
function journal(voie, msg) {
  const l = `[${horo()}] ${voie.padEnd(9)} ${msg}`;
  console.log(l);
  appendFileSync(join(CFG.dossier, 'journal.txt'), l + '\n');
}

// ---------- File de processus ----------
let actifs = 0;
const attente = [];
const libere = () => { actifs--; if (attente.length) attente.shift()(); };
async function processus(args) {
  if (actifs >= CFG.travailleurs) await new Promise((r) => attente.push(r));
  actifs++;
  try {
    return await new Promise((res, rej) => {
      const p = spawn(process.execPath, args, { stdio: ['ignore', 'ignore', 'pipe'] });
      let err = '';
      p.stderr.on('data', (d) => { err += d; });
      p.on('close', (code) => (code === 0 ? res() : rej(new Error(`Échec (${code}) : ${args.slice(0, 3).join(' ')}\n${err.slice(-2000)}`))));
    });
  } finally { libere(); }
}
// Tâche mise en cache : clé = empreinte de la description.
async function tache(type, spec, lancer) {
  const cle = createHash('sha1').update(JSON.stringify({ type, spec })).digest('hex').slice(0, 20);
  const sortie = join(CACHE, `${type}-${cle}.json`);
  if (!existsSync(sortie)) await lancer(cle, sortie);
  return JSON.parse(readFileSync(sortie, 'utf8'));
}

// Recherche d'un combo (outils/tache_recherche.mjs).
// abyssal (niveau 200) : départs d'un stuff qui porte le Dofus Abyssal (4 PM, ou +1 PA au corps à corps).
function recherche(stats, bannis, situation, beam, arme = null, abyssal = false, tacle = false) {
  // moteur : version des règles (2 = corrections du joueur du 14/11/2026) ; une nouvelle version refait les recherches.
  // Avec une arme (coup d'arme, 18/11/2026) : version 3, l'arme fait partie de la description.
  // zones : dégressivité des zones (01/12/2026) dans le moteur ; les recherches faites avant sont refaites.
  const spec = { situation, stats, bannis: [...new Set(bannis)].sort(), beam, moteur: 2, ...(arme ? { moteur: 3, arme } : {}), ...(N200 ? { niveau: 200 } : {}), ...(abyssal ? { abyssal: true } : {}), zones: 1, departs: 2, ...(tacle ? { tacle: true } : {}) }; // departs 2 : monstre à 1, 2 ou 4 cases (01/12/2026) ; tacle : stuff à 80 de fuite ou moins (01/12/2026)
  return tache('recherche', spec, async (cle, sortie) => {
    const f = join(CACHE, `recherche-${cle}.spec.json`);
    writeFileSync(f, JSON.stringify(spec));
    await processus([join(HERE, 'tache_recherche.mjs'), f, sortie]);
  });
}
// Optimisation d'un stuff : --essais essais en parallèle (un processus par graine), on garde le meilleur.
// Le 1er essai part du stuff « depart » (objets), ce qui garantit de ne jamais faire moins bien.
// graine0 : décalage des graines (passes successives de recalculerProfil : graines 17 à 32, puis 33 à 48…).
// Le résultat porte aussi la liste de tous les essais (propriété « essais », non écrite dans les fichiers).
// descente : sans recuit, descente objet par objet et par paires depuis « depart » (mode --rapide, 24/11/2026).
async function optimiser(voie, profil, combos, depart, { graine0 = 0, nb = CFG.essais, descente = false } = {}) {
  const essais = await Promise.all(Array.from({ length: nb }, (_, i) => {
    const spec = { voie, profil, combos, depart: i === 0 ? depart || null : null, graine: graine0 + i + 1, iter: CFG.iter, paires: CFG.paires, version: 2, malus: 2, // malus 2 : plus petit malus (17/11/2026)
      ...(combos.jeux ? { armes: 1 } : {}), // jeux de combos et coup d'arme (18/11/2026)
      // version 2 : descente par paires (les essais de la version 1 ne servent plus)
      ...(profil === 'equilibre' ? { profilEquilibre: '2026-11-16' } : {}), // nouveau profil Équilibré : les anciens essais ne servent plus
      ...(descente ? { methode: 'descente' } : {}),
      ...reglesObjets() }; // objets exclus et minimum de PM (24/11/2026) : un changement de ces règles refait les essais
    return tache('stuff', spec, async (cle, sortie) => {
      const fc = join(CACHE, `stuff-${cle}.combos.json`);
      writeFileSync(fc, JSON.stringify(combos));
      const a = [join(HERE, 'optimiseur_stuff.mjs'), '--voie', voie, '--profil', profil, '--essais', '1', '--iter', String(CFG.iter),
        '--graine', String(graine0 + i + 1), '--combos', fc, '--sortie', sortie, '--paires', String(CFG.paires), ...argsPM(), ...(descente ? ['--descente-seule'] : [])];
      if (spec.depart) { const fd = join(CACHE, `stuff-${cle}.depart.json`); writeFileSync(fd, JSON.stringify({ objets: depart })); a.push('--depart', fd); }
      await processus(a);
    });
  }));
  const ok = essais.filter((e) => e.contraintesRespectees);
  const pool = ok.length ? ok : essais;
  const best = pool.reduce((a, b) => (b.score > a.score ? b : a));
  const meme = pool.filter((e) => e.score === best.score).length;
  Object.defineProperty(best, 'essais', { value: essais, enumerable: false });
  const rp = best.resistancesPct;
  journal(voie, `stuff ${profil} : ${best.score} (trouvé ${meme} fois sur ${nb}${ok.length ? '' : ', CONTRAINTES NON RESPECTÉES'}) — ${best.pv} PV, PO ${best.po}${rp ? `, résistances % min ${rp.min} / moyenne ${rp.moyenne}` : ''}, ${best.ecartElements}`);
  return best;
}

// ---------- Variantes ----------
const autresVariantes = (P, o) => Object.keys(SP).filter((k) => SP[k].p === P && k !== o);
const bannisDe = (base, fixes) => [...base, ...Object.entries(fixes).flatMap(([P, o]) => autresVariantes(P, o))];
function conflits(res) {
  const parPaire = {};
  for (const r of Object.values(res)) for (const [P, o] of Object.entries(r.load)) (parPaire[P] ||= new Set()).add(o);
  return Object.entries(parPaire).filter(([, s]) => s.size > 1).map(([P, s]) => [P, [...s]]);
}
const variantesDe = (res) => Object.fromEntries(Object.values(res).flatMap((r) => Object.entries(r.load)).sort());
const moyenneRes = (res, sits) => sits.reduce((a, s) => a + res[s].degats, 0) / sits.length;

// Recherche des combos des situations « sits », puis résolution des conflits de variantes, paire par paire.
async function resoudre(voie, stats, base, sits, beam, fixes = {}, arme = null, abyssal = false, tacle = false) {
  const lancer = async (fx, garder = {}) => Object.fromEntries(await Promise.all(sits.map(async (s) =>
    [s, garder[s] || await recherche(stats, bannisDe(base, fx), s, beam, arme, abyssal, tacle)])));
  let res = await lancer(fixes);
  for (let n = 0; n < 20; n++) {
    const c = conflits(res);
    if (!c.length) return { res, fixes, variantes: variantesDe(res) };
    const [P, options] = c[0];
    const essais = await Promise.all(options.map(async (o) => {
      const fx = { ...fixes, [P]: o };
      const garder = Object.fromEntries(sits.filter((s) => !res[s].load[P] || res[s].load[P] === o).map((s) => [s, res[s]]));
      const r = await lancer(fx, garder);
      return { o, fx, r, moy: moyenneRes(r, sits) };
    }));
    const best = essais.reduce((a, b) => (b.moy > a.moy ? b : a));
    journal(voie, `  variantes (paire ${P}) : ${essais.map((e) => `${e.o} ${Math.round(e.moy)}`).join(' / ')} → ${best.o}`);
    fixes = best.fx; res = best.r;
  }
  throw new Error(`${voie} : conflits de variantes non résolus`);
}

// ---------- Outils ----------
// Stuff fictif de départ : stats proches des stuffs Terre-Feu, réparties sur les éléments de la voie.
function statsFictives(elements) {
  const c = { 1: 1000, 2: 880, 4: 700 }[elements.length], d = { 1: 80, 2: 65, 4: 50 }[elements.length];
  const CAR = { T: 'fo', F: 'int', E: 'cha', A: 'agi' }, DOK = { T: 'doT', F: 'doF', E: 'doE', A: 'doA' };
  const s = { fo: 100, int: 100, cha: 100, agi: 100, pui: 120, doT: 0, doF: 0, doE: 0, doA: 0, doN: 26, crit: 72, doCrit: 137, sorts: 6, ...(N200 ? { niveau: 200 } : {}) };
  for (const e of elements) { s[CAR[e]] = c; s[DOK[e]] = d; }
  return s;
}
const lignesDe = (res, sits) => Object.fromEntries(sits.map((s) => [s, res[s].lignes]));
// Niveau 200 (29/11/2026) : le Dofus Turquoise y est autorisé dès la recherche complète ; l'optimiseur a alors besoin de
// l'ordre des coups (sequence, écrit par outils/tache_recherche.mjs). Au niveau 199 : les lignes seules, comme avant.
// Avec resA (combos cherchés avec l'Abyssal, 4 PM) : un deuxième jeu, jouable seulement par un stuff qui porte l'Abyssal.
const jeu200 = (nom, res, sits, abyssal) => ({ nom, arme: null, ...(abyssal ? { abyssal: true } : {}),
  combos: Object.fromEntries(sits.map((s) => [s, { lignes: res[s].lignes, coups: res[s].coups || [], sequence: res[s].sequence, melee: res[s].melee }])) });
const pourOpt = (combos, res, resA = null) => (N200 ? { jeux: [jeu200('combos', res, Object.keys(combos), false),
  ...(resA ? [jeu200("combos avec l'Abyssal (4 PM)", resA, Object.keys(combos), true)] : [])] } : combos);
// Dégâts d'un combo trouvé, avec un stuff (niveau 200 : effets des Dofus, dans l'ordre des coups ; sinon les lignes).
const degatsFiche = (r, stats, situation) => (N200 ? comboJeu({ lignes: r.lignes, sequence: r.sequence, melee: r.melee }, stats, null, null, situation) : combo(r.lignes, stats));
const moyenne = (combos, stats) => { const v = Object.values(combos); return v.reduce((a, c) => a + combo(c, stats), 0) / v.length; };
const signature = (combos) => JSON.stringify(Object.entries(combos).map(([k, l]) => [k, Object.entries(l).sort()]));
const resume = (res, sits) => sits.map((s) => `${s} ${Math.round(res[s].degats)}`).join(', ');

// ---------- Une voie ----------
async function traiterVoie(voie) {
  const fichier = join(CFG.dossier, `${voie}.json`);
  const V = VOIES[voie], base = V.sansPerturbation ? ['Perturbation'] : [];
  const S = SITUATIONS_SCORE, historique = [];
  journal(voie, `début (éléments ${V.elementsPoints.join('')}, écart ${V.ecart} %, ${base.length ? 'sans Perturbation' : 'Perturbation autorisée'})`);

  // 0. Combos avec le stuff fictif.
  let R = await resoudre(voie, statsFictives(V.elementsPoints), base, S, CFG.beam);
  let combos = lignesDe(R.res, S), resC = R.res;
  // Niveau 200 : les mêmes combos cherchés pour un stuff qui porte l'Abyssal (4 PM), à chaque recherche.
  const chercherAbyssal = (stats, beam) => (N200 ? resoudre(voie, stats, base, S, beam, {}, null, true) : null);
  let RA = await chercherAbyssal(statsFictives(V.elementsPoints), CFG.beam);
  journal(voie, `tour 0 (stuff fictif) : ${resume(R.res, S)}${RA ? ` ; avec l'Abyssal : ${resume(RA.res, S)}` : ''}`);
  historique.push({ tour: 0, combos: resume(R.res, S) });

  // 1. Allers-retours stuff ↔ combos.
  let off = null;
  for (let k = 1; k <= CFG.tours; k++) {
    off = await optimiser(voie, 'offensif', pourOpt(combos, resC, RA?.res), off?.objets);
    const R2 = await resoudre(voie, off.stats, base, S, CFG.beam);
    if (N200) RA = await chercherAbyssal(off.stats, CFG.beam);
    const c2 = lignesDe(R2.res, S), avant = moyenne(combos, off.stats), apres = moyenne(c2, off.stats);
    journal(voie, `tour ${k} : stuff ${off.score} ; combos avec ce stuff ${Math.round(avant)} → ${Math.round(apres)} (${resume(R2.res, S)})`);
    historique.push({ tour: k, stuff: off.score, avant: Math.round(avant), apres: Math.round(apres), combos: resume(R2.res, S) });
    const progres = signature(c2) !== signature(combos) && apres > avant + 0.5;
    if (!progres) break; // combos stables : le stuff est optimisé sur les bons combos
    R = R2; combos = c2; resC = R2.res;
  }

  // 2. Recherche finale, puis stuffs Offensif et Équilibré.
  const Rf = await resoudre(voie, off.stats, base, S, CFG.beamFinal);
  const cf = lignesDe(Rf.res, S);
  journal(voie, `recherche finale (faisceau ${CFG.beamFinal}) : ${Math.round(moyenne(combos, off.stats))} → ${Math.round(moyenne(cf, off.stats))}`);
  if (moyenne(cf, off.stats) > moyenne(combos, off.stats)) { R = Rf; combos = cf; resC = Rf.res; }
  if (N200) { const RAf = await chercherAbyssal(off.stats, CFG.beamFinal); if (moyenneRes(RAf.res, S) > moyenneRes(RA.res, S)) RA = RAf; }
  off = await optimiser(voie, 'offensif', pourOpt(combos, resC, RA?.res), off.objets);
  let eq = await optimiser(voie, 'equilibre', pourOpt(combos, resC, RA?.res), off.objets);
  // L'Équilibré respecte aussi les contraintes de l'Offensif : s'il tape plus, l'Offensif repart de lui.
  const offensifAuMoinsEquilibre = async () => {
    if (eq.score > off.score) { journal(voie, 'l\'Équilibré tape plus que l\'Offensif : nouvel essai de l\'Offensif à partir de lui'); off = await optimiser(voie, 'offensif', pourOpt(combos, resC, RA?.res), eq.objets); }
  };
  await offensifAuMoinsEquilibre();

  // Combos cherchés aussi avec l'Équilibré, dans le jeu de variantes de la voie ; on garde le plus fort sur les deux stuffs.
  const bannisVoie = bannisDe(base, R.variantes);
  const choix = { ...R.res }, trouve = Object.fromEntries(S.map((s) => [s, 'offensif']));
  for (const s of S) {
    const r = await recherche(eq.stats, bannisVoie, s, CFG.beamFinal);
    const somme = (x) => combo(x.lignes, off.stats) + combo(x.lignes, eq.stats);
    const essai = { ...choix, [s]: r };
    if (somme(r) > somme(choix[s]) + 0.5 && !conflits(essai).length) { choix[s] = r; trouve[s] = 'equilibre'; }
  }
  const cfin = lignesDe(choix, S);
  if (signature(cfin) !== signature(combos)) {
    combos = cfin; resC = choix;
    journal(voie, 'combos changés par la recherche avec l\'Équilibré : nouvelle optimisation des stuffs');
    off = await optimiser(voie, 'offensif', pourOpt(combos, resC, RA?.res), off.objets);
    eq = await optimiser(voie, 'equilibre', pourOpt(combos, resC, RA?.res), eq.objets);
    await offensifAuMoinsEquilibre();
  }
  const variantes = variantesDe(choix);

  // 3. Corps à corps, avec le jeu de variantes de la voie (les paires libres restent libres).
  // Niveau 200 : si l'Offensif porte l'Abyssal, son corps à corps se joue avec +1 PA.
  const offAbyssal = N200 && !!off.stats.abyssal;
  const Rc = await resoudre(voie, off.stats, bannisDe(base, variantes), ['CAC_T1', 'CAC_T2'], CFG.beamFinal, {}, null, offAbyssal);

  const fiche = (r, src, sit) => ({
    caseMonstre: r.caseMonstre, actions: r.actions, lignes: r.lignes, paRestants: r.paRestants, journal: r.journal,
    ...(N200 ? { sequence: r.sequence, melee: r.melee, ...(r.abyssal ? { abyssal: true } : {}) } : {}),
    degats: { offensif: Math.round(degatsFiche(r, off.stats, sit)), equilibre: Math.round(degatsFiche(r, eq.stats, sit)) }, trouveAvec: src,
  });
  const sortie = {
    voie, elements: V.elementsPoints, date: new Date().toISOString().slice(0, 10), statut: 'simulé',
    reglages: { beam: CFG.beam, beamFinal: CFG.beamFinal, essais: CFG.essais, iter: CFG.iter, bannis: N200 ? base : [...base, 'Glas'] },
    variantes: { ...variantes, ...variantesDe(Rc.res) },
    stuffs: { offensif: off, equilibre: eq },
    combos: Object.fromEntries(S.map((s) => [s, fiche(choix[s], trouve[s], s)])),
    // Niveau 200 : combos d'un stuff qui porte l'Abyssal (4 PM) ; le jeu retenu par chaque stuff est dans combosRetenus.
    ...(RA ? { variantesAbyssal: RA.variantes, combosAbyssal: Object.fromEntries(S.map((s) => [s, fiche(RA.res[s], 'offensif', s)])) } : {}),
    corpsACorps: Object.fromEntries(['CAC_T1', 'CAC_T2'].map((s) => [s, fiche(Rc.res[s], 'offensif', s)])),
    // (niveau 200 : la moyenne est le score des stuffs, sur leur jeu retenu, effets des Dofus compris)
    moyenne: N200 ? { offensif: Math.round(off.score), equilibre: Math.round(eq.score) } : { offensif: Math.round(moyenne(combos, off.stats)), equilibre: Math.round(moyenne(combos, eq.stats)) },
    historique,
  };
  writeFileSync(fichier, JSON.stringify(sortie, null, 1));
  journal(voie, `TERMINÉ : moyenne Offensif ${sortie.moyenne.offensif}, Équilibré ${sortie.moyenne.equilibre} ; corps à corps ${resume(Rc.res, ['CAC_T1', 'CAC_T2'])}`);
}

// ---------- Un seul profil (--equilibres-seulement, --offensifs-seulement) ----------
// Format 2 (24/11/2026) : depuis le coup d'arme, chaque stuff a ses combos (site/data/voies/<voie>.json : combos.offensif,
// combos.equilibre). Le stuff recalculé est noté sur le meilleur jeu jouable avec son arme parmi : les combos publiés de
// l'Offensif, ceux de l'Équilibré, et les combos d'avant le coup d'arme (sans arme, toujours jouables : un stuff qui change
// d'arme n'est donc jamais à 0). Les combos ne sont pas recherchés à nouveau.
// Le résultat est écrit à part, sans toucher aux résultats ni au site : <dossier>/stuffs-<pm>/<voie>.<profil>.json
// (<pm> : pm6, ou pm5 avec --pm-min 5 --pm-max 5). Le choix entre 6 et 5 PM et la publication se font ensuite.
// Méthode des passes : voir passes() plus bas. Ce n'est pas une preuve d'optimalité : un meilleur stuff peut exister.
const SITE_VOIES = join(HERE, '..', 'site', 'data', 'voies');
const NOM = { offensif: 'Offensif', equilibre: 'Équilibré' };
const dossierPM = (tag, mode = MODE_OBJETS) => join(CFG.dossier, mode === 'sans-sako' ? `stuffs-sans-sako-${tag}` : `stuffs-${tag}`);
const lireSiExiste = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null);
function jeuxPublies(voie) {
  const pub = JSON.parse(readFileSync(join(SITE_VOIES, `${voie}.json`), 'utf8'));
  const r = JSON.parse(readFileSync(join(CFG.dossier, `${voie}.json`), 'utf8'));
  if (pub.format !== 2) throw new Error(`${voie} : site/data/voies/${voie}.json n'est pas au format 2`);
  const S = SITUATIONS_SCORE;
  // Ordre des coups (Dofus Turquoise, 24/11/2026) : chaque combo est rejoué par le moteur depuis son départ ; ses lignes
  // doivent être retrouvées à l'identique, sinon on s'arrête.
  const sequence = (s, fiche) => {
    const A = (fiche.coups || []).length ? armeDe(fiche.arme) : null;
    if ((fiche.coups || []).length && !A) throw new Error(`${voie} ${s} : arme introuvable (${fiche.arme})`);
    const sim = creerSimulateur({ stats: pub.stuffs.offensif.stats, opt: { tacle: !!SITUATIONS[s].tacle }, arme: A });
    const d = departCombo(s, fiche.caseMonstre), seq = sim.sequenceCombo(d, fiche.actions), l = sim.lignesCombo(d, fiche.actions);
    const tri = (o) => JSON.stringify(Object.entries(o).sort());
    if (lignesComparables(l) !== lignesComparables(fiche.lignes)) throw new Error(`${voie} ${s} : le combo rejoué ne retrouve pas ses lignes (${tri(l)} au lieu de ${tri(fiche.lignes)})`);
    return seq;
  };
  const jeu = (nom, fiches) => ({ nom, arme: S.map((s) => ((fiches[s].coups || []).length ? fiches[s].arme : null)).find(Boolean) || null,
    combos: Object.fromEntries(S.map((s) => [s, { lignes: fiches[s].lignes, coups: fiches[s].coups || [], sequence: sequence(s, fiches[s]) }])) });
  const jeux = [jeu("combos publiés de l'Offensif", pub.combos.offensif), jeu("combos publiés de l'Équilibré", pub.combos.equilibre)];
  if (r.avantArme) jeux.push(jeu("combos d'avant le coup d'arme (sans arme)", Object.fromEntries(S.map((s) => [s, { ...r.avantArme.combos[s], coups: [] }]))));
  if (!jeux.some((j) => !j.arme)) throw new Error(`${voie} : aucun jeu de combos sans coup d'arme`);
  const uniques = jeux.filter((j, i) => jeux.findIndex((x) => signatureJeu(x) === signatureJeu(j)) === i);
  return { pub, jeux: uniques };
}
async function recalculerProfil(voie, profil) {
  const autreProfil = profil === 'offensif' ? 'equilibre' : 'offensif', Nom = NOM[profil];
  const { pub, jeux } = jeuxPublies(voie);
  const ancien = pub.stuffs[profil], autre = pub.stuffs[autreProfil];
  // Départs. Le 1er essai de la passe 1 part du stuff publié du profil (à 5 PM : du meilleur stuff à 6 PM trouvé, s'il
  // existe) ; des essais de plus partent de l'autre stuff publié et, à 5 PM, des autres stuffs connus. Un objet devenu
  // exclu (l'Arcaniste, 24/11/2026) est retiré par l'optimiseur : son emplacement part vide et la recherche le remplit.
  const pm6 = PM_TAG === 'pm6' ? null : lireSiExiste(join(dossierPM('pm6'), `${voie}.${profil}.json`));
  const pm6Autre = PM_TAG === 'pm6' ? null : lireSiExiste(join(dossierPM('pm6'), `${voie}.${autreProfil}.json`));
  // À 6 PM avec --depistage (affinage, 25/11/2026) : une passe de recuit qui part du meilleur stuff à 6 PM déjà trouvé
  // (les descentes de --rapide sont déjà faites depuis tous les stuffs connus : pas d'autre départ).
  const actuel6 = PM_TAG === 'pm6' && DEPISTAGE ? lireSiExiste(join(dossierPM('pm6'), `${voie}.${profil}.json`)) : null;
  const depart0 = actuel6?.ok ? actuel6.best.objets : pm6?.best?.objets || ancien.objets;
  const bis = actuel6?.ok ? [] : [autre.objets, ...(pm6 ? [ancien.objets] : []), ...(pm6Autre?.best ? [pm6Autre.best.objets] : [])];
  // Mode --rapide : la descente part aussi des stuffs déjà trouvés pour cette voie (les deux profils, 6 PM et 5 PM) : un
  // stuff à 5 PM peut redevenir un bon stuff à 6 PM en changeant un ou deux objets, et inversement (25/11/2026).
  // En mode « sans-sako », elle part aussi des stuffs trouvés avec la Sakochère (stuffs-pm6/, stuffs-pm5/) : la Sakochère
  // est retirée par l'optimiseur et sa case remplie par la descente (28/11/2026).
  if (RAPIDE) for (const mode of SANS_SAKO ? ['sans-sako', 'sans'] : ['sans']) for (const tag of ['pm6', 'pm5']) for (const pr of [profil, autreProfil]) {
    const x = lireSiExiste(join(dossierPM(tag, mode), `${voie}.${pr}.json`));
    if (x?.ok && x.best?.objets) bis.push(x.best.objets);
  }
  journal(voie, `${Nom} seul (${PM_TAG}${SANS_SAKO ? " sans Sakochère" : ""}) : publié ${ancien.score} (${ancien.pv} PV, ${ancien.pm} PM) ; jeux : ${jeux.map((j) => j.nom).join(' / ')}${pm6 ? ` ; départ du meilleur à 6 PM (${pm6.best.score})` : ''}`);
  const P = RAPIDE ? await descentes(voie, profil, pourOptimiseur(jeux), [depart0, ...bis], `${Nom} ${PM_TAG}`)
    : await passes(voie, profil, pourOptimiseur(jeux), depart0, bis, `${Nom} ${PM_TAG}`);
  const best = P.best;
  mkdirSync(dossierPM(PM_TAG), { recursive: true });
  // Un résultat de recherche complète n'est jamais écrasé par un résultat plus rapide (rapide ou dépistage) : on compare.
  // Un résultat qui porte un objet exclu depuis (Pugiliste, 28/11/2026) n'est jamais gardé : il est remplacé.
  const fichierPM = join(dossierPM(PM_TAG), `${voie}.${profil}.json`), lu = lireSiExiste(fichierPM);
  const existant = lu?.best?.objets && porteExclu(lu.best.objets) ? null : lu;
  if (lu && !existant) journal(voie, `${Nom} (${PM_TAG}${SANS_SAKO ? " sans Sakochère" : ""}) : résultat précédent ignoré (${lu.best.score}, il porte un objet exclu)`);
  // Et jamais par un résultat moins bon (25/11/2026) : le meilleur stuff trouvé reste, quelle que soit la méthode.
  if (existant?.ok && ((METHODE !== 'complete' && (existant.methode || 'complete') === 'complete' && existant.best.score >= best.score)
    || !best.contraintesRespectees || existant.best.score > best.score)) {
    journal(voie, `${Nom} (${PM_TAG}${SANS_SAKO ? " sans Sakochère" : ""}) : résultat précédent gardé (${existant.best.score}, ${existant.methode || 'complete'}) ; méthode ${METHODE} : ${best.score}${best.contraintesRespectees ? '' : ', contraintes NON respectées'}`);
    return { voie, ok: !!existant.ok, best: existant.best };
  }
  const sortie = { voie, profil, date: new Date().toISOString().slice(0, 10), methode: METHODE, regles: reglesObjets(), ok: !!best.contraintesRespectees,
    jeux: jeux.map((j) => ({ nom: j.nom, arme: j.arme })), publie: { score: ancien.score, pv: ancien.pv, pm: ancien.pm, objets: ancien.objets },
    recherche: P.bilan, converge: P.converge, passes: P.passes, best };
  writeFileSync(fichierPM, JSON.stringify(sortie, null, 1));
  if (!best.contraintesRespectees) { journal(voie, `AUCUN essai ne respecte toutes les contraintes (${Nom}, ${PM_TAG})`); return { voie, ok: false, best }; }
  journal(voie, `${Nom} seul (${PM_TAG}${SANS_SAKO ? " sans Sakochère" : ""}) TERMINÉ : publié ${ancien.score} → ${best.score} (${best.pv} PV, ${best.pm} PM, jeu « ${best.combosRetenus?.nom} »)`);
  return { voie, ok: true, best };
}

// ---------- Coup d'arme (--avec-arme, 18/11/2026) ----------
// Décision du joueur (18/11/2026) : les combos dépendent du stuff. L'Offensif et l'Équilibré d'une voie ont chacun leurs
// combos et leur jeu de variantes ; l'arme du stuff peut entrer dans ses combos (moteur/armes.mjs).
//  - Offensif : recalculé. On cherche d'abord les combos avec les --armes armes qui font le plus de dégâts par PA (stats
//    de l'Offensif actuel) ; chaque recherche donne un « jeu » de combos cohérent (mêmes variantes, une arme). Le stuff
//    est optimisé par passes (comme --offensifs-seulement) sur le meilleur jeu jouable avec son arme, le jeu publié sans
//    arme restant toujours possible. Puis recherche finale (--beam-final) avec le nouveau stuff et son arme ; si ces
//    combos font mieux que le meilleur jeu connu, on recommence (au plus --tours tours).
//  - Équilibré : stuff gardé (17-18/11/2026) ; seuls ses combos sont cherchés, avec son arme.
//  - Corps à corps : cherché pour chaque stuff, avec son jeu de variantes et son arme.
// Le résultat (format 2) a des combos, des variantes et un corps à corps par stuff. Le premier état de la voie est gardé
// dans « avantArme » : relancer le pilote repart de lui (et du cache).
const ITEMS = JSON.parse(readFileSync(join(HERE, '..', 'data', 'current', 'items.json'), 'utf8')).data;
// Mêmes exclusions que l'optimiseur (niveau, MJ, conditions bloquantes, mode « sans »).
const COND_BLOQUANTE = /(^|[&|(])(PX|PN|Pm|Q[a-zA-Z]|P[sSaA]|OS|PE|BI|Sc)[<>=!~]/;
const EXCLUS_SANS = /Dolmanax|Vulbis|Dofus des Glaces|Arcaniste|Pugiliste|Impétueux|Barbare|Ciseaux du Destin/i; // 24/11/2026 : Turquoise autorisé, Arcaniste banni. 28/11/2026 : aucun malus de résistance distance ou mêlée (Pugiliste, Impétueux, Barbare, Ciseaux du Destin)
// Mode « sans-sako » (28/11/2026) : doit rester identique à EXCLUS_SAKO de outils/optimiseur_stuff.mjs.
const EXCLUS_SAKO = /^(Sakochère|Kwaltess|Kougnard|Monture du Vénérable)$/;
// Niveau 200 (29/11/2026) : doivent rester identiques à EXCLUS_200 et MALUS_UN de outils/optimiseur_stuff.mjs.
const EXCLUS_200 = /^(Dolmanax|Dofus Vulbis|Dofus Argenté Scintillant|Dofus Sylvestre|Dofus Tacheté)$/;
const MALUS_UN = /^(Arcaniste|Pugiliste|Impétueux|Barbare)$/;
const LEGENDAIRES = new Set(ITEMS.filter((i) => i.isLegendary).map((i) => i.name.fr));
const exclu200 = (n) => EXCLUS_200.test(n) || LEGENDAIRES.has(n);
const porteExclu = (objets) => {
  const v = Object.values(objets || {}).filter(Boolean);
  if (N200) return v.some(exclu200) || v.filter((o) => MALUS_UN.test(o)).length > 1;
  return v.some((o) => EXCLUS_SANS.test(o) || (SANS_SAKO && EXCLUS_SAKO.test(o)));
};
// Règles d'objets écrites dans la description des tâches « stuff » et « evaluation » (24/11/2026) : la clé du cache est
// l'empreinte de cette description ; sans elles, des essais faits avec d'autres objets exclus (ou un autre minimum de PM)
// seraient réutilisés. Doit rester identique à EXCLUS_SANS de outils/optimiseur_stuff.mjs (le pilote ne passe pas --mode :
// l'optimiseur est en mode « sans »).
const reglesObjets = () => ({ mode: MODE_OBJETS, ...(N200
  ? { niveau: 200, exclus: EXCLUS_200.source, legendaires: 'interdits', malusUn: MALUS_UN.source, montures: [331, 332, 333], prysmaradites: 217 }
  : { exclus: EXCLUS_SANS.source, ...(SANS_SAKO ? { exclusSako: EXCLUS_SAKO.source, montures: [331, 332, 333] } : {}) }),
  pmMin: PM_MIN, ...(Number.isFinite(PM_MAX) ? { pmMax: PM_MAX } : {}) });
// Options PM passées à l'optimiseur (rien à 6 PM : comportement d'avant).
const argsPM = () => [...(N200 ? ['--mode', 'n200'] : SANS_SAKO ? ['--mode', 'sans-sako'] : []), ...(PM_MIN !== 6 ? ['--pm-min', String(PM_MIN)] : []), ...(Number.isFinite(PM_MAX) ? ['--pm-max', String(PM_MAX)] : [])];
{
  const m = /const EXCLUS_SANS = \/(.*)\/i;/.exec(readFileSync(join(HERE, 'optimiseur_stuff.mjs'), 'utf8'));
  if (!m || m[1] !== EXCLUS_SANS.source) { console.error(`EXCLUS_SANS diffère entre le pilote (${EXCLUS_SANS.source}) et l'optimiseur (${m?.[1]})`); process.exit(1); }
  const k = /const EXCLUS_SAKO = \/(.*)\/;/.exec(readFileSync(join(HERE, 'optimiseur_stuff.mjs'), 'utf8'));
  if (!k || k[1] !== EXCLUS_SAKO.source) { console.error(`EXCLUS_SAKO diffère entre le pilote (${EXCLUS_SAKO.source}) et l'optimiseur (${k?.[1]})`); process.exit(1); }
  for (const [n, re] of [['EXCLUS_200', EXCLUS_200], ['MALUS_UN', MALUS_UN]]) {
    const x = new RegExp(`const ${n} = \/(.*)\/;`).exec(readFileSync(join(HERE, 'optimiseur_stuff.mjs'), 'utf8'));
    if (!x || x[1] !== re.source) { console.error(`${n} diffère entre le pilote (${re.source}) et l'optimiseur (${x?.[1]})`); process.exit(1); }
  }
}
const ARMES = new Map(ITEMS.filter((i) => TYPES_ARMES.includes(i.typeId)).map((i) => [i.name.fr, {
  arme: lireArme(i),
  accessible: i.level <= NIVEAU && !/\bMJ\b/.test(i.name.fr) && !COND_BLOQUANTE.test(i.criterions || '') && !empecheLesPAPM(i.criterions, PM_MIN, PM_MAX) && (N200 ? !exclu200(i.name.fr) : !EXCLUS_SANS.test(i.name.fr)),
}]));
const armeDe = (nom) => { const a = ARMES.get(nom)?.arme; return a && a.utilisable ? a : null; };
// Armes essayées au départ : les k meilleures en dégâts moyens par PA (avec les stats du stuff), plus l'arme portée.
function armesEssayees(stats, nomActuel, k) {
  const dpa = (A) => degatsCoupArme(A, stats, { melee: A.po[0] <= 1 }) / A.pa;
  const liste = [...ARMES.values()].filter((x) => x.accessible && x.arme.utilisable).map((x) => x.arme).sort((a, b) => dpa(b) - dpa(a)).slice(0, k);
  const actuelle = armeDe(nomActuel);
  if (actuelle && !liste.some((a) => a.nom === actuelle.nom)) liste.push(actuelle);
  return liste.map((a) => ({ arme: a, dpa: Math.round(dpa(a)) }));
}
// Jeu de combos (format de l'optimiseur) à partir d'une résolution (resoudre).
const signatureJeu = (j) => JSON.stringify(SITUATIONS_SCORE.map((s) => [Object.entries(j.combos[s].lignes).sort(), j.combos[s].coups]));
function jeuDe(R, A, nom) {
  const utilise = SITUATIONS_SCORE.some((s) => (R.res[s].coups || []).length);
  return { nom, arme: utilise ? A.nom : null, variantes: R.variantes, R,
    combos: Object.fromEntries(SITUATIONS_SCORE.map((s) => [s, { lignes: R.res[s].lignes, coups: R.res[s].coups || [], ...(N200 ? { sequence: R.res[s].sequence } : {}) }])) };
}
const pourOptimiseur = (jeux) => ({ jeux: jeux.map((j) => ({ nom: j.nom, arme: j.arme, combos: j.combos })) });
// (les combos d'un jeu peuvent porter « sequence », l'ordre des coups : nécessaire pour noter un stuff avec le Turquoise)
const moyJeu = (j, stats, A) => (jouable(j, A) ? SITUATIONS_SCORE.reduce((a, s) => a + combo(j.combos[s].lignes, stats, null, A), 0) / SITUATIONS_SCORE.length : -Infinity);
const moyenneArme = (combos, stats, A) => { const v = Object.values(combos); return v.reduce((a, c) => a + combo(c, stats, null, A), 0) / v.length; };

// Évaluation d'un stuff donné (sans recherche) sur des combos : optimiseur en mode --objets.
function evaluerStuff(voie, profil, combos, objets) {
  const spec = { voie, profil, combos, objets, malus: 2, armes: 1, ...reglesObjets() };
  return tache('evaluation', spec, async (cle, sortie) => {
    const fc = join(CACHE, `evaluation-${cle}.combos.json`);
    writeFileSync(fc, JSON.stringify(combos));
    const liste = Object.values(objets).filter(Boolean).join(';');
    await processus([join(HERE, 'optimiseur_stuff.mjs'), '--voie', voie, '--profil', profil, '--objets', liste, '--combos', fc, '--sortie', sortie, ...argsPM()]);
  });
}

// Passes de l'optimiseur jusqu'à convergence (méthode de --offensifs-seulement) : passe 1 = graines 1 à 16, le 1er essai
// part de depart0 ; un essai de plus part de departBis (l'Équilibré) ; passes suivantes : 16 nouvelles graines, le
// 1er essai part du meilleur. Arrêt : meilleur inchangé pendant --passes-stables passes ET retrouvé --trouve-min fois
// par des essais partis au hasard ; au plus --passes-max passes.
// departBis : un stuff, ou une liste de stuffs (un essai de plus pour chacun, graines 1000, 1001…).
async function passes(voie, profil, combos, depart0, departBis, etiquette) {
  let best = await optimiser(voie, profil, combos, depart0);
  const hasard = [];
  const noter = (x) => hasard.push(...x.essais.slice(1).filter((e) => e.contraintesRespectees).map((e) => e.score));
  noter(best);
  const bis = (Array.isArray(departBis) ? departBis : [departBis]).filter(Boolean);
  for (const [k, d] of bis.entries()) {
    const e1 = await optimiser(voie, profil, combos, d, { graine0: 1000 + k, nb: 1 });
    if (e1.contraintesRespectees && (!best.contraintesRespectees || e1.score > best.score)) { journal(voie, `  ${etiquette} : départ supplémentaire ${k + 1} ${best.score} → ${e1.score}`); best = e1; }
  }
  const retrouve = () => hasard.filter((x) => x === best.score).length;
  let stables = 0, passe = 1, converge = false;
  for (; passe < CFG.passesMax; passe++) {
    if (best.contraintesRespectees && stables >= CFG.passesStables && retrouve() >= CFG.trouveMin) { converge = true; break; }
    const e2 = await optimiser(voie, profil, combos, best.objets, { graine0: passe * CFG.essais });
    noter(e2);
    const mieux = e2.contraintesRespectees && (!best.contraintesRespectees || e2.score > best.score);
    journal(voie, `  ${etiquette}, passe ${passe + 1} : ${e2.score} — ${mieux ? `MIEUX (${best.score} → ${e2.score})` : `meilleur inchangé (${best.score}, retrouvé ${retrouve()} fois au hasard)`}`);
    if (mieux) { best = e2; stables = 0; } else stables++;
  }
  if (!converge && best.contraintesRespectees && stables >= CFG.passesStables && retrouve() >= CFG.trouveMin) converge = true;
  const bilan = `${passe} passe(s), ${passe * CFG.essais} essais ; meilleur retrouvé ${retrouve()} fois au hasard ; ${converge ? 'convergé' : 'ARRÊT au maximum de passes, sans convergence'}`;
  journal(voie, `  ${etiquette} : ${bilan}`);
  return { best, bilan, converge, passes: passe };
}

// Mode --rapide : une descente seule depuis chaque départ (en parallèle), on garde le meilleur.
async function descentes(voie, profil, combos, departs, etiquette) {
  const uniques = departs.filter(Boolean).filter((d, i, t) => t.findIndex((x) => JSON.stringify(x) === JSON.stringify(d)) === i);
  const res = await Promise.all(uniques.map((d, k) => optimiser(voie, profil, combos, d, { graine0: 2000 + k, nb: 1, descente: true })));
  const ok = res.filter((e) => e.contraintesRespectees), pool = ok.length ? ok : res;
  const best = pool.reduce((a, b) => (b.score > a.score ? b : a));
  const bilan = `descente seule depuis ${res.length} stuff(s) : ${res.map((e) => e.score + (e.contraintesRespectees ? '' : ' (contraintes non respectées)')).join(' / ')}`;
  journal(voie, `  ${etiquette} : ${bilan}`);
  return { best, bilan, converge: false, passes: 0 };
}

// Fiche d'un combo (format 2) : ses dégâts avec le stuff auquel il appartient.
const ficheArme = (r, profil, stats, A, src) => ({
  caseMonstre: r.caseMonstre, actions: r.actions, lignes: r.lignes, paRestants: r.paRestants, journal: r.journal,
  arme: (r.coups || []).length ? A.nom : null, coups: r.coups || [],
  degats: { [profil]: Math.round(combo(r.lignes, stats, null, A)) }, trouveAvec: src,
});

async function traiterVoieArme(voie) {
  const fichier = join(CFG.dossier, `${voie}.json`);
  const r = JSON.parse(readFileSync(fichier, 'utf8'));
  // Niveau 200 : rien n'est publié ; le départ est le résultat du pilote complet (outils/resultats/voies-200/<voie>.json).
  const pub = N200 ? { combos: r.combos, corpsACorps: r.corpsACorps } : JSON.parse(readFileSync(join(SITE_VOIES, `${voie}.json`), 'utf8'));
  // État de départ : les résultats publiés avant le coup d'arme (format 1). Gardé pour les relances.
  const ancien = r.avantArme || { stuffs: r.stuffs, combos: pub.combos, corpsACorps: pub.corpsACorps, variantes: r.variantes, moyenne: r.moyenne, date: r.date };
  const V = VOIES[voie], base = V.sansPerturbation ? ['Perturbation'] : [], S = SITUATIONS_SCORE;
  const offA = ancien.stuffs.offensif, eqS = ancien.stuffs.equilibre;
  journal(voie, `coup d'arme : Offensif publié ${offA.score} (${offA.objets.arme}), Équilibré gardé ${eqS.score} (${eqS.objets.arme})`);
  // Jeu publié, sans coup d'arme : toujours jouable.
  const jeuPublie = { nom: 'combos publiés (sans arme)', arme: null, variantes: ancien.variantes, publie: true,
    combos: Object.fromEntries(S.map((s) => [s, { lignes: ancien.combos[s].lignes, coups: [], ...(N200 ? { sequence: ancien.combos[s].sequence } : {}) }])) };
  const reeval = await evaluerStuff(voie, 'offensif', pourOptimiseur([jeuPublie]), offA.objets);
  journal(voie, `  ancien Offensif réévalué (malus corrigés) : ${offA.score} → ${reeval.score}`);

  // 1. Combos avec les armes essayées (faisceau --beam), stats de l'Offensif actuel.
  const essayees = armesEssayees(offA.stats, offA.objets.arme, CFG.armes);
  journal(voie, `  armes essayées : ${essayees.map((x) => `${x.arme.nom} (${x.dpa}/PA)`).join(', ')}`);
  const jeuxArmes = await Promise.all(essayees.map(async ({ arme: A }) => jeuDe(await resoudre(voie, offA.stats, base, S, CFG.beam, {}, A), A, `${A.nom} (faisceau ${CFG.beam})`)));
  const jeux = [jeuPublie];
  for (const j of jeuxArmes) {
    journal(voie, `  ${j.nom} : ${S.map((s) => `${s} ${Math.round(j.R.res[s].degats)}${j.combos[s].coups.length ? ' (arme)' : ''}`).join(', ')}`);
    if (j.arme && !jeux.some((x) => signatureJeu(x) === signatureJeu(j))) jeux.push(j);
  }

  // 2. Allers-retours stuff ↔ combos.
  let off = null, depart = offA.objets, bilan = null;
  const tours = [], candidats = [];
  for (let k = 1; k <= CFG.tours; k++) {
    const P = await passes(voie, 'offensif', pourOptimiseur(jeux), depart, eqS.objets, `Offensif tour ${k}`);
    off = P.best; bilan = P; candidats.push(off);
    const A = armeDe(off.objets.arme);
    const Rf = await resoudre(voie, off.stats, base, S, CFG.beamFinal, {}, A);
    const jf = jeuDe(Rf, A ?? { nom: null }, `tour ${k} : ${off.objets.arme} (faisceau ${CFG.beamFinal})`);
    const sf = moyJeu(jf, off.stats, A);
    const nouveau = !jeux.some((x) => signatureJeu(x) === signatureJeu(jf));
    if (nouveau) jeux.push(jf);
    journal(voie, `tour ${k} : stuff ${off.score} (${off.objets.arme}, jeu ${off.combosRetenus?.nom}) ; combos cherchés avec ce stuff ${Math.round(sf)} (${S.map((s) => `${s} ${Math.round(combo(jf.combos[s].lignes, off.stats, null, A))}${jf.combos[s].coups.length ? ' arme' : ''}`).join(', ')})`);
    tours.push({ tour: k, stuff: off.score, arme: off.objets.arme, jeu: off.combosRetenus?.nom, combosTrouves: Math.round(sf), passes: P.bilan });
    if (!nouveau || sf <= off.score + 0.5) break; // les combos trouvés avec ce stuff ne font pas mieux : stable
    depart = off.objets;
  }
  const Aeq = armeDe(eqS.objets.arme);

  // 3. Équilibré : combos cherchés avec son stuff et son arme. Tout jeu jouable avec son arme peut servir.
  const Re = await resoudre(voie, eqS.stats, base, S, CFG.beamFinal, {}, Aeq);
  const je = jeuDe(Re, Aeq ?? { nom: null }, `Équilibré : ${eqS.objets.arme} (faisceau ${CFG.beamFinal})`);
  const tous = [...jeux, je];
  const choisir = (stats, Ar) => tous.map((j) => ({ j, m: moyJeu(j, stats, Ar) })).reduce((a, b) => (b.m > a.m + 1e-9 ? b : a));
  // Offensif : le meilleur couple (stuff d'un tour avec sa répartition, jeu de combos). Le stuff du dernier tour n'est pas
  // toujours le meilleur : en multi, la répartition des points est approchée (gloutonne) et un tour peut la dégrader
  // (19/11/2026 : stuff du tour 1 à 5 330 sur les combos du tour 1, stuff du tour 2 à 5 277).
  // Le stuff Équilibré tient aussi les contraintes de l'Offensif (moins strictes) : il est candidat lui aussi
  // (19/11/2026 : en Terre, l'Équilibré faisait 5 382 contre 5 381 pour l'Offensif).
  candidats.push(eqS);
  let cOff = null;
  for (const c of candidats) {
    const x = choisir(c.stats, armeDe(c.objets.arme));
    if (!cOff || x.m > cOff.m + 1e-9) { cOff = x; off = c; }
  }
  if (off === eqS) journal(voie, `  Offensif : le stuff Équilibré fait mieux que les Offensifs trouvés (${Math.round(cOff.m)}) : il est repris tel quel`);
  else if (off !== candidats.at(-2)) journal(voie, `  Offensif : le stuff du tour ${candidats.indexOf(off) + 1} fait mieux que celui du dernier tour (${Math.round(cOff.m)})`);
  const A = armeDe(off.objets.arme);
  const cEq = choisir(eqS.stats, Aeq);
  journal(voie, `  Offensif : jeu retenu « ${cOff.j.nom} » ${Math.round(cOff.m)} ; Équilibré : « ${cEq.j.nom} » ${Math.round(cEq.m)} (publié sans arme : ${Math.round(moyJeu(jeuPublie, eqS.stats, Aeq))})`);

  // 4. Fiches, corps à corps (jeu de variantes du stuff), écriture.
  const fichesDe = (c, profil, stats, Ar) => Object.fromEntries(S.map((s) => [s, c.j.publie
    ? { ...ancien.combos[s], arme: null, coups: [], degats: { [profil]: Math.round(combo(ancien.combos[s].lignes, stats, null, Ar)) }, statut: undefined, verifieEnJeu: undefined }
    : ficheArme(c.j.R.res[s], profil, stats, Ar, c.j.nom)]));
  const cac = async (c, profil, stats, Ar) => {
    const Rc = await resoudre(voie, stats, bannisDe(base, c.j.variantes), ['CAC_T1', 'CAC_T2'], CFG.beamFinal, {}, Ar);
    const out = Object.fromEntries(['CAC_T1', 'CAC_T2'].map((s) => [s, ficheArme(Rc.res[s], profil, stats, Ar, `corps à corps (${Ar ? Ar.nom : 'sans arme'})`)]));
    // Avec le jeu publié (mêmes variantes), l'ancien corps à corps reste possible : on garde le plus fort.
    if (c.j.publie) for (const s of ['CAC_T1', 'CAC_T2']) {
      const v = combo(ancien.corpsACorps[s].lignes, stats, null, Ar);
      if (v > out[s].degats[profil] + 0.5) out[s] = { ...ancien.corpsACorps[s], arme: null, coups: [], degats: { [profil]: Math.round(v) }, statut: undefined, verifieEnJeu: undefined };
    }
    return { fiches: out, variantes: Rc.variantes };
  };
  const [cacOff, cacEq] = await Promise.all([cac(cOff, 'offensif', off.stats, A), cac(cEq, 'equilibre', eqS.stats, Aeq)]);
  const combosOff = fichesDe(cOff, 'offensif', off.stats, A), combosEq = fichesDe(cEq, 'equilibre', eqS.stats, Aeq);
  const moy = (fs, p) => Math.round(S.reduce((a, s) => a + fs[s].degats[p], 0) / S.length);
  const offFinal = { ...off, score: Math.round(cOff.m), combos: Object.fromEntries(S.map((s) => [s, combosOff[s].degats.offensif])) };
  const eqFinal = { ...eqS, combos: Object.fromEntries(S.map((s) => [s, combosEq[s].degats.equilibre])), score: Math.round(cEq.m) };
  const sortie = {
    voie, elements: V.elementsPoints, date: new Date().toISOString().slice(0, 10), statut: 'simulé', format: 2,
    reglages: { beam: CFG.beam, beamFinal: CFG.beamFinal, essais: CFG.essais, iter: CFG.iter, armes: CFG.armes, bannis: N200 ? base : [...base, 'Glas'] },
    stuffs: { offensif: offFinal, equilibre: eqFinal },
    armes: { offensif: A, equilibre: Aeq },
    variantes: { offensif: { ...cOff.j.variantes, ...cacOff.variantes }, equilibre: { ...cEq.j.variantes, ...cacEq.variantes } },
    combos: { offensif: combosOff, equilibre: combosEq },
    corpsACorps: { offensif: cacOff.fiches, equilibre: cacEq.fiches },
    moyenne: { offensif: moy(combosOff, 'offensif'), equilibre: moy(combosEq, 'equilibre') },
    offensifArme: {
      date: new Date().toISOString().slice(0, 10), ancien: { score: offA.score, reevalue: reeval.score, arme: offA.objets.arme },
      armesEssayees: essayees.map((x) => x.arme.nom), tours, recherche: bilan.bilan, converge: bilan.converge, jeuRetenu: cOff.j.nom,
    },
    equilibreArme: { jeuRetenu: cEq.j.nom, publieSansArme: Math.round(moyJeu(jeuPublie, eqS.stats, Aeq)) },
    historique: r.historique, equilibreRecalcule: r.equilibreRecalcule, avantArme: ancien,
  };
  writeFileSync(fichier, JSON.stringify(sortie, null, 1));
  journal(voie, `TERMINÉ (coup d'arme) : Offensif ${offA.score} → ${sortie.moyenne.offensif} (${off.objets.arme}), Équilibré ${sortie.moyenne.equilibre} ; corps à corps Offensif ${cacOff.fiches.CAC_T1.degats.offensif} / ${cacOff.fiches.CAC_T2.degats.offensif}`);
}

// ---------- Combos seuls (--combos-seulement, 01/12/2026) ----------
// Pour chaque stuff publié (site/data/voies/, et site/data/voies-sans-sako/ s'il existe), on garde le stuff et son arme et on
// cherche à nouveau ses 4 combos T1 / T2 (faisceau --beam-final), avec le moteur actuel : dégressivité des zones, monstre au
// départ à 1, 2 ou 4 cases (moteur/situations.mjs). Un seul jeu de variantes par stuff (resoudre). Plus de corps à corps
// (choix du joueur, 01/12/2026). Règles du joueur du 01/12/2026 : variantes de l'élément de la voie (bannisHorsVoie) ;
// tacle si le stuff a 80 de fuite ou moins (outils/fuite.mjs). Le jeu trouvé est comparé au jeu publié, rejoué avec le
// même moteur (Dofus Turquoise compris) : on garde le plus fort, si le jeu publié respecte ces règles. Résultats (format 2) : <dossier>/<voie>.json et <dossier>/sans-sako/<voie>.json, à
// publier avec outils/publier_voies.mjs --source.
async function traiterVoieCombos(voie) {
  const V = VOIES[voie], base = [...(V.sansPerturbation ? ['Perturbation'] : []), ...bannisHorsVoie(voie)], S = SITUATIONS_SCORE;
  const versions = [['avec', join(HERE, '..', 'site', 'data', 'voies'), CFG.dossier],
    ['sans', join(HERE, '..', 'site', 'data', 'voies-sans-sako'), join(CFG.dossier, 'sans-sako')]];
  for (const [ver, source, cible] of versions) {
    if (!existsSync(join(source, `${voie}.json`))) continue;
    mkdirSync(cible, { recursive: true });
    const pub = JSON.parse(readFileSync(join(source, `${voie}.json`), 'utf8'));
    const sortie = { ...pub, date: new Date().toISOString().slice(0, 10), statut: 'simulé', combos: {}, variantes: {}, moyenne: {},
      reglages: { ...pub.reglages, combosSeulement: { beam: CFG.beamFinal, departs: '1, 2 et 4 cases', zones: 'dégressives' } }, stuffs: { ...pub.stuffs } };
    delete sortie.corpsACorps; delete sortie.avantArme;
    for (const p of ['offensif', 'equilibre']) {
      const st = pub.stuffs[p], A = pub.armes?.[p] || null, nom = `${voie}${ver === 'sans' ? ' (sans Sakochère)' : ''} ${NOM[p]}`;
      const fuite = fuiteStuff(st), tacle = fuite <= FUITE_SANS_TACLE;
      const sim = creerSimulateur({ stats: st.stats, opt: { tacle }, arme: A });
      const total = (s, c) => comboOrdonne(sim.sequenceCombo(departCombo(s, c.caseMonstre), c.actions), st.stats, null, A);
      journal(voie, `${ver === 'sans' ? 'sans Sakochère, ' : ''}${NOM[p]} : fuite ${fuite}${tacle ? ' : taclé au contact' : ' : peut quitter le contact à pied'}`);
      const R = await resoudre(nom, st.stats, base, S, CFG.beamFinal, {}, A, false, tacle);
      const nouveaux = Object.fromEntries(S.map((s) => {
        const r = R.res[s];
        return [s, { caseMonstre: r.caseMonstre, actions: r.actions, lignes: r.lignes, paRestants: r.paRestants, journal: r.journal,
          arme: r.arme || null, coups: r.coups || [], degats: { [p]: Math.round(total(s, r)) }, trouveAvec: 'recherche des combos seuls (01/12/2026)' }];
      }));
      // Jeu publié, rejoué avec le moteur actuel (et ses combos vérifiés en jeu gardés à côté, pour Terre-Feu).
      // Un combo publié qui ne respecte plus les règles (variante hors voie, marche taclée) ne peut pas être gardé.
      const interdit = (c) => c.actions.some((a) => base.includes(a.sort)) ? 'variante hors voie' : null;
      const noter = (s, c) => { if (interdit(c)) return 0; try { return Math.round(total(s, c)); } catch { return 0; } };
      const anciens = Object.fromEntries(S.map((s) => [s, { ...pub.combos[p][s], degats: { [p]: noter(s, pub.combos[p][s]) } }]));
      const moy = (j) => S.reduce((a, s) => a + j[s].degats[p], 0) / S.length;
      const anciensValides = S.every((s) => anciens[s].degats[p] > 0);
      if (!anciensValides) journal(voie, `  publié non gardé (${S.filter((s) => !anciens[s].degats[p]).map((s) => `${s} ${interdit(pub.combos[p][s]) || 'marche taclée'}`).join(', ')})`);
      const garde = !anciensValides || moy(nouveaux) >= moy(anciens) ? nouveaux : anciens;
      journal(voie, `${ver === 'sans' ? 'sans Sakochère, ' : ''}${NOM[p]} : publié ${Math.round(moy(anciens))} → nouveau ${Math.round(moy(nouveaux))} `
        + `(${S.map((s) => `${s} ${anciens[s].degats[p]} → ${nouveaux[s].degats[p]}`).join(', ')})${garde === anciens ? ' : on garde le publié' : ''}`);
      sortie.combos[p] = garde;
      sortie.variantes[p] = garde === nouveaux ? R.variantes : pub.variantes[p];
      sortie.moyenne[p] = Math.round(moy(garde));
      sortie.stuffs[p] = { ...st, score: sortie.moyenne[p], combos: Object.fromEntries(S.map((s) => [s, garde[s].degats[p]])) };
    }
    writeFileSync(join(cible, `${voie}.json`), JSON.stringify(sortie, null, 1));
  }
  journal(voie, 'TERMINÉ (combos seuls)');
}

if (COMBOS_SEULS) {
  journal('pilote', `combos seuls : ${CFG.voies.join(', ')} ; ${CFG.travailleurs} processus ; faisceau ${CFG.beamFinal}`);
  const echecs = [];
  await Promise.all(CFG.voies.map((v) => traiterVoieCombos(v).catch((e) => { echecs.push(v); journal(v, `ERREUR : ${e.stack || e.message}`); })));
  journal('pilote', echecs.length ? `fini avec des erreurs : ${echecs.join(', ')}` : 'toutes les voies sont terminées (combos seuls)');
  process.exit(echecs.length ? 1 : 0);
}

if (AVEC_ARME) {
  journal('pilote', `coup d'arme : ${CFG.voies.join(', ')} ; ${CFG.travailleurs} processus ; ${CFG.armes} armes essayées ; faisceau ${CFG.beam} puis ${CFG.beamFinal} ; `
    + `${CFG.essais} essais × ${CFG.iter} itérations ; passes : au plus ${CFG.passesMax}, ${CFG.passesStables} stables, retrouvé ${CFG.trouveMin} fois ; au plus ${CFG.tours} tours`);
  const echecs = [];
  await Promise.all(CFG.voies.map((v) => traiterVoieArme(v).catch((e) => { echecs.push(v); journal(v, `ERREUR : ${e.stack || e.message}`); })));
  journal('pilote', echecs.length ? `fini avec des erreurs : ${echecs.join(', ')}` : "toutes les voies sont terminées (coup d'arme)");
  process.exit(echecs.length ? 1 : 0);
}

if (PROFIL_SEUL) {
  journal('pilote', `${NOM[PROFIL_SEUL]}s seuls (${PM_TAG}, méthode ${METHODE}, exclus ${EXCLUS_SANS.source}${SANS_SAKO ? ` et ${EXCLUS_SAKO.source}, montures autorisées` : ''}) : ${CFG.voies.join(', ')} ; ${CFG.travailleurs} processus ; ${CFG.essais} essais × ${CFG.iter} itérations ; `
    + `passes : au plus ${CFG.passesMax}, ${CFG.passesStables} stables, retrouvé ${CFG.trouveMin} fois`);
  const echecs = [], infaisables = [];
  await Promise.all(CFG.voies.map((v) => recalculerProfil(v, PROFIL_SEUL).then((x) => { if (!x.ok) infaisables.push(v); })
    .catch((e) => { echecs.push(v); journal(v, `ERREUR : ${e.message}`); })));
  journal('pilote', [echecs.length ? `erreurs : ${echecs.join(', ')}` : '', infaisables.length ? `contraintes impossibles à tenir : ${infaisables.join(', ')}` : '']
    .filter(Boolean).join(' ; ') || `tous les ${NOM[PROFIL_SEUL]}s sont recalculés`);
  process.exit(echecs.length || infaisables.length ? 1 : 0);
}

journal('pilote', `voies : ${CFG.voies.join(', ')} ; ${CFG.travailleurs} processus ; faisceau ${CFG.beam} puis ${CFG.beamFinal} ; ${CFG.essais} essais × ${CFG.iter} itérations`);
const echecs = [];
await Promise.all(CFG.voies.map((v) => traiterVoie(v).catch((e) => { echecs.push(v); journal(v, `ERREUR : ${e.message}`); })));
journal('pilote', echecs.length ? `fini avec des erreurs : ${echecs.join(', ')}` : 'toutes les voies sont terminées');
process.exit(echecs.length ? 1 : 0);
