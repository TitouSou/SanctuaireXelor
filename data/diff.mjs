// Compare data/incoming/ (dernière récupération) à data/current/ (données validées).
// Usage :  node data/diff.mjs
// Écrit aussi le détail dans data/diff-report.md. N'applique rien.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const IN = join(HERE, 'incoming');
const CUR = join(HERE, 'current');
const VOLATILE = new Set(['_id', 'createdAt', 'updatedAt', 'img', 'fetchedAt']);

// Lignes d'effet des objets et des panoplies (28/12/2026) : comparées sans tenir compte de leur ordre ni de elementId
// (rempli par DofusDB en décembre 2026, jamais lu par nos outils). Sinon, plus de 1 000 faux changements.
const cleEffet = (e) => JSON.stringify([e.characteristic, e.effectId, e.from, e.to, e.category]);
const normaliser = (o, f) => {
  if (!/^item(s|-sets)/.test(f) || !Array.isArray(o.effects)) return o;
  const lignes = (l) => l.filter(Boolean).map(cleEffet).sort();
  return { ...o, effects: Array.isArray(o.effects[0]) || /^item-sets/.test(f) ? o.effects.map((l) => lignes(l || [])) : lignes(o.effects) };
};
const clean = (o) => JSON.stringify(o, (k, v) => (VOLATILE.has(k) ? undefined : v));
const label = (o) => (o.name && (o.name.fr || o.name)) || o.keyword || `#${o.id}`;
const load = async (p) => JSON.parse(await readFile(p, 'utf8')).data;

if (!existsSync(IN)) {
  console.log('Rien à comparer : lance d\'abord  node data/fetch_dofusdb.mjs');
  process.exit(1);
}
const lines = [`# Rapport de différences DofusDB`, ``, `Généré le ${new Date().toLocaleString('fr-FR')}`, ``];
let total = 0;
for (const f of (await readdir(IN)).filter((x) => x.endsWith('.json')).sort()) {
  const inc = await load(join(IN, f));
  if (!existsSync(join(CUR, f))) {
    lines.push(`## ${f}`, ``, `Nouveau fichier (${inc.length} entrées).`, ``);
    total += inc.length; continue;
  }
  const cur = await load(join(CUR, f));
  const A = new Map(cur.map((o) => [o.id, o])), B = new Map(inc.map((o) => [o.id, o]));
  const added = [...B.keys()].filter((k) => !A.has(k));
  const removed = [...A.keys()].filter((k) => !B.has(k));
  const changed = [...B.keys()].filter((k) => A.has(k) && clean(normaliser(A.get(k), f)) !== clean(normaliser(B.get(k), f)));
  const n = added.length + removed.length + changed.length;
  total += n;
  console.log(`${f.padEnd(22)} +${added.length}  -${removed.length}  ~${changed.length}`);
  if (!n) continue;
  lines.push(`## ${f}`, ``);
  if (added.length) lines.push(`Ajoutés : ${added.map((k) => `${label(B.get(k))}${B.get(k).level ? ` (niveau ${B.get(k).level})` : ''}`).join(', ')}`, ``);
  if (removed.length) lines.push(`Retirés : ${removed.map((k) => label(A.get(k))).join(', ')}`, ``);
  if (changed.length) lines.push(`Modifiés : ${changed.map((k) => label(B.get(k))).join(', ')}`, ``);
  if (f === 'items.json') for (const k of changed) {
    const a = (A.get(k).effects || []).map(cleEffet), b = (B.get(k).effects || []).map(cleEffet);
    const de = (x, y) => { const r = [...y]; return x.filter((e) => { const i = r.indexOf(e); if (i < 0) return true; r.splice(i, 1); return false; }); };
    lines.push(`- ${label(B.get(k))} : retiré ${de(a, b).join(' ') || 'rien'} ; ajouté ${de(b, a).join(' ') || 'rien'} [caractéristique, effet, de, à, catégorie]`);
  }
  lines.push('');
}
await writeFile(join(HERE, 'diff-report.md'), lines.join('\n'));
console.log(total ? `\n${total} différence(s). Détail : data/diff-report.md` : '\nAucune différence.');
console.log('Si tout est correct :  node data/apply.mjs --oui');
