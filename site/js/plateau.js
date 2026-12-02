// Plateau de combat : vue Dofus (losanges à 45°) ou vue plate. Visuels faits maison uniquement.
// Coordonnées du moteur : x vers la droite, y vers le bas ; le Xélor part de (0,0).
import { lire, garder } from './commun.js';

const NOMS = { X: 'X', M: 'M', K: 'C' };
const ICONES = {
  sab: '<svg viewBox="0 0 20 26" aria-label="Sablier"><path d="M3 2h14M3 24h14M5 2c0 7 10 7 10 11S5 18 5 24M15 2c0 7-10 7-10 11s10 5 10 11" fill="none" stroke="var(--feu)" stroke-width="2.6" stroke-linecap="round"/></svg>',
  aig: '<svg viewBox="0 0 20 26" aria-label="Aiguille"><path d="M5 23 15 3" stroke="var(--terre)" stroke-width="2.6" stroke-linecap="round"/><circle cx="14" cy="5" r="2.2" fill="none" stroke="var(--terre)" stroke-width="1.6"/></svg>',
  // Coup d'arme (fait maison) : une lame, une garde et un pommeau en laiton.
  arme: '<svg viewBox="0 0 22 22" aria-label="Coup d\'arme"><path d="M5 17 16.5 5.5" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/><path d="M16.5 5.5 18 4" stroke="var(--ink)" stroke-width="1.4" stroke-linecap="round"/><path d="M4.2 12.8 9.2 17.8" stroke="var(--brass)" stroke-width="2.4" stroke-linecap="round"/><circle cx="3.9" cy="18.1" r="1.8" fill="var(--brass)"/></svg>',
  // Paradoxe (fait maison, 02/12/2026) : l'entité sera renvoyée en symétrie au début du tour de l'invocation.
  par: '<svg viewBox="0 0 22 22" aria-label="Paradoxe"><path d="M11 2v18" stroke="var(--violet)" stroke-width="1.8" stroke-dasharray="2.5 2"/><path d="M8 6 3 11l5 5M14 6l5 5-5 5" fill="none" stroke="var(--violet)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  et: '<svg viewBox="0 0 22 22" aria-label="Espace-temps"><circle cx="11" cy="11" r="8.5" fill="none" stroke="var(--violet)" stroke-width="2.2"/><path d="M11 6v5l3.5 2.5" fill="none" stroke="var(--violet)" stroke-width="2.2" stroke-linecap="round"/></svg>',
};

