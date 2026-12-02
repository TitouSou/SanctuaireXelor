// Fuite d'un stuff publié (01/12/2026, règle du joueur) : Agilité / 10 + Fuite des objets et des bonus de panoplie
// (caractéristique DofusDB 78 « Fuite » ; effets 752 « +Fuite » et 754 « -Fuite », par exemple Katana de Spiritueur -20).
// Vérifié par le joueur sur Dofusbook : Terre-Feu Offensif sans Sakochère 41 (Agilité 610, Katana -20), Air Offensif 94,
// Air Équilibré 116. Sert à la règle du tacle : avec plus de FUITE_SANS_TACLE de fuite, le Xélor peut quitter à pied une
// case voisine du monstre ; sinon il est taclé (moteur/simulateur.mjs, option tacle).
// Usage :  node outils/fuite.mjs   (fuite des stuffs publiés)
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const DATA = join(HERE, '..', 'data', 'current');
export const FUITE_SANS_TACLE = 80;

const load = (f) => { const j = JSON.parse(readFileSync(join(DATA, f), 'utf8')); return Array.isArray(j) ? j : (j.data || Object.values(j)); };
let ITEMS = null, SETS = null, EFFECTS = null;
function charger() {
  if (ITEMS) return;
  ITEMS = new Map(load('items.json').map((o) => [o.name?.fr ?? o.name, o]));
  SETS = new Map(load('item-sets.json').map((s) => [s.id, s]));
  EFFECTS = new Map(load('effects.json').map((e) => [e.id, e]));
}
// Même lecture que outils/optimiseur_stuff.mjs (valeur) : meilleur jet, et pour un malus le plus petit (✅ 17/11/2026).
function fuiteEffets(effets) {
  let f = 0;
  for (const e of effets || []) {
    if (!e || e.characteristic !== 78) continue;
    const desc = EFFECTS.get(e.effectId)?.description;
    const neg = String(desc?.fr ?? desc ?? '').trim().startsWith('-');
    const mags = [e.from, e.to].filter(Boolean).map(Math.abs);
    f += neg ? -(mags.length ? Math.min(...mags) : 0) : Math.max(e.from || 0, e.to || 0);
  }
  return f;
}

// stuff : un stuff publié (site/data/voies*/<voie>.json, stuffs.<profil>), avec objets et stats.agi.
export function fuiteStuff(stuff) {
  charger();
  let f = Math.floor((stuff.stats?.agi || 0) / 10);
  const parSet = new Map();
  for (const n of Object.values(stuff.objets || {})) {
    const o = ITEMS.get(n);
    if (!o) throw new Error(`Objet inconnu : ${n}`);
    f += fuiteEffets(o.effects);
    if (o.itemSetId > 0) parSet.set(o.itemSetId, (parSet.get(o.itemSetId) || 0) + 1);
  }
  for (const [id, n] of parSet) if (n >= 2) f += fuiteEffets(SETS.get(id)?.effects?.[n - 1]);
  return f;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const site = join(HERE, '..', 'site', 'data');
  for (const d of ['voies', 'voies-sans-sako']) {
    if (!existsSync(join(site, d))) continue;
    for (const f of (await import('node:fs')).readdirSync(join(site, d)).filter((x) => x.endsWith('.json'))) {
      const r = JSON.parse(readFileSync(join(site, d, f), 'utf8'));
      const l = ['offensif', 'equilibre'].map((p) => `${p} ${fuiteStuff(r.stuffs[p])}`);
      console.log(`${d === 'voies' ? '' : 'sans Sakochère, '}${f.replace('.json', '')} : ${l.join(', ')}`);
    }
  }
}
