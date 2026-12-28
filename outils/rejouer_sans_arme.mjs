// Rejoue les anciens combos sans coup d'arme (outils/combos-sans-arme/<voie>.json, copie du champ avantArme) avec le
// moteur actuel (dégressivité des zones). Ce sont les combos de référence des stuffs du niveau 200 (joueur, 28/12/2026).
// Même enchaînement : seuls l'ordre des coups et les lignes de dégâts sont recalculés. Contrôle aussi que chaque action
// reste permise et que les sorts utilisés ont les mêmes valeurs dans DofusDB au niveau 200.
// Usage :  node outils/rejouer_sans_arme.mjs [--data data/incoming] [--ecrire]
//   --ecrire : écrit outils/combos-sans-arme/rejoues.json, lu par le pilote du niveau 200.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { creerSimulateur } from '../moteur/simulateur.mjs';
import { SITUATIONS_SCORE, departCombo } from '../moteur/situations.mjs';
import { SP, DMG } from '../moteur/sorts.mjs';
import { combo, bannisHorsVoie } from './degats.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), DOSSIER = join(HERE, 'combos-sans-arme');
const iData = process.argv.indexOf('--data');
const DATA = iData > 0 ? process.argv[iData + 1] : join(HERE, '..', 'data', 'current');
const tri = (l) => JSON.stringify(Object.entries(l).sort());
const texte = (l) => Object.entries(l).map(([k, n]) => `${n}×${k}`).join(', ');
const sorts = new Set(), sortie = {}, erreurs = [];

for (const f of readdirSync(DOSSIER).filter((x) => x.endsWith('.json') && x !== 'rejoues.json').sort()) {
  const voie = f.replace('.json', ''), r = JSON.parse(readFileSync(join(DOSSIER, f), 'utf8')), st = r.stuffs.offensif.stats;
  const sim = creerSimulateur({ stats: st }), simTacle = creerSimulateur({ stats: st, opt: { tacle: true } }), nus = new Set(), jeu = {};
  let m0 = 0, m1 = 0;
  console.log(`\n${voie}`);
  for (const cle of SITUATIONS_SCORE) {
    const c = r.combos[cle], d = departCombo(cle, c.caseMonstre);
    for (const a of c.actions) if (a.sort) { sorts.add(a.sort); nus.add(a.sort); }
    let fin;
    try { fin = sim.rejouer(d, c.actions); } catch (e) { erreurs.push(`${voie} ${cle} : ${e.message}`); console.log(`  ${cle} : IMPOSSIBLE (${e.message})`); continue; }
    if (fin.pa !== c.paRestants) erreurs.push(`${voie} ${cle} : ${fin.pa} PA restants au lieu de ${c.paRestants}`);
    try { simTacle.rejouer(d, c.actions); } catch (e) { erreurs.push(`${voie} ${cle}, avec le tacle : ${e.message}`); }
    const lignes = sim.lignesCombo(d, c.actions), avant = combo(c.lignes, st), apres = combo(lignes, st);
    m0 += avant / 4; m1 += apres / 4;
    jeu[cle] = { caseMonstre: c.caseMonstre, actions: c.actions, lignes, coups: [], ...sim.sequenceDetaillee(d, c.actions) };
    const meme = tri(lignes) === tri(c.lignes);
    console.log(`  ${cle} : ${Math.round(avant)} → ${Math.round(apres)} (${((apres / avant - 1) * 100).toFixed(1)} %)${meme ? ' lignes identiques' : ''} · départ ${c.caseMonstre} · ${fin.pa} PA restants · marches ${c.actions.filter((a) => a.marche).length}`);
    if (!meme) console.log(`      avant : ${texte(c.lignes)}\n      après : ${texte(lignes)}`);
  }
  const parPaire = {};
  for (const n of nus) (parPaire[SP[n].p] ||= []).push(n);
  const conflits = Object.values(parPaire).filter((l) => l.length > 1), hors = bannisHorsVoie(voie).filter((n) => nus.has(n));
  if (conflits.length) erreurs.push(`${voie} : deux variantes d'une même paire (${conflits.join(' / ')})`);
  console.log(`  moyenne ${Math.round(m0)} → ${Math.round(m1)} (${((m1 / m0 - 1) * 100).toFixed(1)} %)${hors.length ? ` · variante hors de la voie : ${hors.join(', ')}` : ''}`);
  sortie[voie] = { jeux: [{ nom: 'sans-arme', arme: null, combos: jeu }] };
}

// Sorts utilisés : grade le plus haut accessible au niveau 200, comparé à la table du moteur (validée à 199).
const lire = (n) => JSON.parse(readFileSync(join(DATA, `${n}.json`), 'utf8')).data;
const niveaux = lire('spell-levels');
console.log(`\nSorts des combos (${DATA}) :`);
for (const n of [...sorts].sort()) {
  const gs = niveaux.filter((l) => l.spellId === SP[n].id).sort((a, b) => a.minPlayerLevel - b.minPlayerLevel);
  const de = (niv) => gs.filter((l) => l.minPlayerLevel <= niv).at(-1), g = de(200), s = SP[n], pb = [];
  if (g !== de(199)) pb.push('grade différent entre 199 et 200');
  if (g.apCost !== s.pa) pb.push(`PA ${s.pa} → ${g.apCost}`);
  if (g.minRange !== s.po[0] || g.range !== s.po[1]) pb.push(`PO ${s.po} → ${g.minRange},${g.range}`);
  // Pas de limite par tour dans DofusDB : 9 dans la table, ou 1 si le sort a un temps de relance (Espace-temps).
  if (g.maxCastPerTurn !== s.t && !(!g.maxCastPerTurn && (s.t === 9 || (s.t === 1 && g.minCastInterval > 0)))) pb.push(`lancers par tour ${s.t} → ${g.maxCastPerTurn}`);
  if (g.criticalHitProbability !== s.cb) pb.push(`critique ${s.cb} → ${g.criticalHitProbability}`);
  if (DMG[n]) {
    const [, b, bc] = DMG[n], a = (l, v) => (l || []).some((e) => e.diceNum === v[0] && e.diceSide === v[1]);
    if (!a(g.effects, b)) pb.push(`dégâts ${b} introuvables`);
    if (!a(g.criticalEffect, bc)) pb.push(`dégâts critiques ${bc} introuvables`);
  }
  console.log(`  ${s.nom} (grade ${g.grade}, niveau ${g.minPlayerLevel}) : ${pb.length ? 'ÉCART ' + pb.join(' ; ') : 'identique'}`);
  if (pb.length) erreurs.push(`${s.nom} : ${pb.join(' ; ')}`);
}
console.log(erreurs.length ? `\n${erreurs.length} point(s) à regarder :\n  ${erreurs.join('\n  ')}` : '\nTous les combos se rejouent, tous les sorts sont identiques.');
if (process.argv.includes('--ecrire') && !erreurs.length) { writeFileSync(join(DOSSIER, 'rejoues.json'), JSON.stringify(sortie, null, 1) + '\n'); console.log('Écrit : outils/combos-sans-arme/rejoues.json'); }
