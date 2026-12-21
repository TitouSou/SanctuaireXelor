// Adresse d'import Dofusbook d'un stuff publié (01/12/2026, essai demandé par le joueur).
// Dofusbook importe un stuff depuis une adresse « roxx-solver » : /equipement/roxx-solver/objets?stuff=<code>. Le code est
// celui de RoxxSolver (https://roxxsolver.com, relevé dans leur page le 01/12/2026) : un bloc binaire en base64 (variante
// « url », sans « = » final) :
//   1 (version) ; bloc 1 : uint16 ((niveau − 1) × 20 + classe) × 2 + sexe (Xélor = 4, féminin = 1) ;
//   bloc 2 : uint16 masque des 16 cases, puis un uint16 par objet (numéro Ankama, celui de DofusDB). Cases : arme, bouclier,
//            coiffe, amulette, anneau 1, anneau 2, ceinture, cape, bottes, familier / monture, 6 Dofus / trophées ;
//   bloc 3 : uint8 masque, puis les points de caractéristiques (10 bits chacun) ; bloc 4 : uint8 masque, puis un uint8 par
//            parchemin ; ordre des deux : Vitalité, Force, Intelligence, Chance, Agilité, Sagesse ;
//   bloc 5 (21/12/2026) : forgemagie par case : uint16 masque des cases, puis pour chaque case un uint8 nombre de lignes et,
//            par ligne, uint8 caractéristique (VITALITE 0, … PA 8, PM 9 : numéros Dofusbook de RoxxSolver) + int16 valeur ajoutée ;
//   bloc 7 : nom du stuff (uint8 longueur, UTF-8).
// Classes (énumération de RoxxSolver, relevée le 21/12/2026) : Xélor 4, Bellaphone 19 (20 classes au total).
// Pas de case pour la prysmaradite (niveau 200) : l'adresse ne la contient pas.
// Usage :  node outils/lien_dofusbook.mjs <voie> <offensif|equilibre> [avec|sans|200] [nom]
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
export const CASES = ['arme', 'bouclier', 'coiffe', 'amulette', 'anneau1', 'anneau2', 'ceinture', 'cape', 'bottes', 'familier',
  'dofus1', 'dofus2', 'dofus3', 'dofus4', 'dofus5', 'dofus6'];
export const XELOR = 4, BELLAPHONE = 19, FEMININ = 1;
export const FM = { VITALITE: 0, PA: 8, PM: 9 };

export function codeDofusbook({ niveau, ids, points, parchemins, nom, classe = XELOR, sexe = FEMININ, forgemagie = [] }) {
  const octets = [1];
  const u8 = (v) => octets.push(v & 255), u16 = (v) => { u8(v >> 8); u8(v); };
  u8(1); u16(((niveau - 1) * 20 + classe) * 2 + sexe);
  let masque = 0;
  ids.forEach((id, i) => { if (id > 0) masque |= 1 << i; });
  if (masque) { u8(2); u16(masque); ids.forEach((id) => { if (id > 0) u16(id); }); }
  const pts = points.map((v, i) => [v, i]).filter(([v]) => v > 0);
  if (pts.length) {
    u8(3); u8(pts.reduce((m, [, i]) => m | (1 << i), 0));
    const bits = pts.flatMap(([v]) => { if (v > 1023) throw new Error(`points trop grands : ${v}`); return [...Array(10)].map((_, k) => (v >> (9 - k)) & 1); });
    for (let k = 0; k < bits.length; k += 8) u8(bits.slice(k, k + 8).reduce((a, b, j) => a | (b << (7 - j)), 0));
  }
  const par = parchemins.map((v, i) => [v, i]).filter(([v]) => v > 0);
  if (par.length) { u8(4); u8(par.reduce((m, [, i]) => m | (1 << i), 0)); par.forEach(([v]) => u8(v)); }
  // forgemagie : un tableau par case (même ordre que ids), chacun de { stat, valeur } (stat : FM.*).
  let mfm = 0;
  forgemagie.forEach((l, i) => { if (l && l.length) mfm |= 1 << i; });
  if (mfm) {
    u8(5); u16(mfm);
    forgemagie.forEach((l) => { if (!l || !l.length) return; u8(l.length); for (const { stat, valeur } of l) { u8(stat); u16(valeur & 0xffff); } });
  }
  if (nom) { const b = [...new TextEncoder().encode(nom)].slice(0, 255); u8(7); u8(b.length); b.forEach(u8); }
  return Buffer.from(octets).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function lienDofusbook(stuff, objets, { niveau, nom }) {
  const ids = CASES.map((c) => {
    const n = stuff.objets[c];
    if (!n) return 0;
    if (!objets[n]?.id) throw new Error(`numéro d'objet inconnu : ${n}`);
    return objets[n].id;
  });
  // Le code donne les points DÉPENSÉS (vérifié le 01/12/2026 : 210 lu comme 155 en Force), pas la valeur de la
  // caractéristique : barème de la règle 3 de CLAUDE.md (1 point par point jusqu'à 100, 2 jusqu'à 200, 3 jusqu'à 300, 4 au-delà).
  const p = stuff.points || {}, cout = (v) => [100, 100, 100, Infinity].reduce((a, t, i) => { const n = Math.max(0, Math.min(t, v - 100 * i)); return a + n * (i + 1); }, 0);
  return `https://www.dofusbook.net/desktop/fr/equipement/roxx-solver/objets?stuff=${codeDofusbook({
    niveau, ids, points: [0, cout(p.fo || 0), cout(p.int || 0), cout(p.cha || 0), cout(p.agi || 0), 0], parchemins: [100, 100, 100, 100, 100, 100], nom })}`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [voie, profil, version = 'avec', ...reste] = process.argv.slice(2);
  const dossier = version === '200' ? 'voies-200' : version === 'sans' ? 'voies-sans-sako' : 'voies';
  const r = JSON.parse(readFileSync(join(HERE, '..', 'site', 'data', dossier, `${voie}.json`), 'utf8'));
  const { objets } = JSON.parse(readFileSync(join(HERE, '..', 'site', 'data', 'objets.json'), 'utf8'));
  console.log(lienDofusbook(r.stuffs[profil], objets, { niveau: version === '200' ? 200 : 199, nom: reste.join(' ') || null }));
}
