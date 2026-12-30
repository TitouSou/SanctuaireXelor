// Règles d'objets du niveau 200 (✅ joueur, 28/12/2026 ; elles remplacent celles du 29/11/2026). Partagées par
// outils/optimiseur_200.mjs (recherche), outils/optimiseur_stuff.mjs --mode n200 (contrôle) et outils/pilote_200.mjs.
import { parseCond, atomes } from './conditions.mjs';
const nom = (o) => o?.name?.fr ?? o?.name ?? '';

export const NIVEAU = 200, PV_BASE = 1050 + 100, POINTS = 995;
export const PROFILS_200 = {
  offensif: { pv: 0, resMin: -Infinity, resMoy: -Infinity, malusMax: 1 },
  equilibre: { pv: 4000, resMin: 0, resMoy: 30, malusMax: 0 }, // 30 % de résistance moyenne depuis le 29/12/2026 (25 avant)
};
// Équilibré : un stuff à 5 PM n'est retenu que s'il fait au moins +10 % sur le meilleur à 6 PM de la même voie et de la même
// version d'exo (✅ joueur, 29/12/2026). L'Offensif reste toujours à 6 PM.
export const SEUIL_5PM = 1.10;
// Exos : +1 PA et / ou +1 PM sur le total du personnage. Le joueur choisit lui-même l'objet à forgemager (28/12/2026).
export const EXOS = { aucun: [0, 0], pa: [1, 0], pm: [0, 1], papm: [1, 1] };
export const SLOTS_EXO = ['coiffe', 'amulette', 'anneau1', 'anneau2', 'ceinture', 'bottes', 'cape', 'arme', 'bouclier'];

export const EXCLUS_200 = /^(Dolmanax|Dofus Vulbis|Dofus Argenté Scintillant|Dofus Sylvestre|Dofus Tacheté|Dofus Nébuleux|Dofus Ivoire|Dofus Ébène|Domakuro|Dofus Abyssal|Sakochère|Kwaltess|Kougnard|Monture du Vénérable)$/;
export const MALUS_UN = /^(Arcaniste|Pugiliste|Impétueux|Barbare)$/;
// Objets de Zuhul (sortis en décembre 2026) : 18 objets, numéros 34737 à 34754 (Guira, Elil, Ninma, Utu, Eresh, Tiama),
// butin des six boss de niveau 220 et de Zuhul le Gardien. Interdits : trop chers, premiers prix à 30 millions
// (✅ joueur, 29/12/2026). À rouvrir quand les prix auront baissé.
export const TROP_CHERS = [34737, 34754];
export const PRYSMARADITE = 217;
// Effet 2897 « #2 #1 max. » (7 PA max. ou 4 PM max.) : Parure de Mandragon, Parure d'Ombrâme, Ailes de Zéphyvernes,
// Sandales Thalassydres. Exclus (✅ joueur, 28/12/2026).
export const EFFET_PLAFOND = 2897;
// Seules les conditions de caractéristiques (vérifiées sur le stuff) et « pk » (trophées à condition) sont acceptées.
const COND_OK = /^(CS|CI|CC|CA|CV|CW|CP|CM|pk)$/;
export function exclu200(it) {
  if (it.level > NIVEAU) return 'niveau';
  if (/\bMJ\b/.test(nom(it))) return 'MJ';
  if (it.typeId === PRYSMARADITE) return 'prysmaradite';
  if (it.isLegendary) return 'légendaire';
  if (it.id >= TROP_CHERS[0] && it.id <= TROP_CHERS[1]) return 'trop cher';
  if (EXCLUS_200.test(nom(it))) return 'interdit par le joueur';
  if ((it.effects || []).some((e) => e.effectId === EFFET_PLAFOND)) return 'plafond de PA ou de PM';
  const a = atomes(parseCond(it.criterions || '')).find((x) => !COND_OK.test(x.cle));
  return a ? `condition ${a.cle}` : null;
}
