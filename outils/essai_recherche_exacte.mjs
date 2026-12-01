// Essai (01/12/2026) : la recherche des combos sans limite de faisceau est-elle faisable ? Pour une situation, compte les
// états distincts à chaque profondeur (les ordres équivalents sont déjà fusionnés par la clé d'état du moteur) et compare
// le meilleur combo à celui du faisceau. N'écrit rien.
// Usage :  node outils/essai_recherche_exacte.mjs <situation> [faisceau-max] [voie] [profil] [version avec|sans]
import { readFileSync } from 'node:fs';
import { SP } from '../moteur/sorts.mjs';
import { creerSimulateur } from '../moteur/simulateur.mjs';
import { SITUATIONS, departsSituation } from '../moteur/situations.mjs';

const [situation = 'T1_12', max = '100000000', voie = 'terre-feu', profil = 'offensif', version = 'sans'] = process.argv.slice(2);
const dossier = version === 'sans' ? 'voies-sans-sako' : 'voies';
const r = JSON.parse(readFileSync(new URL(`../site/data/${dossier}/${voie}.json`, import.meta.url), 'utf8'));
const bannis = new Set(['Paradoxe', 'Faille', 'Glas', ...(voie === 'terre-feu' ? ['Perturbation'] : [])]);
const sim = creerSimulateur({ stats: r.stuffs[profil].stats, sorts: Object.keys(SP).filter((k) => !bannis.has(k)), opt: { tacle: !!SITUATIONS[situation].tacle } });
for (const beam of process.env.FAISCEAUX ? process.env.FAISCEAUX.split(",").map(Number) : [4000, 12000, +max]) {
  const t0 = Date.now();
  const best = sim.search(departsSituation(situation), { beam, verbose: beam === +max });
  console.log(`faisceau ${beam} : ${Math.round(best.dmg)} en ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}
