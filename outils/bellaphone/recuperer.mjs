// Récupère sur DofusDB les équipements de niveau 1 à 140 (stuff tank Bellaphone, 01/12/2026) et leurs panoplies,
// dans outils/bellaphone/donnees/. Ne touche pas à data/current/ (données du Xélor 199, équipements 160 à 200).
// Familiers, montiliers, montures, Dofus et trophées sont déjà tous dans data/current/ (tous niveaux) : l'optimiseur
// Bellaphone les y relit.
// Usage :  node outils/bellaphone/recuperer.mjs [--niveau-max 140]
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, 'donnees');
const API = 'https://api.dofusdb.fr';
const LIMIT = 50;
const i = process.argv.indexOf('--niveau-max');
const NIV = i > 0 ? +process.argv[i + 1] : 140;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, tries = 4) {
  for (let k = 0; k < tries; k++) {
    try {
      const r = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
      return await r.json();
    } catch (e) {
      if (k === tries - 1) throw new Error(`Échec sur ${url} : ${e.message}`);
      await sleep(800 * (k + 1));
    }
  }
}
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
const inIds = (f, ids) => ids.map((x) => `${f}[$in][]=${x}`).join('&');
async function byIds(path, ids) {
  let out = [];
  for (let k = 0; k < ids.length; k += 40) out = out.concat((await get(`${API}${path}?${inIds('id', ids.slice(k, k + 40))}&$limit=${LIMIT}`)).data);
  return out;
}
const pick = (o, keys) => Object.fromEntries(keys.filter((k) => k in o).map((k) => [k, o[k]]));
const GEAR_TYPES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 16, 17, 19, 21, 22, 81, 82, 114, 271];
const KEEP = ['id', 'name', 'level', 'itemSetId', 'effects', 'criterions', 'typeId', 'twoHanded', 'iconId', 'img'];
const FIELDS = [...KEEP, 'isLegendary'].map((f) => `$select[]=${f}`).join('&');

await mkdir(OUT, { recursive: true });
const save = async (n, data) => {
  await writeFile(join(OUT, `${n}.json`), JSON.stringify({ fetchedAt: new Date().toISOString(), source: API, count: data.length, data }, null, 1));
  console.log(`  ${n}.json : ${data.length} entrées`);
};
console.log(`Récupération DofusDB : équipements de niveau 1 à ${NIV}…`);
let items = [];
for (const t of GEAR_TYPES) items = items.concat(await getAll(`/items?typeId=${t}&level[$gte]=1&level[$lte]=${NIV}&${FIELDS}`));
const vus = new Set();
items = items.filter((x) => !vus.has(x.id) && vus.add(x.id)).map((x) => pick(x, KEEP));
await save('items', items);
// Panoplies : celles des équipements récupérés et celles des objets de data/current (trophées, Dofus…).
const cur = JSON.parse(await readFile(join(HERE, '..', '..', 'data', 'current', 'items.json'), 'utf8')).data;
const setIds = [...new Set([...items, ...cur].map((x) => x.itemSetId).filter((x) => x > 0))];
const sets = (await byIds('/item-sets', setIds)).map((s) => ({ ...pick(s, ['id', 'name', 'level', 'effects', 'bonusIsSecret', 'isCosmetic']), items: (s.items || []).map((x) => (typeof x === 'object' ? x.id : x)) }));
await save('item-sets', sets);
