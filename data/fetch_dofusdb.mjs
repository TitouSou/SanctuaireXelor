// Récupère les données utiles depuis l'API DofusDB et les écrit dans data/incoming/.
// Usage (Node 18 ou plus) :  node data/fetch_dofusdb.mjs
// Rien n'est appliqué : lance ensuite  node data/diff.mjs  pour voir les différences,
// puis  node data/apply.mjs --oui  si tu valides.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const API = 'https://api.dofusdb.fr';
const OUT = join(dirname(fileURLToPath(import.meta.url)), 'incoming');
const LIMIT = 50; // maximum accepté par l'API

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
      return await r.json();
    } catch (e) {
      if (i === tries - 1) throw new Error(`Échec sur ${url} : ${e.message}`);
      await sleep(800 * (i + 1));
    }
  }
}
// Parcourt toutes les pages d'une requête ($skip / $limit).
async function getAll(path) {
  const sep = path.includes('?') ? '&' : '?';
  let all = [];
  for (let skip = 0; ; skip += LIMIT) {
    const j = await get(`${API}${path}${sep}$limit=${LIMIT}&$skip=${skip}`);
    all = all.concat(j.data);
    if (j.data.length < LIMIT) break;
  }
  return all;
}
const inIds = (field, ids) => ids.map((x) => `${field}[$in][]=${x}`).join('&');
async function byIds(path, ids) {
  let out = [];
  for (let i = 0; i < ids.length; i += 40) {
    const j = await get(`${API}${path}?${inIds('id', ids.slice(i, i + 40))}&$limit=${LIMIT}`);
    out = out.concat(j.data);
  }
  return out;
}


const GEAR_TYPES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 16, 17, 19, 21, 22, 81, 82, 114, 271]; // équipements et armes
// Familiers, montiliers, Dofus, trophées, et montures (28/11/2026) : Dragodinde (331), Muldo (332), Volkorne (333).
// Les montures se portent dans la case du familier (✅ joueur). Leurs objets ont les valeurs de niveau 200 (✅ relevés
// du joueur, 28/11/2026). Ne pas utiliser /mounts : ses effets (diceSide) sont les anciennes valeurs du niveau 100.
// Prysmaradites (29/11/2026, niveau 200) : type 217, une case à part ; seules leurs caractéristiques permanentes comptent.
const OTHER_TYPES = [18, 121, 23, 151, 331, 332, 333, 217];
const XELOR = 5;

// On ne garde que les champs utiles (l'API a longtemps ignoré $select et renvoyé les objets complets).
// On ne garde que les champs utiles, sans rien changer à leur contenu.
const pick = (o, keys) => Object.fromEntries(keys.filter((k) => k in o).map((k) => [k, o[k]]));
// Champs propres aux armes (className « WeaponData », 18/11/2026) : coût en PA, portée minimale et maximale,
// critique de base et bonus de critique, utilisations par tour, lancer en ligne / en diagonale, ligne de vue.
// L'API renvoie castInLine / castInDiagonal / castTestLos (à faux) sur tous les objets : on ne garde ces champs que
// sur les armes, reconnues à leur coût en PA.
const WEAPON_KEEP = ['apCost', 'minRange', 'range', 'criticalHitProbability', 'criticalHitBonus', 'maxCastPerTurn',
  'castInLine', 'castInDiagonal', 'castTestLos', 'criticalFailureProbability'];
// Image de l'objet (20/11/2026) : iconId et img (adresse du sprite sur DofusDB, par exemple
// https://api.dofusdb.fr/img/items/16349.png pour la Coiffe de Padgref), gardés tels quels. data/diff.mjs ignore img
// (champ volatil) : c'est iconId qui montre un changement d'image.
const ITEM_KEEP = ['id', 'name', 'level', 'itemSetId', 'effects', 'criterions', 'typeId', 'twoHanded', 'iconId', 'img'];
// L'API applique $select (constaté le 18/11/2026) : on demande aussi les champs d'arme et d'image.
const ITEM_FIELDS = ['id', 'name', 'level', 'itemSetId', 'effects', 'criterions', 'typeId', 'twoHanded', 'iconId', 'img', 'possibleEffects', 'isLegendary', ...WEAPON_KEEP]
  .map((f) => `$select[]=${f}`).join('&');
const SET_KEEP = ['id', 'name', 'level', 'effects', 'bonusIsSecret', 'isCosmetic'];
// Objets légendaires (29/11/2026) : isLegendary n'est gardé que s'il est vrai (26 objets de niveau 200, interdits
// au niveau 200 par le joueur), pour ne pas ajouter un champ à tous les objets.
const allegerObjet = (i) => ({ ...pick(i, 'apCost' in i ? [...ITEM_KEEP, ...WEAPON_KEEP] : ITEM_KEEP), ...(i.isLegendary ? { isLegendary: true } : {}) });
const allegerPanoplie = (s) => ({ ...pick(s, SET_KEEP), items: (s.items || []).map((x) => (typeof x === 'object' ? x.id : x)) });

