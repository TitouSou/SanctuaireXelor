// Bilan des stuffs sans Sakochère (demande du joueur, 27-28/11/2026) : pour chaque voie et profil, le stuff publié (avec
// Sakochère) et le stuff sans Sakochère retenu (meilleur à 6 PM, ou à exactement 5 PM s'il fait au moins +5 % sur la
// moyenne des 4 combos T1 / T2 par rapport au meilleur 6 PM sans Sakochère : même règle que pour les stuffs publiés).
// Mode « sans-sako » : sans Dolmanax, Vulbis, Dofus des Glaces, Arcaniste, ni Sakochère, Kwaltess, Kougnard, Monture du
// Vénérable ; montures autorisées. Les stuffs qui ne portent pas la Sakochère (les deux stuffs Eau : Kokulte) ne changent pas.
// Lit site/data/voies/ (stuffs publiés) et outils/resultats/voies/stuffs-sans-sako-pm6/, -pm5/ (outils/pilote_voies.mjs
// --sans-sako) ; n'écrit que le bilan.
// Usage : node outils/bilan_sans_sako.mjs   (écrit outils/resultats/voies/bilan-sans-sako.md)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { VOIES } from './degats.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const R = join(HERE, 'resultats', 'voies'), SITE_VOIES = join(HERE, '..', 'site', 'data', 'voies');
const SEUIL_5PM = 0.05, NOM = { offensif: 'Offensif', equilibre: 'Équilibré' };
const lire = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null);
// Objets exclus du mode « sans » : lus dans outils/optimiseur_stuff.mjs (EXCLUS_SANS), pour ne jamais retenir un stuff
// calculé avant qu'un objet soit banni (Pugiliste, 28/11/2026).
const EXCLUS_SANS = new RegExp(/const EXCLUS_SANS = \/(.*)\/i;/.exec(readFileSync(join(HERE, 'optimiseur_stuff.mjs'), 'utf8'))[1], 'i');
const pct = (a, b) => (a && b ? `${a >= b ? '+' : ''}${((a / b - 1) * 100).toFixed(1)} %` : '—');
const res = (s) => (s?.resistancesPct ? `${s.resistancesPct.min} / ${s.resistancesPct.moyenne}` : '—');
const nf = (x) => (x ?? '—').toLocaleString('fr-FR');
// Objets changés (les anneaux et les Dofus / trophées sont interchangeables entre leurs emplacements).
function changes(avant, apres) {
  const a = Object.values(avant || {}).filter(Boolean), b = Object.values(apres || {}).filter(Boolean);
  const retire = [...a], ajoute = [];
  for (const x of b) { const i = retire.indexOf(x); if (i >= 0) retire.splice(i, 1); else ajoute.push(x); }
  return retire.length || ajoute.length ? `${retire.join(', ') || '—'} → ${ajoute.join(', ') || '—'}` : 'aucun';
}
const porteSako = (o) => Object.values(o || {}).includes('Sakochère');

