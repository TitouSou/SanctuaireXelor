// Page « Bellaphone » (16/12/2026) : les stuffs Bellaphone par tranche de niveau (site/data/bellaphone.json, écrit par
// build/construire_bellaphone.mjs). Aucune donnée de sort du Bellaphone : seulement l'équipement.
import { $, nf, echap, entete, lire, garder, charger, spriteObjet, activerInfobulles } from './commun.js';

// Logo (16/12/2026, choix du joueur) : le symbole officiel de la classe, chargé depuis DofusDB (champ img de /breeds/21) comme
// les sprites des objets, jamais copié dans le dépôt. S'il ne se charge pas : une tête de dragon faite maison à la place.
const SYMBOLE_BELLA = 'https://api.dofusdb.fr/img/breeds/symbol_21.png';
const DRAGON_MAISON = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="var(--brass)" stroke-width="2.4"/>
<g stroke="var(--ebene)" stroke-linejoin="round" stroke-linecap="round">
<path d="M17 14.6C14 11 11 9.4 6.8 9.8c3.2 1.4 5.6 3.6 7.2 6.8zM15.2 18.2c-3-1.4-5.6-1.6-8.6-.4 3 .4 5.2 1.6 7 3.4z" fill="var(--ivoire)" stroke-width="1.1"/>
<path d="m12.6 23.4-3.6.9 3.4 1.6m-.2 1.4-3.3 1.3 3.3 1.2" fill="var(--violet)" stroke-width="1"/>
<path d="M11 33c0-7 1-13 3-16 2-4.6 7-6.4 11-4.5l2 1.5c3 1 6 2.5 7.6 4.2.8.8.6 2.4-.6 2.8l-8.5 1.6 6.1 2c-1 2-3.2 3-5.6 3.2-3 .4-5.4.6-7 1.6-1.4 1-1.8 2.2-2 3.6z" fill="var(--brass)" stroke-width="1.5"/>
<path d="m30.3 21.4.8 1.8.8-2.1z" fill="var(--ivoire)" stroke-width=".7"/>
<path d="M21.8 15.3l5.8.4" fill="none" stroke-width="1.4"/>
<path d="M22.6 16.5 27 16.9c-1 1.4-3 1.5-4.4-.4z" fill="var(--ivoire)" stroke-width=".8"/>
<path d="M32.2 18.3c.5-.2.9 0 1.1.4M20.2 24.6c1.5-.3 2.8-.2 4 .4" fill="none" stroke-width="1"/></g>
<ellipse cx="25" cy="17.1" rx=".45" ry=".95" fill="var(--ebene)"/></svg>`;
const LOGO_BELLA = `<img class="logo-classe" src="${SYMBOLE_BELLA}" alt="" width="38" height="38" decoding="async">`;
entete('bellaphone.html', { logo: LOGO_BELLA, sous: 'côté Bellaphone' });
document.querySelector('img.logo-classe')?.addEventListener('error', (e) => { e.target.outerHTML = DRAGON_MAISON; });
// Le symbole du héros (même image), posé après l'écoute de l'erreur : remplacé par le dragon fait maison s'il ne se charge pas.
const symboleHeros = document.getElementById('symboleHeros');
if (symboleHeros) {
  symboleHeros.addEventListener('error', () => { symboleHeros.outerHTML = DRAGON_MAISON; });
  symboleHeros.src = SYMBOLE_BELLA;
}

// Les six lignées draconiques (noms des Bellauras, DofusDB) : un œuf de dragon fait maison par lignée, celle du Bellaphone choisi en avant.
const LIGNEES = [['ebene', 'Ébène'], ['ivoire', 'Ivoire'], ['pourpre', 'Pourpre'], ['ocre', 'Ocre'], ['turquoise', 'Turquoise'], ['emeraude', 'Émeraude']];
const oeuf = (l) => `<svg viewBox="0 0 24 30" class="oeuf"><path d="M12 1.5C6.6 1.5 2.5 11 2.5 18a9.5 9.5 0 0 0 19 0C21.5 11 17.4 1.5 12 1.5z" fill="var(--l-${l})" stroke="var(--ink)" stroke-opacity=".35" stroke-width="1.2"/><path d="M8 9.5c.8-2 2-3.4 3.2-4" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/></svg>`;

const SLOT = { coiffe: 'Coiffe', amulette: 'Amulette', anneau1: 'Anneau', anneau2: 'Anneau', ceinture: 'Ceinture', bottes: 'Bottes', cape: 'Cape',
  arme: 'Arme', bouclier: 'Bouclier', familier: 'Familier / monture', dofus1: 'Dofus / trophée', dofus2: 'Dofus / trophée', dofus3: 'Dofus / trophée',
  dofus4: 'Dofus / trophée', dofus5: 'Dofus / trophée', dofus6: 'Dofus / trophée' };
const VOIE = { air: 'Air', terre: 'Terre', feu: 'Feu', eau: 'Eau' };
const CARAC = { air: 'Agilité', terre: 'Force', feu: 'Intelligence', eau: 'Chance' };
const NOM_POINTS = { agi: 'Agilité', fo: 'Force', int: 'Intelligence', cha: 'Chance', vit: 'Vitalité' };
const RES = [['T', 'Terre'], ['F', 'Feu'], ['E', 'Eau'], ['A', 'Air'], ['N', 'Neutre']];
const pctSigne = (x) => `${x > 0 ? '+' : x < 0 ? '−' : ''}${Math.abs(Math.round(x * 100))} %`;

const params = new URLSearchParams(location.search);
let D, perso = params.get('b') || lire('bella.perso', 'ivoire'), tranche = +(params.get('t') || lire('bella.tranche', 50)), cle = params.get('s');

async function init() {
  D = await charger('data/bellaphone.json');
  activerInfobulles(D.objets);
  if (!D.personnages.some((p) => p.id === perso)) perso = 'ivoire';
  $('personnages').innerHTML = D.personnages.map((p) => `<button data-perso="${p.id}">${oeuf(p.id)}<span><b>${echap(p.nom)}</b><span class="s">${echap(p.role)}</span></span></button>`).join('');
  $('personnages').querySelectorAll('[data-perso]').forEach((b) => b.addEventListener('click', () => { perso = b.dataset.perso; cle = null; maj(); }));
  maj();
}

function maj() {
  const P = D.personnages.find((p) => p.id === perso);
  if (!P.tranches.some((t) => t.tranche === tranche)) tranche = P.tranches[0].tranche;
  const T = P.tranches.find((t) => t.tranche === tranche);
  if (!cle || !T.stuffs[cle]) cle = T.recommande;
  garder('bella.perso', perso); garder('bella.tranche', tranche);
  const url = new URL(location.href); url.searchParams.set('b', perso); url.searchParams.set('t', tranche);
  if (cle !== T.recommande) url.searchParams.set('s', cle); else url.searchParams.delete('s');
  history.replaceState(null, '', url);

  $('personnages').querySelectorAll('[data-perso]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.perso === perso)));
  $('role').textContent = `${P.qui} · ${P.role}.`;
  document.documentElement.dataset.lignee = P.id;
  $('lignees').innerHTML = LIGNEES.map(([l, n]) => `<span class="${l === P.id ? 'actif' : ''}" title="${n}">${oeuf(l)}</span>`).join('');
  $('ligneeLegende').textContent = `Lignée ${P.nom}`;
  $('tranches').innerHTML = P.tranches.map((t) => `<button data-tranche="${t.tranche}" aria-pressed="${t.tranche === tranche}">${t.tranche}<span class="s">${VOIE[t.voie]}</span></button>`).join('');
  $('tranches').querySelectorAll('[data-tranche]').forEach((b) => b.addEventListener('click', () => { tranche = +b.dataset.tranche; cle = null; maj(); }));

  const reco = T.stuffs[T.recommande];
  const variantes = [[T.recommande, `Recommandé · ${reco.pa} PA / ${reco.pm} PM`], ...T.joueur.map((v) => [v.cle, v.titre])];
  if (!variantes.some(([k]) => k === cle)) variantes.push([cle, `Autre objectif · ${T.stuffs[cle].pa} PA / ${T.stuffs[cle].pm} PM`]);
  $('variantes').innerHTML = variantes.map(([k, t]) => `<button data-cle="${echap(k)}" aria-pressed="${k === cle}">${echap(t)}</button>`).join('');
  $('variantes').querySelectorAll('[data-cle]').forEach((b) => b.addEventListener('click', () => { cle = b.dataset.cle; maj(); }));

  const st = T.stuffs[cle];
  document.title = `Bellaphone ${P.nom} · tranche ${T.tranche} · Sanctuaire Xélor`;
  $('titre').textContent = `${P.nom} · tranche ${T.tranche} · voie ${VOIE[T.voie]}`;
  const verifie = T.statut === 'verifie' && cle === T.recommande;
  $('statut').innerHTML = `<span class="statut ${verifie ? 'verifie' : 'simule'}">${verifie ? 'testé en jeu' : 'simulé'}</span>`;

  const notes = [];
  notes.push(`<p>Objets jusqu'au niveau ${T.objetsMax}. Ce stuff se porte <b>dès le niveau ${st.niveau}</b> (son objet le plus haut).</p>`);
  if (st.note) notes.push(`<p>${echap(st.note)}</p>`);
  if (T.note && cle === T.recommande) notes.push(`<p>${echap(T.note)}</p>`);
  if (cle !== T.recommande) {
    const e = Math.exp(st.score - reco.score) - 1;
    if (Number.isFinite(e) && P.id === 'ivoire' && !st.note?.includes('02/12')) notes.push(`<p class="muted" style="font-size:13.5px">Par rapport au stuff recommandé : ${pctSigne(e)} au score (en équivalent PV effectifs), ${st.pv - reco.pv >= 0 ? '+' : '−'}${nf(Math.abs(st.pv - reco.pv))} PV.</p>`);
  }
  // Lien Dofusbook (21/12/2026) : le stuff s'ouvre en brouillon, Bellaphone au niveau du stuff, mêmes points et parchemins.
  $('dofusbook').innerHTML = st.dofusbook ? `<a class="btn" href="${echap(st.dofusbook)}" target="_blank" rel="noopener" style="text-decoration:none">Ouvrir dans Dofusbook ↗</a>` : '';
  if (st.dofusbook) notes.push(`<p class="muted" style="font-size:13.5px">Le bouton « Ouvrir dans Dofusbook » ouvre ce stuff en brouillon : Bellaphone niveau ${st.niveau}, jets max, mêmes points et parchemins${Object.values(st.objets).some((n) => /forgemag|exo/.test(n)) ? ', objets forgemagés compris' : ''}. Dofusbook ne compte pas la Bellaura.</p>`);
  $('note').innerHTML = notes.join(''); $('note').hidden = false;

  const moyRes = st.resPct.reduce((a, b) => a + b, 0) / 5;
  const k = (t, v, s = '') => `<div class="cle"><div class="k">${t}</div><div class="v">${v}</div>${s ? `<div class="s">${s}</div>` : ''}</div>`;
  $('cles').innerHTML = [
    k('PA / PM', `${st.pa} / ${st.pm}`),
    k('Points de vie', nf(st.pv), `${nf(st.pvEffectifs)} PV effectifs`),
    k('Résistances', `${Math.round(moyRes)} %`, P.bellaura ? `moyenne · +${P.bellaura} % avec la Bellaura` : 'moyenne des cinq'),
    k('Tacle / fuite', `${st.tacle} / ${st.fuite}`),
    k(CARAC[T.voie], nf(st.frappe.caracteristique), `Puissance ${nf(st.frappe.puissance)}`),
    k('Frappe', nf(st.frappe.sortFictifMoyen), 'sort fictif, repère'),
  ].join('');

  const carte = (slot) => {
    const n = st.objets[slot], o = D.objets[n];
    if (!n) return '';
    return `<article class="objet">
      <div class="objet-tete"><span class="slot">${SLOT[slot]}</span><span class="muted num">niv. ${o ? o.niveau : '?'}</span></div>
      <div class="objet-corps"${o ? ` data-objet="${echap(n)}" tabindex="0"` : ''}>${spriteObjet(o && o.img, 56)}<div class="objet-texte">
      <a class="objet-nom" href="https://dofusdb.fr/fr/database/item/${o ? o.id : ''}" target="_blank" rel="noopener">${echap(n)}</a>
      <span class="muted" style="font-size:12.5px">${o ? echap(o.type) : ''}${o && o.panoplie ? ` · <span class="tag-pano">${echap(o.panoplie.replace(/^Panoplie (de la |de l'|des |du |de |d')?/, ''))}</span>` : ''}</span>
      </div></div>
      ${o ? `<details class="effets"><summary>Effets au jet max</summary><ul>${o.effets.map((e) => `<li class="${e.startsWith('-') ? 'malus' : ''}">${echap(e)}</li>`).join('')}</ul></details>` : ''}
    </article>`;
  };
  const slots = Object.keys(SLOT).filter((s) => st.objets[s]);
  $('equipement').innerHTML = slots.filter((s) => !s.startsWith('dofus')).map(carte).join('');
  if (!st.objets.familier) $('equipement').insertAdjacentHTML('beforeend', `<article class="objet"><div class="objet-tete"><span class="slot">Familier / monture</span></div><span class="muted">Case vide</span></article>`);
  $('dofus').innerHTML = slots.filter((s) => s.startsWith('dofus')).map(carte).join('');

  const pts = Object.entries(st.points).filter(([, v]) => v).map(([c, v]) => `${v} en ${NOM_POINTS[c] || c}`).join(', ');
  const pill = (e, n, v, suffixe) => `<span><span class="el el-${e}" style="width:18px;height:18px;font-size:9px">${n[0]}</span><span class="${v < 0 ? 'malus' : ''}">${v}${suffixe}</span></span>`;
  $('caracs').innerHTML = [
    `<li><b>Résistances %</b><div class="res-ligne" style="margin-top:4px">${RES.map(([e, n], i) => pill(e, n, st.resPct[i], ' %')).join('')}</div></li>`,
    `<li><b>Résistances fixes</b><div class="res-ligne" style="margin-top:4px">${RES.map(([e, n], i) => pill(e, n, st.resFixes[i], '')).join('')}</div></li>`,
    P.bellaura ? `<li>Avec la <b>Bellaura Ivoire</b> : +${P.bellaura} % de résistance sur les cinq éléments (plafond 50 % dans le calcul).</li>` : '',
    `<li><b>Frappe</b> : ${CARAC[T.voie]} ${nf(st.frappe.caracteristique)}, Puissance ${nf(st.frappe.puissance)}, dommages ${VOIE[T.voie]} ${st.frappe.dommagesElement}, Dommages ${st.frappe.dommages}, critique ${st.frappe.critiquePct} %, dommages critiques ${st.frappe.dommagesCritiques}</li>`,
    `<li><b>Points</b> : ${pts || 'aucun'}${P.id === 'ivoire' ? ' (parchemins en plus)' : ', sans parchemin'}</li>`,
    st.sagesse != null ? `<li><b>Sagesse</b> ${nf(st.sagesse)}</li>` : '',
  ].join('');
  $('panoplies').innerHTML = st.panoplies.length ? st.panoplies.map((p) => {
    const b = D.panoplies[p.nom]?.bonus[p.n] || [];
    return `<div><b>${echap(p.nom)}</b> <span class="muted">(${p.n} objets)</span><div class="muted" style="font-size:13.5px">${b.map(echap).join(' · ') || 'aucun bonus'}</div></div>`;
  }).join('') : '<p class="muted" style="margin:0">Aucune panoplie active.</p>';

  // Échelle PA / PM (Ivoire seulement).
  $('blocGrille').hidden = !T.grille.length;
  if (T.grille.length) {
    const pas = [...new Set(T.grille.map((g) => g.pa))], pms = [3, 4, 5, 6];
    let h = `<span></span>${pms.map((m) => `<span class="tete">${m} PM</span>`).join('')}`;
    for (const a of pas) {
      h += `<span class="tete">${a} PA</span>`;
      for (const m of pms) {
        const g = T.grille.find((x) => x.pa === a && x.pm === m);
        h += g ? `<button data-cle="${echap(g.stuff)}" class="${g.stuff === T.recommande ? 'reco' : ''}" aria-pressed="${g.stuff === cle}" title="Au moins ${a} PA et ${m} PM : stuff à ${T.stuffs[g.stuff].pa} / ${T.stuffs[g.stuff].pm}, ${nf(T.stuffs[g.stuff].pv)} PV">${g.stuff === T.recommande ? 'conseillé' : pctSigne(g.cout)}</button>` : '<span class="vide"></span>';
      }
    }
    $('grille').innerHTML = h;
    $('grille').querySelectorAll('[data-cle]').forEach((b) => b.addEventListener('click', () => { cle = b.dataset.cle; maj(); }));
  }
  $('regles').innerHTML = P.regles.map((r) => `<li>${echap(r)}</li>`).join('');
}

init().catch((e) => { $('titre').textContent = e.message; });
