// Page Mécaniques complexes (02/12/2026) : des sorts expliqués pas à pas sur une carte vide.
// Paradoxe : règles données par le joueur le 02/12/2026 (docs/MECANIQUES.md). Les positions ne sont pas écrites à la
// main : chaque étape est calculée par le petit modèle ci-dessous, qui vérifie aussi que l'action est permise
// (portée, ligne, case libre, tacle). Le moteur des combos (moteur/simulateur.mjs) garde son propre Paradoxe, exclu
// des recherches.
import { $, echap, entete } from './commun.js';
import { creerPlateau } from './plateau.js';
import { hauteurFixe, clavierLecteur } from './lecteur.js';

entete('complexes.html');

// ---------- Carte ----------
// Carte Dofus : 40 demi-lignes de 14 cases (560 cases), décalées d'une demi-case une ligne sur deux. En coordonnées du
// plateau (x vers la droite, y vers le bas, vue Dofus tournée de 45°), une demi-ligne est x + y constant. Centre ≈ (0,0).
const CARTE = [];
for (let r = 0; r < 40; r++) for (let c = r % 2 ? -13 : -14; c <= (r % 2 ? 13 : 12); c += 2) CARTE.push([(r + c) / 2 - 10, (r - c) / 2 - 10]);
const SUR = new Set(CARTE.map((p) => p.join(',')));

const eq = (a, b) => a[0] === b[0] && a[1] === b[1];
const dist = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
const sym = (p, c) => [2 * c[0] - p[0], 2 * c[1] - p[1]];
const cercle = (c, r) => CARTE.filter((p) => dist(p, c) <= r);
const PA_TOUR = 12, PM_TOUR = 6;

// ---------- Modèle ----------
// etat : { pos: { X, M, K }, pa, pm, obstacles, paradoxe: entités à renvoyer au tour de l'invocation }
const occupant = (s, p) => Object.keys(s.pos).find((e) => s.pos[e] && eq(s.pos[e], p));
const libre = (s, p) => SUR.has(p.join(',')) && !s.obstacles.some((o) => eq(o, p));
function erreur(m) { throw new Error(`Exemple impossible : ${m}`); }
// Téléporte e sur dest : échange (Téléfrag) si la case est occupée ; rien si elle est hors de la carte ou bloquée.
function teleporter(s, e, dest, mvt, tf) {
  if (!libre(s, dest)) return false;
  const f = occupant(s, dest), a = s.pos[e];
  if (f === 'K' && s.indep) return false;
  mvt.push({ e, de: a, vers: dest });
  s.pos[e] = dest;
  if (f) { s.pos[f] = a; mvt.push({ e: f, de: dest, vers: a }); tf.add(e); tf.add(f); }
  return true;
}
const ACTIONS = {
  marche(s, vers, mvt) {
    const n = dist(s.pos.X, vers);
    if (n > s.pm) erreur('pas assez de PM');
    if (dist(s.pos.X, s.pos.M) === 1) erreur('le Xélor est taclé'); // 80 de fuite ou moins (règle du 01/12/2026)
    if (!libre(s, vers) || occupant(s, vers)) erreur('case de marche occupée');
    mvt.push({ e: 'X', de: s.pos.X, vers }); s.pos.X = vers; s.pm -= n;
  },
  cadran(s, cible) {
    const d = dist(s.pos.X, cible);
    if (d < 1 || d > 5 || !libre(s, cible) || occupant(s, cible)) erreur('Cadran hors de portée ou case occupée');
    s.pa -= 3; s.pos.K = cible;
  },
  paradoxe(s, _, mvt, tf) {
    if (!s.pos.K) erreur('pas de Cadran');
    s.pa -= 2; s.indep = true; s.paradoxe = [];
    const K = s.pos.K, faits = new Set();
    for (const p of cercle(K, 4)) {
      const e = occupant(s, p);
      if (!e || e === 'X' || e === 'K' || faits.has(e)) continue;
      const f = occupant(s, sym(p, K));
      if (teleporter(s, e, sym(p, K), mvt, tf)) { s.paradoxe.push(e); faits.add(e); if (f && f !== 'X') { faits.add(f); s.paradoxe.push(f); } }
    }
  },
  perturbation(s, _, mvt, tf) {
    const X = s.pos.X, M = s.pos.M, d = dist(X, M);
    if (d < 1 || d > 4 || (X[0] !== M[0] && X[1] !== M[1])) erreur('Perturbation : monstre hors de portée ou pas en ligne');
    s.pa -= 3;
    if (!teleporter(s, 'M', sym(M, X), mvt, tf)) erreur('Perturbation : case d\'arrivée bloquée');
  },
  tourInvocation(s, _, mvt, tf) {
    const K = s.pos.K;
    s.bloques = []; s.avant = s.pos.M ? dist(K, s.pos.M) : null;
    for (const e of s.paradoxe || []) if (!teleporter(s, e, sym(s.pos[e], K), mvt, tf)) s.bloques.push(e);
    s.paradoxe = []; s.indep = false;
  },
};