async function save(name, data) {
  await writeFile(join(OUT, `${name}.json`), JSON.stringify({ fetchedAt: new Date().toISOString(), source: API, count: data.length, data }, null, 1));
  console.log(`  ${name}.json : ${data.length} entrées`);
}

await mkdir(OUT, { recursive: true });
console.log('Récupération DofusDB…');

await save('characteristics', await getAll('/characteristics'));
await save('effects', await getAll('/effects?$select[]=id&$select[]=characteristic&$select[]=description&$select[]=bonusType&$select[]=operator'));
await save('item-types', await getAll('/item-types'));

// Équipements niveau 160 à 200, plus tous les familiers, montiliers, Dofus et trophées.
let items = [];
for (const t of GEAR_TYPES) items = items.concat(await getAll(`/items?typeId=${t}&level[$gte]=160&level[$lte]=200&${ITEM_FIELDS}`));
for (const t of OTHER_TYPES) items = items.concat(await getAll(`/items?typeId=${t}&level[$gte]=1&level[$lte]=200&${ITEM_FIELDS}`));
// Équipements de bas niveau qui donnent des PA ou des PM (Gelano, etc.).
const typeFilter = inIds('typeId', GEAR_TYPES);
for (const ch of [1, 23]) items = items.concat(await getAll(`/items?${typeFilter}&level[$lt]=160&effects.characteristic=${ch}&${ITEM_FIELDS}`));
const seen = new Set();
items = items.filter((i) => !seen.has(i.id) && seen.add(i.id));
// Effets spéciaux des Dofus (29/11/2026, modélisés au niveau 200 : docs/MECANIQUES.md) : DofusDB les décrit comme un sort
// lancé par le Dofus (effet 1175, diceNum = identifiant du sort). On garde le texte de ces sorts pour voir leurs changements.
const sortsDofus = items.filter((i) => i.typeId === 23).flatMap((i) => [...(i.effects || []), ...(i.possibleEffects || [])]
  .filter((e) => e.effectId === 1175 && e.diceNum > 0).map((e) => ({ dofus: i.id, sort: e.diceNum })));
items = items.map(allegerObjet);
await save('items', items);
const sorts = new Map((await byIds('/spells', [...new Set(sortsDofus.map((x) => x.sort))])).map((s) => [s.id, s]));
await save('dofus-effets', sortsDofus.map(({ dofus, sort }) => ({ dofus, nomDofus: items.find((i) => i.id === dofus)?.name?.fr,
  sort, nom: sorts.get(sort)?.name?.fr, description: sorts.get(sort)?.description?.fr })));

const setIds = [...new Set(items.map((i) => i.itemSetId).filter((x) => x > 0))];
await save('item-sets', (await byIds('/item-sets', setIds)).map(allegerPanoplie));

// Équipements sous le niveau 160 sans PA ni PM (28/12/2026) : utiles au niveau 200, où tous les niveaux d'objets comptent.
// Dans des fichiers à part (avec leurs panoplies), pour que le niveau 199, qui lit items.json, ne change pas.
let bas = [];
for (const t of GEAR_TYPES) bas = bas.concat(await getAll(`/items?typeId=${t}&level[$lt]=160&${ITEM_FIELDS}`));
bas = bas.filter((i) => !seen.has(i.id) && seen.add(i.id)).map(allegerObjet);
await save('items-bas-niveau', bas);
const setsBas = [...new Set(bas.map((i) => i.itemSetId).filter((x) => x > 0 && !setIds.includes(x)))];
await save('item-sets-bas-niveau', (await byIds('/item-sets', setsBas)).map(allegerPanoplie));
await save('version', [{ id: 1, version: await get(`${API}/version`) }]);

// Sorts du Xélor : variantes, sorts, tous les grades.
const breed = (await get(`${API}/breeds?id=${XELOR}`)).data[0];
await save('breed-xelor', [breed]);
const variants = await getAll(`/spell-variants?breedId=${XELOR}`);
await save('spell-variants', variants);
const spellIds = [...new Set(variants.flatMap((v) => v.spellIds))];
const spells = await byIds('/spells', spellIds);
await save('spells', spells);
const levelIds = spells.flatMap((s) => s.spellLevels);
await save('spell-levels', await byIds('/spell-levels', levelIds));
// Sous-sorts utiles (Téléfrag, effets des Dofus Ocre, etc.) et sort commun Maîtrise d'Arme (3506, ✅ 18/11/2026).
await save('spells-annexes', await byIds('/spells', [24510, 13265, 13263, 13326, 13325, 30861, 8394, 8396, 3506]));
// Grades des sorts communs utilisés dans les combos (Maîtrise d'Arme : +300 Puissance d'arme, +360 en critique).
const COMMUNS = [3506];
const communs = await byIds('/spells', COMMUNS);
await save('spell-levels-communs', await byIds('/spell-levels', communs.flatMap((s) => s.spellLevels)));

console.log(`\nTerminé. Fichiers dans ${OUT}`);
console.log('Étape suivante : node data/diff.mjs');
