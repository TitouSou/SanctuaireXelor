// Page « Bellaphone » (16/12/2026) : prépare site/data/bellaphone.json à partir des stuffs calculés par
// outils/bellaphone/stuff_tank.mjs (outils/bellaphone/resultats/). Aucune donnée de sort du Bellaphone n'est lue ni publiée.
//
//   node build/construire_bellaphone.mjs              # écrit le fichier
//   node build/construire_bellaphone.mjs --verifier   # n'écrit rien : échoue si le fichier n'est pas à jour
//
// Deux Bellaphones :
//   - Ivoire (le joueur) : tank un peu offensif, une tranche tous les 20 niveaux (outils/bellaphone/TRANCHES.md) ;
//     pour chaque tranche, le stuff recommandé, les choix du joueur (objets remplacés en jeu) et l'échelle PA / PM ;
//   - Turquoise (un ami du joueur) : frappe Chance, niveaux 50 et 60.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..');
const RES = join(RACINE, 'outils', 'bellaphone', 'resultats');
const SORTIE = join(RACINE, 'site', 'data', 'bellaphone.json');
let erreurs = 0;
const ko = (m) => { erreurs++; console.log(`ÉCHEC  ${m}`); };
const lireJ = (f) => JSON.parse(readFileSync(f, 'utf8'));
const donnees = (f) => lireJ(f).data;