// ---------- L'exemple ----------
// Tout se passe sur la ligne y = 0 (une diagonale de la carte en vue Dofus), qui va de x = -14 à x = 13.
const DEPART = { X: [0, 0], M: [3, 0] }, CADRAN = [2, 0], RECUL = [-3, 0];
const COUL = { depart: ['Placement', 'var(--neutre)'], marche: ['Déplacement', 'var(--neutre)'], invoc: ['Invocation', 'var(--c)'],
  sort: ['Sort', 'var(--violet)'], auto: ['Automatique', 'var(--brass)'] };

function construire(scenario) {
  const s = { pos: { ...DEPART }, pa: PA_TOUR, pm: PM_TOUR, obstacles: [], paradoxe: [], indep: false };
  if (scenario === 'bloquee') s.obstacles.push([11, 0]);
  const E = [];
  const etape = (o, action, cible) => {
    const mvt = [], tf = new Set(), paAvant = s.pa;
    if (action) ACTIONS[action](s, cible, mvt, tf);
    const texte = typeof o.quoi === 'function' ? o.quoi(s) : o.quoi;
    const effet = typeof o.effet === 'function' ? o.effet(s) : o.effet;
    E.push({ ...o, quoi: texte, effet, pos: { ...s.pos }, paAvant, pa: s.pa, pm: s.pm, mouvements: mvt, tf: [...tf],
      marques: Object.fromEntries((s.paradoxe || []).map((e) => [e, ['par']])), obstacles: s.obstacles.slice() });
  };
  const dX = () => dist(s.pos.X, s.pos.M), dK = () => dist(s.pos.K, s.pos.M);
  etape({ nom: 'Départ', type: 'depart', effet: () => `Monstre à ${dX()} cases`,
    quoi: () => `Tour 2 ou plus : Paradoxe ne se lance pas au premier tour. 12 PA, 6 PM. Le monstre est à ${dX()} cases de toi, vers le milieu de la carte.${scenario === 'bloquee' ? " La case hachurée est un obstacle, à l'autre bout de la carte." : ''}` });
  etape({ nom: 'Cadran de Xélor', type: 'invoc', visee: CADRAN, effet: 'Cadran entre toi et le monstre',
    quoi: "Pose le Cadran entre toi et le monstre, plus près du monstre, à peu près au milieu de la carte. C'est le centre des deux symétries." }, 'cadran', CADRAN);
  etape({ nom: 'Déplacement', type: 'marche', origine: DEPART.X, effet: () => `Tu recules de 3 cases`,
    quoi: () => `Recule de 3 cases, à ${dist(s.pos.X, s.pos.K)} cases du Cadran. Plus tu en es loin, plus le monstre ira loin. Recule maintenant : après Paradoxe, il sera tout près de toi et, avec 80 de fuite ou moins, tu serais taclé.` }, 'marche', RECUL);
  etape({ nom: 'Paradoxe', type: 'sort', zone: cercle(CADRAN, 4), effet: () => `Monstre en symétrie : ${dK()} case${dK() > 1 ? 's' : ''} du Cadran, côté toi`,
    quoi: () => `Le monstre est dans le cercle de 4 cases autour du Cadran (zone teintée) : il passe de l'autre côté, entre le Cadran et toi, à ${dX()} cases de toi. La marque violette : il sera renvoyé au tour du Cadran. Le Cadran devient Indéplaçable et se relance dès le tour suivant.` }, 'paradoxe');
  etape({ nom: 'Perturbation', type: 'sort', visee: null, effet: () => `Monstre derrière toi : ${dK()} cases du Cadran`,
    quoi: () => `Le monstre, en ligne à ${dX()} cases, passe en symétrie par rapport à toi, avec des dégâts Feu en bonus. Il est maintenant à ${dK()} cases du Cadran, loin hors du cercle. Fin de ton tour : il te reste ${s.pa} PA.` }, 'perturbation');
  etape({ nom: 'Tour du Cadran · Paradoxe', type: 'auto', zone: [], effet: () => (s.bloques.length ? 'Case bloquée : le monstre ne bouge pas' : `Monstre à ${dX()} cases de toi`),
    quoi: () => (s.bloques.length
      ? `Le Cadran joue juste après toi, mais la case symétrique du monstre est un obstacle : il n'est pas téléporté et reste à ${dX()} cases de toi. Vérifie toujours cette case avant de lancer Paradoxe.`
      : `Le Cadran joue juste après toi. Paradoxe renvoie le monstre en symétrie par rapport à lui, même à ${s.avant} cases, hors du cercle : seules comptent les entités déplacées par le lancer. Il atterrit à l'autre bout de la carte, à ${dX()} cases de toi.`) }, 'tourInvocation');
  return E;
}

