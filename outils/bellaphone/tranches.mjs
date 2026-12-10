// Stuffs tank Bellaphone par tranche de niveau (demande du joueur du 10/12/2026) : tranches 40, 60, …, 180, 200.
// Étape 1 : les quatre éléments à chaque tranche, à un objectif PA / PM de référence (8 / 4 sous le niveau 100, 10 / 5
// ensuite) ; on garde l'élément au meilleur score. Étape 2 : pour cet élément, l'échelle PA / PM autour de la référence
// (PA de −1 à +2, PM de −1 à +1), pour montrer ce que coûte chaque PA ou PM de plus.
// Chaque calcul est un processus outils/bellaphone/stuff_tank.mjs ; un résultat déjà écrit n'est pas recalculé.
// Usage : node outils/bellaphone/tranches.mjs [--paralleles 6] [--tranches 40,60]
import { existsSync, readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url));
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, t) => (x.startsWith('--') ? [...a, [x.slice(2), t[i + 1]?.startsWith('--') || t[i + 1] === undefined ? true : t[i + 1]]] : a), []));
const PAR = +(args.paralleles || 6);
const TRANCHES = args.tranches ? String(args.tranches).split(',').map(Number) : [40, 60, 80, 100, 120, 140, 160, 180, 200];
const ELEMENTS = ['air', 'terre', 'feu', 'eau'];
// Parchemins 50 dans les six caractéristiques (✅ joueur, 10/12/2026) ; poids du profil Équilibré (✅ joueur).
const COMMUNS = ['--poids', '1,0.25,0.5', '--parchemins', 'fo:50,int:50,cha:50,agi:50,vit:50,sag:50', '--essais', '3', '--iter', '150000', '--ils', '100'];
const DOSSIER = join(HERE, 'resultats', 'tranches');
mkdirSync(DOSSIER, { recursive: true });
// Première tranche (✅ joueur, 10/12/2026) : stuff du niveau 50, objets de niveau ≤ 50 (trophées mineurs, Ceinture
// Fulgurante…) au lieu de ≤ 49. Le joueur avait d'abord demandé une seule panoplie active à 49 (option --panos-max 1).
const EXTRA = { 40: ['--niveau-objets', '50'] };
const ref = (t) => (t >= 100 ? [10, 5] : [8, 4]);
const fichier = (t, el, pa, pm) => join(DOSSIER, `t${t}-${el}-${pa}pa${pm}pm.json`);

function lancer(t, el, pa, pm) {
  const f = fichier(t, el, pa, pm);
  if (existsSync(f)) return Promise.resolve();
  return new Promise((ok) => {
    const p = spawn(process.execPath, [join(HERE, 'stuff_tank.mjs'), '--tranche', String(t), '--element', el, '--pa', String(pa), '--pm', String(pm), ...COMMUNS, ...(EXTRA[t] || []), '--sortie', f], { stdio: 'ignore' });
    p.on('exit', (code) => { console.log(`${new Date().toTimeString().slice(0, 5)}  tranche ${t} ${el} ${pa} PA / ${pm} PM${code ? ` : ÉCHEC (${code})` : ''}`); ok(); });
  });
}
async function pool(taches) {
  let i = 0;
  await Promise.all(Array.from({ length: PAR }, async () => { while (i < taches.length) { const x = taches[i++]; await lancer(...x); } }));
}
const lire = (f) => JSON.parse(readFileSync(f, 'utf8'));

await pool(TRANCHES.flatMap((t) => ELEMENTS.map((el) => [t, el, ...ref(t)])));
const meilleur = {};
for (const t of TRANCHES) {
  const notes = ELEMENTS.map((el) => ({ el, j: lire(fichier(t, el, ...ref(t))) })).filter((x) => x.j.contraintesRespectees).sort((a, b) => b.j.score - a.j.score);
  meilleur[t] = notes[0]?.el ?? 'air';
  console.log(`Tranche ${t} : ${notes.map((x) => `${x.el} ${x.j.score}`).join(', ')} → ${meilleur[t]}`);
}
const echelle = [];
for (const t of TRANCHES) {
  const [pa0, pm0] = ref(t);
  for (let pa = pa0 - 1; pa <= Math.min(12, pa0 + 2); pa++) for (let pm = pm0 - 1; pm <= Math.min(6, pm0 + 1); pm++) echelle.push([t, meilleur[t], pa, pm]);
}
await pool(echelle);
console.log('Fini.');
