// Situations de combo (CLAUDE.md) et leurs états de départ, partagées par la recherche et le pilote des voies.
// X est toujours en (0,0). Pour T1 et T2, le monstre part d'une des cases de CASES_MONSTRE_DEPART.
import { etatInitial, departsT2, departCorpsACorps } from './simulateur.mjs';

// Cases de départ du monstre (01/12/2026, choix du joueur) : à 1, 2 ou 4 cases du Xélor. Le Xélor part du centre sans
// historique : le plateau est symétrique (rotations, miroirs), une case par forme suffit. 1 case : (1,0) ; 2 cases :
// (2,0) en ligne, (1,1) en diagonale ; 4 cases : (4,0), (3,1), (2,2). Avant : les 32 cases à 4 cases au plus, avec au
// plus 2 lignes d'écart (CASES_MONSTRE_4, cases du prototype), gardées pour les tests de référence.
export const CASES_MONSTRE_DEPART = [[1, 0], [2, 0], [1, 1], [4, 0], [3, 1], [2, 2]];

export const SITUATIONS = {
  T1_13: { type: 'T1', pa: 13, nom: 'T1 burst à 13 PA (Ocre actif)' },
  T1_12: { type: 'T1', pa: 12, nom: 'T1 burst à 12 PA (Ocre inactif)' },
  T2_22: { type: 'T2', pa: 22, nom: 'T2 burst à 22 PA' },
  T2_23: { type: 'T2', pa: 23, nom: 'T2 burst à 23 PA' },
  // Monstre au corps à corps au départ (✅ défini par le joueur le 13/11/2026), avec le tacle. Hors score des stuffs.
  CAC_T1: { type: 'CAC_T1', pa: 12, nom: 'Corps à corps, T1 à 12 PA', tacle: true },
  CAC_T2: { type: 'CAC_T2', pa: 22, nom: 'Corps à corps, T2 à 22 PA', tacle: true },
};
// Combos qui comptent dans le score des stuffs (le corps à corps n'y compte pas, choix du joueur).
export const SITUATIONS_SCORE = ['T1_13', 'T1_12', 'T2_22', 'T2_23'];

const t1 = (pa, mp, pm = 3) => etatInitial({ pos: { X: [0, 0], M: mp }, tf: [], pa, pm, log: [{ type: 'depart', pos: { X: [0, 0], M: mp }, pa }] });

// Dofus Abyssal (niveau 200, ✅ règle du joueur, 29/11/2026) : en début de tour, +1 PM si aucun ennemi n'est au contact,
// sinon +1 PA. Combos notés (monstre à distance) : 4 PM au lieu de 3 ; corps à corps : +1 PA (13 et 23 PA).
// { abyssal: true } : départs d'un stuff qui porte l'Abyssal. Sans option : comme avant.
// Tous les départs d'une recherche.
export function departsSituation(cle, { abyssal = false } = {}) {
  const s = SITUATIONS[cle];
  if (s.type === 'T1') return CASES_MONSTRE_DEPART.map((mp) => t1(s.pa, mp, abyssal ? 4 : 3));
  if (s.type === 'T2') return departsT2(s.pa, CASES_MONSTRE_DEPART, abyssal ? 4 : 3);
  return [departCorpsACorps(s.pa + (abyssal ? 1 : 0), { t2: s.type === 'CAC_T2' })];
}
// Le départ d'un combo trouvé (case du monstre donnée), pour le rejouer.
export function departCombo(cle, caseMonstre, { abyssal = false } = {}) {
  const s = SITUATIONS[cle];
  if (s.type === 'T1') return t1(s.pa, caseMonstre, abyssal ? 4 : 3);
  if (s.type === 'T2') return departsT2(s.pa, [caseMonstre], abyssal ? 4 : 3)[0];
  return departCorpsACorps(s.pa + (abyssal ? 1 : 0), { t2: s.type === 'CAC_T2' });
}
// Actions rejouables à partir du journal d'un état (sorts et marches).
export function actionsDuJournal(log) {
  return log.filter((l) => l.type === 'sort' || l.type === 'marche')
    .map((l) => (l.type === 'marche' ? { marche: [...l.vers] } : { sort: l.sort, cible: typeof l.cible === 'string' ? l.cible : [...l.cible] }));
}