// ---------- Lecteur ----------
const plateau = creerPlateau($('plateau'), { entites: ['X', 'M', 'K'], carte: CARTE });
plateau.cadrer([]);
let E = [], i = 0, scenario = 'libre';
const MAX_D = 14;

function charger(sc) {
  scenario = sc;
  E = construire(sc);
  document.querySelectorAll('[data-scenario]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.scenario === sc)));
  $('points').innerHTML = E.map((_, k) => `<button data-k="${k}" aria-label="Étape ${k}">${k}</button>`).join('');
  $('points').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => aller(+b.dataset.k)));
  $('lignes').innerHTML = E.slice(1).map((e, k) => `<tr data-k="${k + 1}"><td class="n">${k + 1}</td><td><button class="lien-etape" data-k="${k + 1}">${echap(e.nom)}</button></td><td>${echap(e.effet)}</td>
    <td class="n">${e.paAvant === e.pa ? '–' : `${e.paAvant}→${e.pa}`}</td><td class="n">${dist(e.pos.X, e.pos.M)}</td></tr>`).join('');
  $('lignes').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { aller(+b.dataset.k); $('plateau').scrollIntoView({ behavior: 'smooth', block: 'center' }); }));
  fixerHauteur();
  aller(Math.min(i, E.length - 1));
}
document.querySelectorAll('[data-scenario]').forEach((b) => b.addEventListener('click', () => charger(b.dataset.scenario)));
$('prec').addEventListener('click', () => aller(i - 1));
$('suiv').addEventListener('click', () => aller(i === E.length - 1 ? 0 : i + 1));
clavierLecteur($('prec'), $('suiv'));

function aller(k) {
  i = Math.max(0, Math.min(E.length - 1, k));
  const e = E[i];
  remplirInfo(i);
  plateau.afficher({ pos: e.pos, prec: {}, tf: e.tf, sab: null, visee: e.visee, zone: e.zone || [], mouvements: e.mouvements,
    origine: e.origine, marques: e.marques, obstacles: e.obstacles });
  $('lignes').querySelectorAll('tr').forEach((r) => r.classList.toggle('cur', +r.dataset.k === i));
}

function remplirInfo(k) {
  const e = E[k];
  $('etapeNo').textContent = `Étape ${k} / ${E.length - 1}`;
  const [lab, coul] = COUL[e.type];
  $('puce').textContent = lab; $('puce').style.background = coul;
  $('sortNom').textContent = e.nom;
  $('quoi').textContent = e.quoi;
  $('pips').innerHTML = Array.from({ length: PA_TOUR }, (_, j) => `<span class="pip${j < e.pa ? ' on' : ''}"></span>`).join('');
  $('paLigne').textContent = e.type === 'auto' ? 'Tour du Cadran' : e.paAvant === e.pa ? `${e.pa} PA` : `${e.paAvant} PA → ${e.pa} PA   (−${e.paAvant - e.pa})`;
  const dX = dist(e.pos.X, e.pos.M);
  $('dX').textContent = dX;
  $('dK').textContent = e.pos.K ? dist(e.pos.K, e.pos.M) : '–';
  $('pm').textContent = e.pm;
  $('cumul').textContent = `${dX} case${dX > 1 ? 's' : ''}`;
  $('barre').style.width = `${Math.min(1, dX / MAX_D) * 100}%`;
  $('prec').disabled = k === 0;
  $('suiv').textContent = k === E.length - 1 ? 'Recommencer ↺' : 'Suivant →';
  $('points').querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-current', j === k ? 'step' : 'false'));
}

const fixerHauteur = hauteurFixe(document.querySelector('.combo-principal .info'), { derniere: () => (E.length ? E.length - 1 : null), remplir: remplirInfo, courante: () => i });
charger('libre');
