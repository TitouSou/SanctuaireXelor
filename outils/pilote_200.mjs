// Stuffs du niveau 200 (28/12/2026) : 11 voies × Offensif / Équilibré × 4 versions d'exo (aucun, PA, PM, PA + PM).
// Combos fixes : outils/combos-sans-arme/rejoues.json (anciens combos sans coup d'arme, rejoués avec le moteur actuel).
// Toujours 12 PA et 6 PM : pas de stuff à 5 PM au niveau 200 (✅ joueur, 28/12/2026).
// Une recherche = des recuits au hasard (et un depuis les stuffs déjà trouvés de la voie), puis des tours « bannir » (un
// recuit par objet du meilleur stuff, sans cet objet), jusqu'à ce qu'un tour complet ne trouve rien de mieux ET que le
// meilleur ait été retrouvé au moins 3 fois. À la fin d'une voie, chaque stuff est essayé comme départ des 7 autres.
// Tout est en cache (empreinte des règles, du code, des données et des combos) : on peut l'interrompre et le relancer.
// Usage :  node outils/pilote_200.mjs [--voies terre-feu,feu] [--travailleurs 6] [--bilan]
//   --bilan : n'effectue aucun calcul, réécrit seulement le bilan des voies déjà terminées.
import { readFileSync, writeFileSync, mkdirSync, existsSync, appendFileSync, renameSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { VOIES } from './degats.mjs';
import { EXOS, TROP_CHERS } from './regles_200.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), DOSSIER = join(HERE, 'resultats', 'niveau-200'), CACHE = join(DOSSIER, 'cache');
mkdirSync(CACHE, { recursive: true });
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf(`--${k}`); return i >= 0 ? argv[i + 1] : d; };
const LISTE = opt('voies', 'terre-feu,terre-eau,terre-air,feu-eau,feu-air,eau-air,terre,feu,eau,air,multi').split(',');
for (const v of LISTE) if (!VOIES[v]) throw new Error(`Voie inconnue : ${v}`);
const NT = +opt('travailleurs', 6), ITER = 400000, TOURS_MAX = 8, TROUVE_MIN = 3;
const h = (x) => createHash('sha1').update(x).digest('hex').slice(0, 20);
const VERSION = h(['optimiseur_200.mjs', 'regles_200.mjs', 'degats.mjs', 'conditions.mjs', '../moteur/formule.mjs', '../moteur/sorts.mjs', 'combos-sans-arme/rejoues.json',
  '../data/current/items.json', '../data/current/items-bas-niveau.json', '../data/current/item-sets.json', '../data/current/item-sets-bas-niveau.json'].map((f) => h(readFileSync(join(HERE, f)))).join());
const t0 = Date.now(), duree = () => `${Math.floor((Date.now() - t0) / 60000)} min ${String(Math.floor((Date.now() - t0) / 1000) % 60).padStart(2, '0')}`;
const journal = (m) => { const l = `[${new Date().toLocaleTimeString('fr-FR')} · ${duree()}] ${m}`; console.log(l); appendFileSync(join(DOSSIER, 'journal.txt'), l + '\n'); };

let actifs = 0; const file = [];
async function tache(args, departs) {
  const cle = h(JSON.stringify([VERSION, args, departs])), f = join(CACHE, `${cle}.json`);
  if (!existsSync(f)) {
    if (actifs >= NT) await new Promise((r) => file.push(r));
    actifs++;
    try {
      const a = [join(HERE, 'optimiseur_200.mjs'), ...args, '--sortie', `${f}.tmp`];
      if (departs.length) { writeFileSync(join(CACHE, `${cle}.departs.json`), JSON.stringify(departs)); a.push('--departs', join(CACHE, `${cle}.departs.json`)); }
      await new Promise((ok, ko) => execFile(process.execPath, a, (e, _, err) => (e ? ko(new Error(err || e.message)) : ok())));
      renameSync(`${f}.tmp`, f); // jamais de résultat à moitié écrit
    } finally { actifs--; file.shift()?.(); }
  }
  return JSON.parse(readFileSync(f, 'utf8'));
}
const mieux = (a, b) => (!a ? b : !b ? a : a.contraintesRespectees !== b.contraintesRespectees ? (a.contraintesRespectees ? a : b) : b.note > a.note + 1e-6 ? b : a);
const dep = (l) => l.filter(Boolean).map((x) => ({ objets: x.ids }));

