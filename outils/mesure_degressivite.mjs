// Effet de la dégressivité des zones (01/12/2026) sur les combos publiés : chaque combo publié (et chaque combo vérifié
// en jeu gardé à côté) est rejoué avec son stuff et son arme, avec et sans la dégressivité. N'écrit rien.
// Usage :  node outils/mesure_degressivite.mjs
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { creerSimulateur } from '../moteur/simulateur.mjs';
import { SITUATIONS, departCombo } from '../moteur/situations.mjs';
import { comboOrdonne } from './degats.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), SITE = join(HERE, '..', 'site', 'data');
const PROFILS = ['offensif', 'equilibre'], SCORE = ['T1_13', 'T1_12', 'T2_22', 'T2_23'];
const total = (cle, f, stats, arme, degressivite) => {
  const sim = creerSimulateur({ stats, opt: { tacle: !!SITUATIONS[cle].tacle, degressivite }, arme });
  return comboOrdonne(sim.sequenceCombo(departCombo(cle, f.caseMonstre), f.actions), stats, null, arme);
};
const pct = (a, b) => `${a >= b ? '+' : ''}${((a / b - 1) * 100).toFixed(1)} %`;
for (const dossier of ['voies', 'voies-sans-sako']) {
  if (!existsSync(join(SITE, dossier))) continue;
  console.log(`\n## ${dossier}\n`);
  for (const f of readdirSync(join(SITE, dossier)).filter((x) => x.endsWith('.json'))) {
    const r = JSON.parse(readFileSync(join(SITE, dossier, f), 'utf8'));
    for (const p of PROFILS) {
      const st = r.stuffs[p].stats, arme = r.armes[p], lignes = [];
      let avant = 0, apres = 0;
      for (const [cle, c] of Object.entries({ ...r.combos[p], ...r.corpsACorps[p] })) {
        for (const [quoi, x] of [['', c], [' (vérifié en jeu)', c.verifieEnJeu]]) {
          if (!x) continue;
          const a = total(cle, x, st, arme, false), b = total(cle, x, st, arme, true);
          if (!quoi && SCORE.includes(cle)) { avant += a; apres += b; }
          if (Math.abs(a - b) > 0.5) lignes.push(`  ${cle}${quoi} : ${Math.round(a)} → ${Math.round(b)} (${pct(b, a)})${x.statut === 'vérifié en jeu' ? ' — VÉRIFIÉ EN JEU' : ''}`);
        }
      }
      const m0 = avant / SCORE.length, m1 = apres / SCORE.length;
      console.log(`${r.voie} ${p} : moyenne ${Math.round(m0)} → ${Math.round(m1)} (${pct(m1, m0)})${lignes.length ? '' : ' — aucun combo touché'}`);
      for (const l of lignes) console.log(l);
    }
  }
}