// ---------- Objets : données DofusDB (niveaux 1 à 159 dans outils/bellaphone/donnees, le reste dans data/current) ----------
const ITEMS = [...donnees(join(RACINE, 'outils', 'bellaphone', 'donnees', 'items.json')), ...donnees(join(RACINE, 'data', 'current', 'items.json'))];
const SETS = new Map([...donnees(join(RACINE, 'data', 'current', 'item-sets.json')), ...donnees(join(RACINE, 'outils', 'bellaphone', 'donnees', 'item-sets.json'))].map((s) => [s.id, s]));
const EFFETS = new Map(donnees(join(RACINE, 'data', 'current', 'effects.json')).map((e) => [e.id, e]));
const TYPES = new Map(donnees(join(RACINE, 'data', 'current', 'item-types.json')).map((t) => [t.id, t.name.fr]));
// Même texte que build/construire_site.mjs (jet max : le plus petit malus).
function texteEffet(e) {
  const d = EFFETS.get(e.effectId)?.description?.fr;
  if (!d) return null;
  const neg = d.trim().startsWith('-');
  const hi = Math.max(e.from || 0, e.to || 0), mags = [e.from, e.to].filter(Boolean).map(Math.abs);
  const v = neg ? (mags.length ? Math.min(...mags) : 0) : hi;
  const plur = (t, n) => t.replace(/\{\{~ps\}\}/g, n > 1 ? 's' : '').replace(/\{\{~zs\}\}/g, '');
  if (e.category === 2) return plur(d.replace(/#1\{\{~1~2([^}]*)\}\}#2/, `${e.from}$1${e.to}`), e.to);
  const txt = plur(d.replace(/#1\{\{~1~2[^}]*\}\}#2/, String(v)).replace(/#1/g, String(v)).replace(/#[23]/g, ''), v).replace(/\s+/g, ' ').trim();
  if (!txt || /^0 /.test(txt) || /^[+-]?0\b/.test(txt)) return null;
  return /^\d/.test(txt) ? `+${txt}` : txt;
}
// Objets forgemagés du joueur et de son ami : nom affiché → objet DofusDB et effets changés.
const SPECIAUX = {
  'Gelano (exo PM)': { base: 'Gelano', ajout: ['+1 PM (exo du joueur)'] },
  'Gelano (forgemagé)': { base: 'Gelano', ajout: ['+130 Vitalité (forgemagée)'] },
  'La Broche Céleste (forgemagée)': { base: 'La Broche Céleste', retire: /Vitalité/, ajout: ['+130 Vitalité (forgemagée)'] },
};
// Effets en combat que DofusDB ne chiffre pas, donnés par le joueur.
const EFFETS_JOUEUR = { Dokoko: ['Soigne 10 % des PV tous les 3 tours, à partir du tour 3 (effet donné par le joueur)'] };
const objets = {}, panoplies = {};
function objet(nomAffiche) {
  const m = /^(.*) \(niv\. (\d+)\)$/.exec(nomAffiche);
  if (!m) { ko(`Nom d'objet inattendu : ${nomAffiche}`); return null; }
  const [, nom, niv] = m;
  if (objets[nom]) return nom;
  const sp = SPECIAUX[nom], base = sp ? sp.base : nom;
  const o = ITEMS.filter((i) => i.name.fr === base && i.level === +niv).sort((a, b) => !!b.img - !!a.img)[0];
  if (!o) { ko(`Objet introuvable : ${nomAffiche}`); return null; }
  if (!o.img) ko(`Objet sans image : ${nomAffiche}`);
  const set = o.itemSetId > 0 ? SETS.get(o.itemSetId) : null;
  let effets = o.effects.map(texteEffet).filter(Boolean);
  if (sp?.retire) effets = effets.filter((t) => !sp.retire.test(t));
  effets = [...effets, ...(sp?.ajout || []), ...(EFFETS_JOUEUR[nom] || [])];
  objets[nom] = { id: o.id, niveau: o.level, type: TYPES.get(o.typeId) || '', panoplie: set ? set.name.fr : null, img: o.img || null, effets };
  return nom;
}
function panoplie(p) {
  const m = /^(.*) \((\d+)\)$/.exec(p);
  const set = m && [...SETS.values()].find((s) => s.name.fr === m[1]);
  if (!set) { ko(`Panoplie introuvable : ${p}`); return null; }
  panoplies[m[1]] ||= { bonus: {} };
  panoplies[m[1]].bonus[m[2]] = (set.effects[+m[2] - 1] || []).filter(Boolean).map(texteEffet).filter(Boolean);
  return { nom: m[1], n: +m[2] };
}

// ---------- Un stuff calculé → ce que la page affiche ----------
const RES_NOMS = ['terre', 'feu', 'eau', 'air', 'neutre'];
function stuff(fichier, extra = {}) {
  if (!existsSync(fichier)) { ko(`Résultat manquant : ${fichier}`); return null; }
  const j = lireJ(fichier);
  if (!j.contraintesRespectees) ko(`Contraintes non respectées : ${fichier}`);
  const obj = {};
  for (const [slot, n] of Object.entries(j.objets)) if (n) obj[slot] = objet(n);
  return {
    pa: j.pa, pm: j.pm, niveau: j.niveauPerso ?? j.niveau, pv: j.pv, pvEffectifs: j.pvEffectifs,
    resPct: RES_NOMS.map((k) => j.resistancesPct[k]), resFixes: RES_NOMS.map((k) => j.resistancesFixes[k]),
    tacle: j.tacle, fuite: j.fuite, frappe: j.frappe, points: j.points, sagesse: j.totaux?.sag ?? null,
    panoplies: j.panoplies.map(panoplie).filter(Boolean), objets: obj, score: j.score, ...extra,
  };
}

// ---------- Bellaphone Ivoire (le joueur) ----------
const T = join(RES, 'tranches');
const TRANCHES = [
  { t: 40, nom: 50, voie: 'air', reco: [8, 4], statut: 'verifie',
    note: 'Testé en jeu le 10/12/2026 (porté sans familier) : au corps à corps de trois monstres de son niveau en mode aventure, le joueur tient sans difficulté.' },
  { t: 60, nom: 60, voie: 'air', reco: [9, 4], joueur: [{ f: 't60-air-9pa4pm-argente-cawotte.json', titre: 'Argenté + Cawotte',
    note: 'Le joueur remplace le Dofus Cacao par le Dofus Argenté (il tacle déjà assez) et le Survivant mineur par le Dofus Cawotte (Sagesse : plus d’expérience).' }] },
  { t: 80, nom: 80, voie: 'air', reco: [9, 4], joueur: [{ f: 't80-air-9pa4pm-dokoko-cawotte.json', titre: 'Dokoko + Cawotte',
    note: 'Le joueur remplace le Dofus Cacao par le Dokoko (soin de 10 % des PV tous les 3 tours dès le tour 3) et le Survivant mineur par le Dofus Cawotte.' }] },
  { t: 100, nom: 100, voie: 'air', reco: [10, 5], seuls: true, joueur: [{ f: 't100-air-11pa6pm-rat-noir-complet-cawotte-gelano.json', titre: 'Rat Noir complet + Cawotte + Gelano',
    note: "Choix du joueur (17 et 19/12/2026), vérifié sur Dofusbook : les 7 objets du Rat Noir (Masque et Cape à la place de la Coiffe du Gaddie et de la Cape de Flèche Mauve), environ 10 % de frappe en plus (29 % de critique, 45 dommages Air) ; il perd surtout de la résistance Neutre, peu utile. Le Dofus Cawotte remplace le Cascadeur : pour monter de niveau, sa Sagesse augmente l'expérience gagnée. Le Gelano exo PM remplace le Bracelet Tmotiv : 11 PA / 6 PM au lieu de 10 / 5. Points : 100 en Agilité, le reste en Vitalité." }] },
  { t: 120, nom: 120, voie: 'air', reco: [11, 6], joueur: [{ f: 't120-air-10pa5pm-pourpre.json', titre: 'Dofus Pourpre',
    note: 'Le joueur met le Dofus Pourpre à la place du Cascadeur : son passif (+1 % de dégâts finaux par coup reçu, 10 % au plus) sert un tank. Le calcul ne compte que ses +80 Puissance.' }] },
  { t: 140, nom: 140, voie: 'air', reco: [11, 6], joueur: [{ f: join('..', 'tank-140-air-1_0.25_0.5-parchemins-50.json'), titre: 'Premier stuff 140',
    note: 'Le premier stuff calculé (02/12/2026), celui que le joueur garde pour cette tranche : parchemins 50 Vitalité et 50 Agilité, Bellaura comprise ; résistances négatives encore permises à l’époque.' }] },
  { t: 160, nom: 160, voie: 'air', reco: [11, 6] },
  { t: 180, nom: 180, voie: 'air', reco: [11, 6] },
  { t: 200, nom: 200, voie: 'feu', reco: [11, 6] },
];
// 19/12/2026 (choix du joueur) : à partir de la tranche 100, objectif 11 PA / 6 PM (Gelano exo PM quand les anneaux ne sont pas
// immanquables). Les stuffs « …-affine.json » (recherche repartie des meilleurs stuffs déjà trouvés) comptent dans l'échelle.
const ivoire = [];
for (const tr of TRANCHES) {
  const fichiers = readdirSync(T).filter((f) => new RegExp(`^t${tr.t}-${tr.voie}-\\d+pa\\dpm(-affine)?\\.json$`).test(f));
  const tous = fichiers.map((f) => ({ f, j: lireJ(join(T, f)) })).filter((x) => x.j.contraintesRespectees);
  // Meilleur stuff « au moins » pa / pm (même lecture que TRANCHES.md).
  const meilleur = (pa, pm) => tous.filter((x) => x.j.pa >= pa && x.j.pm >= pm).sort((a, b) => b.j.score - a.j.score)[0];
  const r = meilleur(...tr.reco);
  if (!r) { ko(`Tranche ${tr.nom} : pas de stuff à ${tr.reco.join(' / ')}`); continue; }
  const stuffs = {};
  const ajouter = (x) => { if (!stuffs[x.f]) stuffs[x.f] = stuff(join(T, x.f)); return x.f; };
  // Règle du joueur (17/12/2026) : pour monter de niveau, le stuff recommandé porte toujours le Dofus Cawotte (+60 Sagesse,
  // plus d'expérience), sauf s'il a déjà 250 Sagesse ou plus. La version avec Cawotte (fichier « …-cawotte.json », écrit par
  // stuff_tank.mjs --evaluer --ajouter "Dofus Cawotte") remplace le stuff calculé, jusque dans la grille PA / PM.
  const fCaw = r.f.replace(/\.json$/, '-cawotte.json');
  const avecCaw = r.j.totaux.sag < 250 && !Object.values(r.j.objets).some((o) => /Cawotte/.test(o || '')) && existsSync(join(T, fCaw));
  let recommande;
  if (avecCaw) {
    const a = r.j.objets, c = lireJ(join(T, fCaw)).objets, k = Object.keys(c).find((x) => c[x] !== a[x]);
    stuffs[fCaw] = stuff(join(T, fCaw), { note: `Le Dofus Cawotte remplace le ${(a[k] || '').replace(/ \(niv\..*$/, '')} : pour monter de niveau, le joueur recommande toujours le Cawotte (+60 Sagesse, plus d'expérience) quand le stuff a moins de 250 Sagesse.` });
    recommande = fCaw;
  } else recommande = ajouter(r);
  const grille = [];
  for (let pa = tr.t >= 100 ? 9 : 7; pa <= (tr.t >= 100 ? 12 : 10); pa++) for (let pm = 3; pm <= 6; pm++) {
    const b = meilleur(pa, pm);
    if (b) grille.push({ pa, pm, stuff: avecCaw && b.f === r.f ? fCaw : ajouter(b), cout: Math.exp(b.j.score - r.j.score) - 1 });
  }
  const joueur = (tr.joueur || []).map((v) => {
    const cle = `joueur-${v.f}`;
    stuffs[cle] = stuff(join(T, v.f), { note: v.note });
    return { cle, titre: v.titre };
  });
  // seuls (17/12/2026) : le joueur ne garde que ses stuffs pour cette tranche ; le premier devient le « Recommandé », les autres
  // s'affichent sous leur titre seul (« Recommandé + Cawotte »).
  if (tr.seuls) {
    const [tete, ...reste] = joueur, garde = { [tete.cle]: stuffs[tete.cle], ...Object.fromEntries(reste.map((v) => [v.cle, stuffs[v.cle]])) };
    ivoire.push({ tranche: tr.nom, objetsMax: tr.t === 200 ? 200 : tr.t === 40 ? 50 : tr.t + 9, voie: tr.voie, statut: tr.statut || 'simule',
      note: tr.note || null, recommande: tete.cle, joueur: reste.map((v) => ({ ...v, titreComplet: v.titre })), grille: [], stuffs: garde });
    continue;
  }
  ivoire.push({ tranche: tr.nom, objetsMax: tr.t === 200 ? 200 : tr.t === 40 ? 50 : tr.t + 9, voie: tr.voie, statut: tr.statut || 'simule',
    note: tr.note || null, recommande, joueur, grille, stuffs });
}

// ---------- Bellaphone Turquoise (un ami du joueur) ----------
const P = join(RES, 'pote');
const turquoise = [
  { tranche: 50, objetsMax: 50, voie: 'eau', statut: 'simule', note: null, recommande: 'burst-chance-50-8pa3pm.json',
    autres: [{ f: 'burst-chance-50-8pa4pm.json', titre: '8 PA / 4 PM' }] },
  { tranche: 60, objetsMax: 69, voie: 'eau', statut: 'simule', note: null, recommande: 'burst-chance-60-9pa4pm.json',
    autres: [{ f: 'burst-chance-60-9pa4pm-2panos.json', titre: 'Plusieurs panoplies' }] },
].map((tr) => {
  const stuffs = { [tr.recommande]: stuff(join(P, tr.recommande)) };
  const joueur = tr.autres.map((a) => { stuffs[a.f] = stuff(join(P, a.f)); return { cle: a.f, titre: a.titre }; });
  return { tranche: tr.tranche, objetsMax: tr.objetsMax, voie: tr.voie, statut: tr.statut, note: tr.note, recommande: tr.recommande, joueur, grille: [], stuffs };
});

const sortie = JSON.stringify({
  personnages: [
    { id: 'ivoire', nom: 'Ivoire', role: 'Tank un peu offensif', qui: 'Le Bellaphone du joueur', bellaura: 4, tranches: ivoire,
      regles: [
        'Score : PV effectifs (poids 1), tacle (0,25), frappe sur un sort fictif (0,5). Les PV effectifs comptent les résistances % et fixes contre un coup de 2 × niveau + 20.',
        'Aucune résistance % négative. Bellaura Ivoire : +4 % de résistance partout (valeur de la bêta DofusDB), en plus des résistances affichées.',
        'Parchemins 50 dans les six caractéristiques. 6 PA de base avant le niveau 100, 7 ensuite ; 3 PM.',
        'Tranche N : objets du niveau N à N+9 (200 pour la dernière, 50 pour la première). Le stuff se porte au niveau de son objet le plus haut.',
        'Sans Sakochère ni montiliers à PA ; Platypus retiré du jeu ; montures à partir du niveau 60, comptées au maximum ; Dofus Émeraude imposé à partir de la tranche 100.',
        'Gelano exo PM et Broche Céleste forgemagée (+1 PA, +130 Vitalité) du joueur. Trophées à condition permis si une seule panoplie a un bonus actif.',
      ] },
    { id: 'turquoise', nom: 'Turquoise', role: 'Frappe Chance', qui: 'Le Bellaphone d’un ami du joueur', bellaura: 0, tranches: turquoise,
      regles: [
        'Score : frappe sur un sort fictif (poids 1) et PV effectifs (0,2) ; le tacle ne compte pas.',
        'Résistances négatives permises. Bellaura Turquoise non comptée (ses effets ne sont pas lus, pour ne rien dévoiler).',
        'Aucun parchemin, aucun familier (monture maxée permise au niveau 60). Broche Céleste forgemagée (+1 PA, +130 Vitalité).',
        'Niveau 50 : 8 PA visés. Niveau 60 : 9 PA / 4 PM et au moins 1 000 PV, Gelano forgemagé (+1 PA, +130 Vitalité).',
      ] },
  ],
  objets, panoplies,
}, null, 1) + '\n';

if (erreurs) { console.log(`${erreurs} erreur(s)`); process.exit(1); }
if (process.argv.includes('--verifier')) {
  const ok = existsSync(SORTIE) && readFileSync(SORTIE, 'utf8') === sortie;
  console.log(ok ? 'site/data/bellaphone.json à jour' : 'ÉCHEC  site/data/bellaphone.json pas à jour');
  process.exit(ok ? 0 : 1);
}
writeFileSync(SORTIE, sortie);
console.log(`Écrit : site/data/bellaphone.json (${Object.keys(objets).length} objets, ${(sortie.length / 1024).toFixed(0)} Ko)`);