async function chercher(base, connus) {
  let best = null, trouve = 0, tours = 0;
  const compter = (l) => { for (const x of l) for (const s of x.essais) if (Math.abs(s - best.score) < 0.02) trouve++; };
  const l = await Promise.all(Array.from({ length: NT }, (_, i) => tache([...base, '--iter', ITER, '--essais', i ? 3 : 1, '--graine', i + 1].map(String), i ? [] : dep(connus))));
  best = l.reduce(mieux); compter(l);
  for (; tours < TOURS_MAX;) {
    const l2 = await Promise.all(Array.from({ length: NT }, (_, i) => tache([...base, '--iter', ITER, '--descente-seule', '--bannir', '--part', `${i}/${NT}`, '--graine', 100 * (tours + 1) + i].map(String), dep([best]))));
    tours++;
    const b2 = l2.reduce(mieux, best), progres = b2.note > best.note + 1e-6;
    if (progres) { best = b2; trouve = 0; }
    compter(l2);
    if (!progres && trouve >= TROUVE_MIN) return { ...best, recherche: { tours, trouve, stable: true } };
  }
  return { ...best, recherche: { tours, trouve, stable: false } };
}

const PROFS = ['offensif', 'equilibre'], VEX = Object.keys(EXOS), NOM_EXO = { aucun: 'sans exo', pa: 'exo PA', pm: 'exo PM', papm: 'exo PA + PM' }, NOM_P = { offensif: 'Offensif', equilibre: 'Équilibré' };
// Stuffs du calcul précédent (resultats/niveau-200/precedent/) qui ne portent aucun objet interdit depuis : bons départs.
function precedents(v) {
  const f = join(DOSSIER, 'precedent', `${v}.json`); if (!existsSync(f)) return {};
  const l = JSON.parse(readFileSync(f, 'utf8')).stuffs, ok = (s) => Object.values(s.ids).every((id) => !(id >= TROP_CHERS[0] && id <= TROP_CHERS[1]));
  return Object.fromEntries(PROFS.flatMap((p) => VEX.filter((e) => ok(l[p][e].stuff)).map((e) => [`${p}.${e}`, l[p][e].stuff])));
}
async function voie(v) {
  const R = {}, debut = Date.now(), avant = precedents(v);
  // Aucun des 8 stuffs ne porte un objet interdit depuis : interdire des objets ne peut pas en donner de meilleurs, on les garde.
  if (Object.keys(avant).length === 8) { ecrire(v, avant, debut, true); return; }
  const bases = {};
  for (const e of VEX) for (const p of [...PROFS].reverse()) {
    const k = `${p}.${e}`; bases[k] = ['--voie', v, '--profil', p, '--exo', e, '--pm', 6];
    R[k] = await chercher(bases[k], [...Object.values(R), ...Object.values(avant)]);
    if (avant[k]) R[k] = { ...mieux(R[k], await tache([...bases[k], '--descente-seule'].map(String), dep([avant[k]]))), recherche: R[k].recherche };
    const x = R[k]; journal(`${v} · ${NOM_P[p]} · ${NOM_EXO[e]} : ${x.score.toFixed(0)} (${x.pa} PA / ${x.pm} PM, ${x.pv} PV, rés. ${x.resistancesPct.moyenne} %)${x.contraintesRespectees ? '' : ' CONTRAINTES NON TENUES'} · retrouvé ${x.recherche.trouve} fois en ${x.recherche.tours} tour(s)${x.recherche.stable ? '' : ' NON STABLE'}`);
  }
  await croiser(v, R, bases);
  ecrire(v, R, debut);
}
// Chaque stuff sert de départ aux autres, jusqu'à ce que plus rien ne bouge.
async function croiser(v, R, bases) {
  for (let n = 0, bouge = true; bouge && n < 6; n++) {
    bouge = false;
    const l = await Promise.all(Object.keys(R).map(async (k) => [k, await Promise.all(Object.keys(R).filter((j) => j !== k).map((j) => tache([...bases[k], '--descente-seule'].map(String), dep([R[j]]))))]));
    for (const [k, x] of l) { const b = x.reduce(mieux, R[k]); if (b.note > R[k].note + 1e-6) { journal(`${v} · ${k} : ${R[k].score.toFixed(0)} → ${b.score.toFixed(0)} depuis un autre stuff`); R[k] = await chercher(bases[k], [b]); R[k] = mieux(b, R[k]); R[k].recherche ||= { tours: 0, trouve: 1, stable: false }; bouge = true; } }
  }
}
function ecrire(v, R, debut, renfort) {
  const stuffs = {};
  for (const p of PROFS) for (const e of VEX) {
    (stuffs[p] ||= {})[e] = { stuff: R[`${p}.${e}`] };
  }
  writeFileSync(join(DOSSIER, `${v}.json`), JSON.stringify({ voie: v, version: VERSION, date: new Date().toISOString().slice(0, 10), minutes: Math.round((Date.now() - debut) / 6000) / 10, renfort: !!renfort, stuffs }, null, 1));
  journal(`${v} : TERMINÉ en ${Math.round((Date.now() - debut) / 6000) / 10} min`);
}