// carte (optionnelle, 02/12/2026) : liste des cases de la carte. Le plateau couvre alors toute la carte, les cases hors
// de la carte sont masquées et, en vue Dofus, la carte remplit le cadre (page Mécaniques complexes).
export function creerPlateau(conteneur, { entites = ['X', 'M'], carte = null } = {}) {
  conteneur.innerHTML = `<div class="plateau-haut">
      <div class="bascule petite" role="group" aria-label="Vue du plateau"><button data-vue="iso">Vue Dofus</button><button data-vue="plate">Vue plate</button></div>
      <div class="legende">
        <span><i class="pastille" style="background:var(--x)"></i>X le Xélor</span>
        ${entites.includes('M') ? '<span><i class="pastille" style="background:var(--m)"></i>M le monstre</span>' : ''}
        ${entites.includes('K') ? '<span><i class="pastille" style="background:var(--c)"></i>C le Cadran</span>' : ''}
        <span><i class="anneau"></i>Téléfrag</span>
        <span><i class="fantome"></i>Position précédente</span>
      </div>
    </div>
    <div class="arene"><div class="couche"><div class="cases"></div>
      <svg class="fleches" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="pointe-${entites.join('')}" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="var(--violet)"/></marker></defs><g></g></svg>
      ${entites.map((e) => `<div class="pion prec pion-${e}" data-prec="${e}"><div class="disque">${NOMS[e]}</div></div>`).join('')}
      ${entites.map((e) => `<div class="pion pion-${e}" data-e="${e}"><div class="disque">${NOMS[e]}<span class="etats"></span></div></div>`).join('')}
    </div></div>`;
  const arene = conteneur.querySelector('.arene'), couche = conteneur.querySelector('.couche'), cases = conteneur.querySelector('.cases');
  const svg = conteneur.querySelector('svg.fleches'), fleches = svg.querySelector('g');
  const pions = Object.fromEntries(entites.map((e) => [e, conteneur.querySelector(`[data-e="${e}"]`)]));
  const precs = Object.fromEntries(entites.map((e) => [e, conteneur.querySelector(`[data-prec="${e}"]`)]));
  const pointe = `pointe-${entites.join('')}`;
  let iso = lire('vue', 'iso') !== 'plate';
  let B = { x0: -2, y0: -1, nc: 5, nr: 3 };
  let dernier = null;
  const surCarte = carte && new Set(carte.map((p) => p.join(',')));

  function dimensionner() {
    arene.classList.toggle('iso', iso);
    const { nc, nr } = B;
    couche.style.left = ''; couche.style.top = '';
    if (iso && carte) {
      // Cases de côté 1 ; vue Dofus : rotation de 45° puis hauteur divisée par 2. On cadre sur la carte elle-même.
      const r2 = Math.SQRT2, ecran = carte.map(([x, y]) => { const dx = x - B.x0 + 0.5 - nc / 2, dy = y - B.y0 + 0.5 - nr / 2; return [(dx - dy) / r2, (dx + dy) / (2 * r2)]; });
      const sx = ecran.map((e) => e[0]), sy = ecran.map((e) => e[1]);
      const x0 = Math.min(...sx) - 1 / r2, x1 = Math.max(...sx) + 1 / r2, y0 = Math.min(...sy) - 0.5 / r2, y1 = Math.max(...sy) + 0.5 / r2;
      const W = x1 - x0, H = y1 - y0;
      arene.style.aspectRatio = `${W} / ${H}`;
      couche.style.width = `${(nc / W) * 100}%`; couche.style.height = `${(nr / H) * 100}%`;
      couche.style.left = `${50 - (((x0 + x1) / 2) / W) * 100}%`; couche.style.top = `${50 - (((y0 + y1) / 2) / H) * 100}%`;
    } else if (iso) { const k = Math.SQRT2 / (nc + nr); arene.style.aspectRatio = '2 / 1'; couche.style.width = `${nc * k * 100}%`; couche.style.height = `${nr * k * 200}%`; }
    else { arene.style.aspectRatio = `${nc} / ${nr}`; couche.style.width = '100%'; couche.style.height = '100%'; }
    conteneur.querySelectorAll('[data-vue]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.vue === 'iso') === iso)));
  }
  conteneur.querySelectorAll('[data-vue]').forEach((b) => b.addEventListener('click', () => { iso = b.dataset.vue === 'iso'; garder('vue', iso ? 'iso' : 'plate'); dimensionner(); }));

  // Cadre le plateau sur toutes les cases utiles d'un combo (au moins 5 × 3, une case de marge).
  function cadrer(liste) {
    if (carte) liste = carte;
    const xs = liste.map((p) => p[0]), ys = liste.map((p) => p[1]), m = carte ? 0 : 1;
    let x0 = Math.min(...xs) - m, x1 = Math.max(...xs) + m, y0 = Math.min(...ys) - m, y1 = Math.max(...ys) + m;
    while (x1 - x0 + 1 < 5) { x0--; if (x1 - x0 + 1 < 5) x1++; }
    while (y1 - y0 + 1 < 3) { y0--; if (y1 - y0 + 1 < 3) y1++; }
    B = { x0, y0, nc: x1 - x0 + 1, nr: y1 - y0 + 1 };
    cases.style.gridTemplateColumns = `repeat(${B.nc},1fr)`; cases.style.gridTemplateRows = `repeat(${B.nr},1fr)`;
    cases.innerHTML = Array.from({ length: B.nc * B.nr }, () => '<div class="case"></div>').join('');
    cases.classList.toggle('sur-carte', !!carte); arene.classList.toggle('sur-carte', !!carte);
    svg.setAttribute('viewBox', `0 0 ${B.nc * 100} ${B.nr * 100}`);
    for (const el of [...Object.values(pions), ...Object.values(precs)]) { el.style.width = `${100 / B.nc}%`; el.style.height = `${100 / B.nr}%`; }
    dimensionner();
  }
  const col = (p) => p[0] - B.x0, lig = (p) => p[1] - B.y0;
  const placer = (el, p) => { el.style.transform = `translate(${col(p) * 100}%,${lig(p) * 100}%)`; };
  const idx = (p) => (col(p) >= 0 && col(p) < B.nc && lig(p) >= 0 && lig(p) < B.nr ? lig(p) * B.nc + col(p) : -1);
  const fleche = (a, b) => {
    const xa = col(a) * 100 + 50, ya = lig(a) * 100 + 50, xb = col(b) * 100 + 50, yb = lig(b) * 100 + 50;
    const dx = xb - xa, dy = yb - ya, L = Math.hypot(dx, dy) || 1, nx = dy / L, ny = -dx / L, h = Math.min(80, 18 + L * 0.25);
    const mx = (xa + xb) / 2, my = (ya + yb) / 2, r = 30, ux = dx / L, uy = dy / L;
    return `<path d="M${xa + ux * r + nx * 14},${ya + uy * r + ny * 14} Q${mx + nx * h},${my + ny * h} ${xb - ux * r + nx * 14},${yb - uy * r + ny * 14}" fill="none" stroke="var(--violet)" stroke-width="3" marker-end="url(#${pointe})" vector-effect="non-scaling-stroke"/>`;
  };

  // etat : { pos, prec, tf, sab, aig, et, pieges, visee, zone, mouvements, glyphe, premonition, origine, explose,
  //          marques: { entité: [icônes] }, obstacles }
  function afficher(etat) {
    dernier = etat;
    const occupees = new Set(Object.values(etat.pos).filter(Boolean).map((p) => p.join(',')));
    for (const e of entites) {
      const p = etat.pos[e], pion = pions[e];
      pion.classList.toggle('absent', !p);
      if (p) placer(pion, p);
      pion.classList.toggle('tf', (etat.tf || []).includes(e));
      const pr = etat.prec && etat.prec[e];
      const montrer = pr && !occupees.has(pr.join(','));
      precs[e].classList.toggle('absent', !montrer);
      if (montrer) placer(precs[e], pr);
      const st = [];
      if (e === 'M') { if (etat.arme) st.push(ICONES.arme); if (etat.sab !== null && etat.sab !== undefined) st.push(ICONES.sab); if (etat.aig) st.push(ICONES.aig); if (etat.et) st.push(ICONES.et); }
      for (const n of etat.marques?.[e] || []) st.push(ICONES[n]);
      pion.querySelector('.etats').innerHTML = st.join('');
      pion.classList.remove('explose');
      if (e === 'M' && etat.explose) { void pion.offsetWidth; pion.classList.add('explose'); }
    }
    const cs = cases.children;
    for (let k = 0; k < cs.length; k++) cs[k].className = surCarte && !surCarte.has(`${B.x0 + (k % B.nc)},${B.y0 + Math.floor(k / B.nc)}`) ? 'case hors' : 'case';
    const marquer = (liste, cls) => (liste || []).forEach((p) => { const i = idx(p); if (i >= 0) cs[i].classList.add(cls); });
    marquer(etat.glyphe, 'glyphe');
    marquer(etat.obstacles, 'obstacle');
    marquer(etat.pieges, 'piege');
    marquer(etat.zone, 'zone');
    marquer(etat.visee ? [etat.visee] : [], etat.arme ? 'visee-arme' : 'visee');
    marquer(etat.premonition ? [etat.premonition] : [], 'premonition');
    marquer(etat.origine ? [etat.origine] : [], 'origine');
    fleches.innerHTML = (etat.mouvements || []).map((m) => fleche(m.de, m.vers)).join('');
  }
  dimensionner();
  return { cadrer, afficher, rafraichir: () => dernier && afficher(dernier) };
}
