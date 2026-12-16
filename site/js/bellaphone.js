// Page « Bellaphone » (16/12/2026) : les stuffs Bellaphone par tranche de niveau (site/data/bellaphone.json, écrit par
// build/construire_bellaphone.mjs). Aucune donnée de sort du Bellaphone : seulement l'équipement.
import { $, nf, echap, entete, lire, garder, charger, spriteObjet, activerInfobulles } from './commun.js';

// Logo fait maison : une cloche et ses ondes (la marque change avec la classe).
const LOGO_BELLA = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="var(--brass)" stroke-width="2.4"/>
<path d="M20 9c-5.5 0-7.4 4.8-7.7 9.9-.3 4.8-1.6 7-3.5 9h22.4c-1.9-2-3.2-4.2-3.5-9-.3-5.1-2.2-9.9-7.7-9.9z" fill="var(--ivoire)" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M8.6 27.9h22.8" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/><circle cx="20" cy="30.6" r="2.2" fill="var(--violet)"/></svg>`;
entete('bellaphone.html', { logo: LOGO_BELLA, sous: 'côté Bellaphone' });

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
  $('personnages').innerHTML = D.personnages.map((p) => `<button data-perso="${p.id}"><b>${echap(p.nom)}</b><span class="s">${echap(p.role)}</span></button>`).join('');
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
  $('tranches').innerHTML = P.tranches.map((t) => `<button data-tranche="${t.tranche}" aria-pressed="${t.tranche === tranche}">${t.tranche}<span class="s">${VOIE[t.voie]}</span></button>`).join('');
  $('tranches').querySelectorAll('[data-tranche]').forEach((b) => b.addEventListener('click', () => { tranche = +b.dataset.tranche; cle = null; maj(); }));

  const reco = T.stuffs[T.recommande];
  const variantes = [[T.recommande, `Recommandé · ${reco.pa} PA / ${reco.pm} PM`], ...T.joueur.map((v) => [v.cle, P.id === 'ivoire' ? `Choix du joueur · ${v.titre}` : v.titre])];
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
