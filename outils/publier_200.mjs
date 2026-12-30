// Publie les stuffs du niveau 200 (outils/resultats/niveau-200/<voie>.json, écrits par outils/pilote_200.mjs) pour le site.
// Quatre versions d'exo (28/12/2026), chacune dans son dossier : site/data/voies-200/ (sans exo), voies-200-pa/,
// voies-200-pm/ et voies-200-papm/. Même format que les voies du niveau 199 (format 2). Combos : les 4 anciens combos sans
// coup d'arme qui ont servi à noter les stuffs (outils/combos-sans-arme/rejoues.json, ✅ choix du joueur), tous « simulés ».
// Variantes (30/12/2026, choix du joueur) : outils/variantes-200/<voie>.json ajoute à une version d'exo un stuff de plus, avec
// ses propres combos et son coup d'arme (« offensifArme » : la Hache du Chalœil en Multi, exos PA et PM).
// Usage :  node outils/publier_200.mjs     puis  node build/construire_site.mjs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { VOIES, comboJeu } from './degats.mjs';
import { EXOS, PROFILS_200 } from './regles_200.mjs';
import { SP } from '../moteur/sorts.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), SITE = join(HERE, '..', 'site', 'data');
const REJOUES = JSON.parse(readFileSync(join(HERE, 'combos-sans-arme', 'rejoues.json'), 'utf8'));
const SITUATIONS = ['T1_13', 'T1_12', 'T2_22', 'T2_23'];
for (const [voie, V] of Object.entries(VOIES)) {
  const f = join(HERE, 'resultats', 'niveau-200', `${voie}.json`);
  if (!existsSync(f)) { console.log(`${voie} : pas encore calculée, passée`); continue; }
  const r = JSON.parse(readFileSync(f, 'utf8')), jeu = REJOUES[voie].jeux[0];
  const elements = JSON.parse(readFileSync(join(SITE, 'voies', `${voie}.json`), 'utf8')).elements;
  const variantes = Object.fromEntries(SITUATIONS.flatMap((k) => jeu.combos[k].actions).filter((a) => a.sort && SP[a.sort]).map((a) => [SP[a.sort].p, a.sort]));
  for (const exo of Object.keys(EXOS)) {
    const o = { voie, elements, niveau: 200, exo, date: r.date, statut: 'simulé', format: 2, stuffs: {}, armes: {}, variantes: {}, combos: {}, moyenne: {} };
    for (const p of Object.keys(PROFILS_200)) {
      const s = r.stuffs[p][exo].stuff;
      if (!s.contraintesRespectees || s.pa !== 12 || !(s.pm === 6 || (p === 'equilibre' && s.pm === 5))) throw new Error(`${voie} ${p} ${exo} : contraintes non tenues`);
      const lettres = V.elementsPoints.join('/');
      o.stuffs[p] = { voie, objets: s.objets, ids: s.ids, panoplies: s.panoplies, points: s.points, pa: s.pa, pm: s.pm, pv: s.pv, po: s.po, resistancesPct: s.resistancesPct,
        ecartElements: `${lettres} : ${String(s.ecartElements).replace('.', ',')} % d'écart (maximum ${V.ecart || 0} %)`, stats: s.stats, combos: s.combos, score: Math.round(s.score), ...(s.pm === 5 ? { score6: Math.round(r.stuffs[p][exo].score6) } : {}) };
      o.armes[p] = null; o.variantes[p] = variantes; o.moyenne[p] = Math.round(s.score);
      o.combos[p] = Object.fromEntries(SITUATIONS.map((k) => { const { caseMonstre, actions, lignes, sequence, melee } = jeu.combos[k];
        return [k, { caseMonstre, actions, lignes, sequence, melee, arme: null, coups: [], degats: { [p]: s.combos[k] }, statut: 'simulé' }]; }));
    }
    const fv = join(HERE, 'variantes-200', `${voie}.json`), variante = existsSync(fv) ? JSON.parse(readFileSync(fv, 'utf8'))[exo] : null;
    for (const [p, v] of Object.entries(variante || {})) {
      const { stats, ...st } = v.stuff;
      if (!st.contraintesRespectees || st.pa !== 12 || st.pm !== 6 || st.objets.arme !== v.arme.nom) throw new Error(`${voie} ${p} ${exo} : contraintes non tenues`);
      delete st.contraintesRespectees; delete st.paTotal; delete st.pmTotal;
      o.combos[p] = Object.fromEntries(SITUATIONS.map((k) => { const c = v.combos[k], d = Math.round(comboJeu(c, stats, null, v.arme, k));
        if (Math.abs(d - st.combos[k]) > 1) throw new Error(`${voie} ${p} ${k} : ${d} au lieu de ${st.combos[k]}`);
        return [k, { ...c, arme: v.arme.nom, degats: { [p]: d }, statut: 'simulé' }]; }));
      o.stuffs[p] = { voie, ...st, ecartElements: `${V.elementsPoints.join('/')} : ${String(st.ecartElements).replace('.', ',')} % d'écart (maximum ${V.ecart || 0} %)`, stats, score: Math.round(st.score) };
      o.armes[p] = v.arme; o.moyenne[p] = Math.round(st.score);
      o.variantes[p] = {};
      for (const a of SITUATIONS.flatMap((k) => v.combos[k].actions)) if (SP[a.sort]) {
        if ((o.variantes[p][SP[a.sort].p] ||= a.sort) !== a.sort) throw new Error(`${voie} ${p} : deux variantes de la même paire (${a.sort})`);
      }
    }
    const d = join(SITE, `voies-200${exo === 'aucun' ? '' : `-${exo}`}`); mkdirSync(d, { recursive: true });
    writeFileSync(join(d, `${voie}.json`), JSON.stringify(o, null, 1) + '\n');
  }
  console.log(`Publié : ${voie} (4 versions)`);
}