const lignes = [], details = [], alertes = [], manquants = [];
lignes.push('# Bilan des stuffs sans Sakochère', '',
  'Mode « sans Dolmanax, Vulbis, Dofus des Glaces, Arcaniste », **sans Sakochère, Kwaltess, Kougnard ni Monture du Vénérable**, montures',
  'autorisées (Dragodindes, Muldos, Volkornes, valeurs de niveau 200). Combos gardés (ceux sur lesquels chaque stuff est noté).',
  'Score = moyenne des 4 combos T1 / T2 (dégâts moyens, critiques comptés, effet du Turquoise estimé). Résistances : minimum / moyenne des cinq éléments, en %.',
  '5 PM retenu seulement s\'il fait au moins +5 % par rapport au meilleur 6 PM sans Sakochère.', '',
  '| Voie | Profil | Actuel | PV | Rés. | PM | Sans Sako (6 PM) | 5 PM | Retenu | Score | écart | PV | Rés. | Familier | Méthode |',
  '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
for (const voie of Object.keys(VOIES)) {
  const pub = lire(join(SITE_VOIES, `${voie}.json`));
  if (!pub) continue;
  for (const profil of ['offensif', 'equilibre']) {
    const act = pub.stuffs[profil];
    if (!porteSako(act.objets)) {
      lignes.push(`| ${voie} | ${NOM[profil]} | ${nf(act.score)} | ${nf(act.pv)} | ${res(act)} | ${act.pm} | sans Sakochère (${act.objets.familier}) : inchangé | | | | | | | | |`);
      continue;
    }
    const p6 = lire(join(R, 'stuffs-sans-sako-pm6', `${voie}.${profil}.json`)), p5 = lire(join(R, 'stuffs-sans-sako-pm5', `${voie}.${profil}.json`));
    const b6 = p6?.ok ? p6.best : null, b5 = p5?.ok ? p5.best : null;
    if (!b6) manquants.push(`${voie} ${NOM[profil]}`);
    const garde5 = !!b5 && !!b6 && b5.score >= b6.score * (1 + SEUIL_5PM), b = garde5 ? b5 : b6;
    lignes.push(`| ${voie} | ${NOM[profil]} | ${nf(act.score)} | ${nf(act.pv)} | ${res(act)} | ${act.pm} | ${nf(b6?.score)} | ${b5 ? `${nf(b5.score)} (${pct(b5.score, b6?.score)})` : p5 ? 'aucun' : '—'} | `
      + `${b ? `**${garde5 ? 5 : 6} PM**` : '?'} | ${nf(b?.score)} | ${pct(b?.score, act.score)} | ${nf(b?.pv)} | ${res(b)} | ${b?.objets.familier ?? '—'} | ${(garde5 ? p5 : p6)?.methode ?? '—'} |`);
    if (b) details.push(`- **${voie} ${NOM[profil]}** (${garde5 ? 5 : 6} PM) : ${changes(act.objets, b.objets)}`);
    for (const [t, x, pm] of [['6 PM', b6, 6], ['5 PM', b5, 5]]) {
      if (!x) continue;
      const pb = [];
      if (!x.contraintesRespectees) pb.push('contraintes non respectées');
      if (x.pa !== 12 || x.pm !== pm) pb.push(`${x.pa} PA / ${x.pm} PM`);
      if (Object.values(x.objets).some((n) => /^(Sakochère|Kwaltess|Kougnard|Monture du Vénérable)$/.test(n) || EXCLUS_SANS.test(n))) pb.push('objet exclu porté');
      if (profil === 'equilibre') {
        if (x.pv < 3500) pb.push(`${x.pv} PV`);
        if (x.resistancesPct.min < 0) pb.push(`résistance minimale ${x.resistancesPct.min} %`);
        if (x.resistancesPct.moyenne < 20) pb.push(`résistance moyenne ${x.resistancesPct.moyenne} %`);
      }
      if (pb.length) alertes.push(`- ${voie} ${NOM[profil]} ${t} : ${pb.join(', ')}`);
    }
    if (p6 && !p6.ok) alertes.push(`- ${voie} ${NOM[profil]} 6 PM : aucun stuff ne respecte les contraintes`);
  }
}
lignes.push('', '## Objets changés (actuel → sans Sakochère retenu)', '', ...details, '', '## Vérifications', '',
  ...(manquants.length ? [`- Pas encore calculés (6 PM) : ${manquants.join(', ')}`] : []),
  ...(alertes.length ? alertes : ['- Toutes les contraintes sont respectées (12 PA, PM, aucun objet exclu, et pour les Équilibrés : PV ≥ 3 500, aucune résistance négative, moyenne ≥ 20 %).']));
const texte = lignes.join('\n') + '\n';
writeFileSync(join(R, 'bilan-sans-sako.md'), texte);
console.log(texte);