// Contrôle indépendant : outils/optimiseur_stuff.mjs réévalue chaque stuff retenu (autre code), et règle « un exo ne fait
// jamais moins bien ».
async function bilan() {
  const L = ['# Stuffs du niveau 200', ''], pb = [];
  for (const v of LISTE) {
    const f = join(DOSSIER, `${v}.json`); if (!existsSync(f)) continue;
    const r = JSON.parse(readFileSync(f, 'utf8')); if (r.version !== VERSION) { pb.push(`${v} : calculé avec d'anciennes règles ou données`); continue; }
    const fc = join(CACHE, `controle-${v}.json`); writeFileSync(fc, JSON.stringify(JSON.parse(readFileSync(join(HERE, 'combos-sans-arme', 'rejoues.json'), 'utf8'))[v]));
    L.push(`## ${v}`, '', '| Stuff | Dégâts | Gain de l\'exo | T1 13 | T1 12 | T2 22 | T2 23 | PA / PM | PV | Rés. moy. (min) |', '|---|---|---|---|---|---|---|---|---|---|');
    for (const p of PROFS) {
      const nu = r.stuffs[p].aucun.stuff.score;
      await Promise.all(VEX.map((e) => new Promise((ok) => { const s = r.stuffs[p][e].stuff;
        execFile(process.execPath, [join(HERE, 'optimiseur_stuff.mjs'), '--mode', 'n200', '--voie', v, '--profil', p, '--exo', e, '--combos', fc, '--pas-de-fichier', '--objets', Object.values(s.objets).filter(Boolean).join(';')], (er, out) => {
          const sc = +(/"score": (-?\d+)/.exec(out) || [])[1], okc = /"contraintesRespectees": true/.test(out);
          if (er || Math.abs(sc - s.score) > (v === 'multi' ? 15 : 1) || !okc) pb.push(`${v} ${p} ${e} : contrôle ${er ? er.message.slice(0, 300) : `${sc}, contraintes ${okc}`} au lieu de ${s.score}`); ok(); }); })));
      for (const e of VEX) {
        const { stuff: s } = r.stuffs[p][e], g = s.score - nu;
        if (!s.recherche.stable) pb.push(`${v} ${p} ${e} : recherche non stable`);
        // Un exo ne fait jamais moins bien : sinon la recherche est incomplète.
        for (const e0 of VEX) if (e0 !== e && EXOS[e0].every((x, i) => x <= EXOS[e][i]) && r.stuffs[p][e0].stuff.score > s.score + 0.5) pb.push(`${v} ${p} : RECHERCHE INCOMPLÈTE, ${NOM_EXO[e]} (${s.score}) sous ${NOM_EXO[e0]} (${r.stuffs[p][e0].stuff.score})`);
        L.push(`| ${NOM_P[p]} ${NOM_EXO[e]} | **${s.score.toFixed(0)}** | ${e === 'aucun' ? '' : `${g < 0 ? '' : '+'}${g.toFixed(0)} (${g < 0 ? '' : '+'}${(g / nu * 100).toFixed(1)} %)`} | ${Object.values(s.combos).join(' | ')} | ${s.pa} / ${s.pm} | ${s.pv} | ${s.resistancesPct.moyenne} % (${s.resistancesPct.min}) |`);
      }
    }
    L.push('');
    for (const p of PROFS) for (const e of VEX) { const s = r.stuffs[p][e].stuff; L.push(`- **${NOM_P[p]} ${NOM_EXO[e]}** : ${Object.values(s.objets).join(', ')}. Points : ${Object.entries(s.points).map(([k, n]) => `${n} ${k}`).join(', ')}. ${s.panoplies.join(', ')}.`); }
    L.push('');
  }
  L.push('## Contrôles', '', ...(pb.length ? pb.map((x) => `- ⚠️ ${x}`) : ['Tous les contrôles passent.']));
  writeFileSync(join(DOSSIER, 'bilan.md'), L.join('\n') + '\n'); console.log(L.join('\n'));
}
// --renforcer : deuxième passe sur les voies déjà calculées. Pour chaque stuff : départs venant des autres voies (même profil,
// même exo), puis recuits plus longs avec de nouvelles graines (moitié au hasard, moitié « bannir »). Si un stuff progresse,
// il est recherché de nouveau, puis les 8 stuffs de la voie sont croisés.
async function renforcer(v) {
  const lire = (w) => { const f = join(DOSSIER, `${w}.json`), r = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null; return r?.version === VERSION ? r : null; };
  const r = lire(v), debut = Date.now(); if (!r) { journal(`${v} : pas encore calculée, renfort impossible`); return; }
  if (r.renfort && !argv.includes('--encore')) return;
  const R = {}, bases = {}, autres = Object.keys(VOIES).filter((w) => w !== v).map(lire).filter(Boolean); let gagnes = 0;
  for (const e of VEX) for (const p of PROFS) {
    const k = `${p}.${e}`; R[k] = r.stuffs[p][e].stuff; bases[k] = ['--voie', v, '--profil', p, '--exo', e, '--pm', 6];
    const avant = R[k], ids = (x) => ({ ids: x.ids });
    const l = await Promise.all([
      ...autres.map((a) => tache([...bases[k], '--descente-seule'].map(String), dep([ids(a.stuffs[p][e].stuff)]))),
      ...[0, 1, 2].map((i) => tache([...bases[k], '--iter', 800000, '--essais', 3, '--graine', 5001 + i].map(String), [])),
      ...[0, 1, 2].map((i) => tache([...bases[k], '--iter', 600000, '--descente-seule', '--bannir', '--part', `${i}/3`, '--graine', 6001 + i].map(String), dep([avant])))]);
    const b = l.reduce(mieux, avant), vu = l.flatMap((x) => x.essais).filter((n) => Math.abs(n - b.score) < 0.02).length;
    if (b.note > avant.note + 1e-6) { gagnes++; const c = await chercher(bases[k], [b]); R[k] = mieux(b, c); R[k].recherche ||= { tours: 0, trouve: vu, stable: false }; journal(`${v} · ${k} : ${avant.score.toFixed(1)} → ${R[k].score.toFixed(1)} au renfort`); }
    else { const t = avant.recherche.trouve + vu; R[k] = { ...avant, recherche: { tours: avant.recherche.tours + 1, trouve: t, stable: t >= TROUVE_MIN } }; }
  }
  await croiser(v, R, bases); ecrire(v, R, debut, true);
  journal(`${v} : RENFORT terminé, ${gagnes} stuff(s) amélioré(s), ${Math.round((Date.now() - debut) / 6000) / 10} min`);
}
if (argv.includes('--renforcer')) for (const v of LISTE) { try { await renforcer(v); } catch (e) { journal(`${v} : ERREUR au renfort : ${e.message.slice(0, 500)}`); } }
else if (!argv.includes('--bilan')) for (const v of LISTE) { try { await voie(v); } catch (e) { journal(`${v} : ERREUR, voie passée : ${e.message.slice(0, 500)}`); } }
await bilan();
