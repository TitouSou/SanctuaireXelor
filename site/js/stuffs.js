// Page « Stuffs » : le stuff Offensif ou Équilibré de chaque voie, objet par objet.
import { $, nf, echap, entete, lire, garder, charger, statutHTML, pastillesElements, spriteObjet, activerInfobulles,
  versionSako, dossierVoies, basculeSako, VERSIONS_SAKO, texteSako, aSansSako, niveauChoisi, versionDonnees, basculeNiveau, basculeExo, exoChoisi, EXOS, NOM_PROFIL, gainExo, reglerAdresse, boutonDofusbook, noteDofusbook } from './commun.js';

entete('stuffs.html');
const SLOT = { coiffe: 'Coiffe', amulette: 'Amulette', anneau1: 'Anneau', anneau2: 'Anneau', ceinture: 'Ceinture', bottes: 'Bottes', cape: 'Cape',
  arme: 'Arme', bouclier: 'Bouclier', familier: 'Familier / monture', prysmaradite: 'Prysmaradite', dofus1: 'Dofus / trophée', dofus2: 'Dofus / trophée', dofus3: 'Dofus / trophée',
  dofus4: 'Dofus / trophée', dofus5: 'Dofus / trophée', dofus6: 'Dofus / trophée' };
const CARAC = { fo: 'Force', int: 'Intelligence', cha: 'Chance', agi: 'Agilité' };
const TEXTE_PROFIL = {
  offensif: 'Le plus de dégâts possible sur les combos de la voie, sans contrainte de vie.',
  offensifArme: 'Variante de l\'Offensif qui frappe aussi avec son arme : le plus de dégâts possible, coup d\'arme compris, avec ses propres combos. Le monstre est au corps à corps.',
  equilibre: 'Au moins 3 500 PV (repère : 4 500), aucune résistance % négative et au moins 20 % de résistance moyenne sur les cinq éléments, en perdant le moins de dégâts possible.',
  equilibre200: 'Au moins 4 000 PV, aucune résistance % négative et au moins 30 % de résistance moyenne sur les cinq éléments, en perdant le moins de dégâts possible.',
};
const NOMS_RES = [['terre', 'Terre'], ['feu', 'Feu'], ['eau', 'Eau'], ['air', 'Air'], ['neutre', 'Neutre']];
const pct = (x) => `${x.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} %`;
const FAMILLES = [['bi', 'Bi-éléments'], ['mono', 'Mono'], ['multi', 'Multi']];

// Objets qui diffèrent de l'autre stuff : { emplacement: objet de l'autre stuff en face }. Les deux anneaux et les six
// Dofus / trophées sont interchangeables (26/11/2026, remarque du joueur) : un objet porté par les deux stuffs dans
// d'autres emplacements du même groupe n'est pas un changement. Les objets propres à chaque stuff sont mis en face
// dans l'ordre des emplacements.
const GROUPES = [['anneau1', 'anneau2'], ['dofus1', 'dofus2', 'dofus3', 'dofus4', 'dofus5', 'dofus6']];
function differences(a, b) {
  const res = {};
  for (const g of [...GROUPES, ...Object.keys(a).filter((k) => !GROUPES.flat().includes(k)).map((k) => [k])]) {
    const restants = g.map((s) => b[s]).filter(Boolean), seuls = [];
    for (const s of g) {
      if (!a[s]) continue;
      const i = restants.indexOf(a[s]);
      if (i >= 0) restants.splice(i, 1); else seuls.push(s);
    }
    seuls.forEach((s, j) => { res[s] = restants[j] || '—'; });
  }
  return res;
}

const params = new URLSearchParams(location.search);
let IDX, OBJ, DB = {}, V, voie = params.get('v') || lire('voie', 'terre-feu'), voulu = params.get('p') || lire('stuff', 'offensif'), profil = 'offensif', sako = versionSako(), niveau = niveauChoisi();
const cache = new Map();
const chargerVoie = async (v, k) => { const c = `${k}/${v}`; if (!cache.has(c)) cache.set(c, await charger(`${dossierVoies(k)}/${v}.json`)); return cache.get(c); };

async function init() {
  [IDX, OBJ, DB] = await Promise.all([charger('data/index.json'), charger('data/objets.json'), charger('data/dofusbook.json').catch(() => ({}))]);
  activerInfobulles(OBJ.objets);
  if (!IDX.voies.some((v) => v.id === voie)) voie = 'terre-feu';
  if (!NOM_PROFIL[voulu]) voulu = 'offensif';
  // Niveau 199 / 200 (01/12/2026) : chaque niveau a ses stuffs.
  if (!(IDX.voiesNiveau200 || []).length) niveau = 199;
  else { $('blocNiveau').style.display = 'flex'; basculeNiveau($('niveau'), niveau, (n) => { niveau = n; maj(); }); }
  $('voies').innerHTML = FAMILLES.map(([f, nom]) => `<div class="groupe-voies"><span class="muted">${nom}</span><div class="bascule petite" role="group" aria-label="Voies ${nom}">${
    IDX.voies.filter((v) => v.famille === f).map((v) => `<button data-voie="${v.id}">${pastillesElements(v.elements)} ${echap(v.nom)}</button>`).join('')}</div></div>`).join('');
  $('voies').querySelectorAll('[data-voie]').forEach((b) => b.addEventListener('click', () => { voie = b.dataset.voie; maj(); }));
  document.querySelectorAll('[data-profil]').forEach((b) => b.addEventListener('click', () => { voulu = b.dataset.profil; maj(); }));
  await maj();
}

async function maj() {
  garder('voie', voie); garder('stuff', voulu);
  // Version sans Sakochère : Terre-Feu seulement (29/11/2026), au niveau 199. `sako` garde le choix du visiteur ; `k` est la
  // version affichée (niveau 200 : « 200 », « 200-pa », « 200-pm » ou « 200-papm » selon les exos, 28/12/2026).
  const n200 = niveau === 200 && (IDX.voiesNiveau200 || []).includes(voie), sakoVisible = !n200 && aSansSako(voie), exo = n200 ? exoChoisi() : 'aucun';
  basculeExo($('exo'), n200, () => maj()); $('texteExo').hidden = !n200;
  const k = versionDonnees(voie, n200 ? 200 : 199, sako);
  // La variante « Offensif cac » n'existe pas partout : ailleurs, l'Offensif s'affiche et le choix est gardé.
  V = await chargerVoie(voie, k);
  profil = V.stuffs[voulu] ? voulu : 'offensif';
  basculeSako($('sako'), sako, (v) => { sako = v; maj(); }, voie);
  $('texteSako').style.display = sakoVisible ? 'flex' : 'none';
  $('surTitre').textContent = `Niveau ${n200 ? 200 : 199} · jets max · parchemins 100`;
  document.querySelectorAll('[data-regle]').forEach((x) => { x.hidden = x.dataset.regle !== (n200 ? '200' : '199'); });
  const url = new URL(location.href); url.searchParams.set('v', voie); url.searchParams.set('p', profil);
  if (sakoVisible) url.searchParams.set('k', sako); else url.searchParams.delete('k');
  reglerAdresse(url, n200 ? 200 : 199);
  history.replaceState(null, '', url);
  // Pas d'étiquette « 5 PM » sur les boutons des voies (01/12/2026, choix du joueur : elle décalait les boutons) ; un stuff
  // à 5 PM est signalé dans ses chiffres clés (PA / PM).
  $('voies').querySelectorAll('[data-voie]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.voie === voie)));
  document.querySelectorAll('[data-profil]').forEach((b) => { b.hidden = !V.stuffs[b.dataset.profil]; b.setAttribute('aria-pressed', String(b.dataset.profil === profil)); });
  $('profilTexte').textContent = (n200 && TEXTE_PROFIL[`${profil}200`]) || TEXTE_PROFIL[profil];
  const sansExo = exo === 'aucun' ? null : (await chargerVoie(voie, '200')).stuffs[profil] || null;
  const autreVersion = sakoVisible ? await chargerVoie(voie, k === 'avec' ? 'sans' : 'avec').catch(() => null) : null;
  const info = IDX.voies.find((v) => v.id === voie), st = V.stuffs[profil], cleAutre = profil === 'offensif' ? 'equilibre' : 'offensif', autre = V.stuffs[cleAutre];
  document.title = `Stuff ${NOM_PROFIL[profil]} ${info.nom} · Sanctuaire Xélor`;
  $('titre').textContent = `${info.nom} · ${NOM_PROFIL[profil]}${n200 ? ` · niveau 200, ${EXOS[exo]}` : sakoVisible ? ` · ${texteSako(k)}` : ''}`;
  $('elements').innerHTML = pastillesElements(V.elements);
  $('statut').innerHTML = statutHTML(V.statut);
  $('lienCombos').href = `voie.html?v=${voie}${n200 ? `&n=200&x=${exo}` : `&n=199${sakoVisible ? `&k=${k}` : ''}`}`;
  $('lienCombos').onclick = () => garder('stuff', profil);
  // Lien d'import Dofusbook (01/12/2026).
  const lienDB = DB[k]?.[voie]?.[profil];
  $('lienDofusbook').innerHTML = boutonDofusbook(lienDB);
  $('noteDofusbook').textContent = noteDofusbook(lienDB);
  const s = st.stats, rp = st.resistancesPct, rpA = autre.resistancesPct;
  const cle = (k, v, sous = '') => `<div class="cle"><div class="k">${k}</div><div class="v">${v}</div>${sous ? `<div class="s">${sous}</div>` : ''}</div>`;
  $('cles').innerHTML = [
    cle('Dégâts moyens', nf(st.score), sansExo ? `${gainExo(st.score, sansExo.score)} avec ${EXOS[exo].replace('exos', 'les exos').replace(/^exo /, 'l\'exo ')}` : 'moyenne des 4 combos'),
    cle('Points de vie', nf(st.pv)),
    cle('PA / PM', `${st.pa} / ${st.pm}`, st.pm === 5 ? '<b class="tag-5pm">stuff à 5 PM</b> · Ocre : +1 PA' : 'Ocre : +1 PA en début de tour'),
    cle('Portée', `${st.po >= 0 ? '+' : ''}${st.po}`),
    rp ? cle('Résistances', pct(rp.moyenne), `moyenne des cinq · min ${pct(rp.min)}`) : '',
    cle('Critique', `${s.crit} %`, `${s.doCrit} Do crit`),
    cle('Puissance', nf(s.pui), `+${s.sorts} % aux sorts`),
  ].join('');
  const ecart = st.score - autre.score, ecartPV = st.pv - autre.pv;
  const remplace = differences(st.objets, autre.objets), diff = Object.keys(remplace);
  const nomAutre = NOM_PROFIL[cleAutre];
  const memesPoints = Object.keys(CARAC).every((k) => (st.points[k] || 0) === (autre.points[k] || 0));
  // Stuff à 5 PM (règle du joueur, 24/11/2026) : retenu seulement s'il fait au moins +5 % par rapport au meilleur à 6 PM.
  // Niveau 200 (29/12/2026) : Équilibré seulement, à partir de +10 % ; le score du meilleur 6 PM est dans le stuff.
  // Version sans Sakochère : son bilan 5 PM / 6 PM est dans stuffsSansSako (stuffsTurquoise y est celui des stuffs avec).
  const t = n200 ? st : (k === 'sans' ? V.stuffsSansSako : V.stuffsTurquoise)?.[profil];
  const cinqPM = st.pm === 5 ? `<p><b>Stuff à 5 PM</b> : il fait ${nf(st.score)} de dégâts moyens contre ${t?.score6 ? `${nf(t.score6)} pour le meilleur stuff ${NOM_PROFIL[profil]} à 6 PM${sakoVisible ? ` ${texteSako(k)}` : ''} (+${((st.score / t.score6 - 1) * 100).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} %)` : 'le meilleur stuff à 6 PM'}, au-delà du seuil de +${n200 ? 10 : 5} % : il est donc retenu. Les combos n'utilisent que 3 PM ; il en reste 2 pour se placer, au lieu de 3.</p>` : '';
  // Comparaison avec l'autre version des stuffs (avec / sans Sakochère, 28/11/2026), même profil.
  const stV = autreVersion?.stuffs[profil];
  const diffV = stV ? Object.keys(differences(st.objets, stV.objets)) : [];
  const nomV = texteSako(k === 'avec' ? 'sans' : 'avec');
  const versionTxt = !stV ? '' : !diffV.length && Object.keys(CARAC).every((k) => (st.points[k] || 0) === (stV.points[k] || 0))
    ? `<p><b>Ce stuff ne porte pas la Sakochère</b> : il est le même avec et sans Sakochère.</p>`
    : `<p><b>Par rapport au stuff ${NOM_PROFIL[profil]} ${nomV}</b> : ${st.score - stV.score >= 0 ? '+' : ''}${nf(st.score - stV.score)} dégâts moyens (${st.score >= stV.score ? '+' : ''}${((st.score / stV.score - 1) * 100).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} %), ${st.pv - stV.pv >= 0 ? '+' : ''}${nf(st.pv - stV.pv)} PV, ${st.pm} PM contre ${stV.pm}, ${diffV.length} emplacement${diffV.length > 1 ? 's' : ''} différent${diffV.length > 1 ? 's' : ''} (familier : ${echap(st.objets.familier || '—')}, contre ${echap(stV.objets.familier || '—')}).</p>`;
  // Ce que l'exo change par rapport au stuff sans exo (28/12/2026).
  const nbExo = sansExo ? Object.keys(differences(st.objets, sansExo.objets)).length : 0;
  const exoTxt = !sansExo ? '' : `<p><b>Par rapport au stuff ${NOM_PROFIL[profil]} sans exo</b> : ${gainExo(st.score, sansExo.score)} de dégâts moyens, ${st.pv - sansExo.pv >= 0 ? '+' : ''}${nf(st.pv - sansExo.pv)} PV, ${nbExo ? `${nbExo} emplacement${nbExo > 1 ? 's' : ''} différent${nbExo > 1 ? 's' : ''}` : 'mêmes objets'}. ${exo === 'papm' ? 'Les exos sont à mettre' : "L'exo est à mettre"} sur l'équipement de ton choix.</p>`;
  const cacTxt = profil === 'offensifArme' ? `<p><b>Coup d'arme compté</b> : ${echap(st.objets.arme)}, une fois par tour, au corps à corps. Les combos de cette variante sont à elle et restent à tester en jeu.</p>` : '';
  $('comparaison').innerHTML = cacTxt + versionTxt + exoTxt + cinqPM + (!diff.length && memesPoints
    ? `<p><b>Offensif et Équilibré sont identiques pour cette voie</b> : le stuff qui fait le plus de dégâts respecte déjà le profil Équilibré (au moins ${n200 ? '4 000' : '3 500'} PV, aucune résistance % négative et au moins ${n200 ? 30 : 20} % de résistance moyenne sur les cinq éléments).</p>
      <p class="muted" style="font-size:13.5px">Combos avec ce stuff : 13 PA ${nf(st.combos.T1_13)} · 12 PA ${nf(st.combos.T1_12)} · 22 PA ${nf(st.combos.T2_22)} · 23 PA ${nf(st.combos.T2_23)}.</p>`
    : `<p><b>Par rapport à l'${nomAutre}</b> : ${ecart >= 0 ? '+' : ''}${nf(ecart)} dégâts moyens (${ecart >= 0 ? '+' : ''}${((st.score / autre.score - 1) * 100).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} %), ${ecartPV >= 0 ? '+' : ''}${nf(ecartPV)} PV, ${rp && rpA ? `résistance moyenne ${rp.moyenne - rpA.moyenne >= 0 ? '+' : ''}${(Math.round((rp.moyenne - rpA.moyenne) * 10) / 10).toLocaleString('fr-FR')} points, ` : ''}portée ${st.po - autre.po >= 0 ? '+' : ''}${st.po - autre.po}. ${
    diff.length ? `${diff.length} emplacement${diff.length > 1 ? 's' : ''} change${diff.length > 1 ? 'nt' : ''} (marqué${diff.length > 1 ? 's' : ''} ◆ ci-dessous).` : 'Mêmes objets : seule la répartition des points change.'}</p>
    <p class="muted" style="font-size:13.5px">Combos avec ce stuff : 13 PA ${nf(st.combos.T1_13)} · 12 PA ${nf(st.combos.T1_12)} · 22 PA ${nf(st.combos.T2_22)} · 23 PA ${nf(st.combos.T2_23)}.</p>`);
  const carte = (k) => {
    const n = st.objets[k], o = OBJ.objets[n];
    if (!n) return '';
    const change = diff.includes(k);
    return `<article class="objet${change ? ' change' : ''}">
      <div class="objet-tete"><span class="slot">${SLOT[k]}${change ? ` <span class="marque-change" title="Différent dans le stuff ${nomAutre}">◆</span>` : ''}</span><span class="muted num">niv. ${o ? o.niveau : '?'}</span></div>
      <div class="objet-corps"${o ? ` data-objet="${echap(n)}" tabindex="0"` : ""}>${spriteObjet(o && o.img, 56)}<div class="objet-texte">
      <a class="objet-nom" href="https://dofusdb.fr/fr/database/item/${o ? o.id : ''}" target="_blank" rel="noopener">${echap(n)}</a>
      <span class="muted" style="font-size:12.5px">${o ? echap(o.type) : ''}${o && o.panoplie ? ` · <span class="tag-pano">${echap(o.panoplie.replace(/^Panoplie (de la |de l'|des |du |de |d')?/, ''))}</span>` : ''}</span>
      ${change ? `<span class="muted" style="font-size:12.5px">${nomAutre} : ${echap(remplace[k])}</span>` : ''}
      </div></div>
      ${o ? `<details class="effets"><summary>Effets au jet max</summary><ul>${o.effets.map((e) => `<li class="${e.startsWith('-') ? 'malus' : ''}">${echap(e)}</li>`).join('')}</ul></details>` : ''}
    </article>`;
  };
  const slots = Object.keys(st.objets);
  $('equipement').innerHTML = slots.filter((k) => !k.startsWith('dofus')).map(carte).join('');
  $('dofus').innerHTML = slots.filter((k) => k.startsWith('dofus')).map(carte).join('');
  const pts = Object.entries(st.points).filter(([, v]) => v).map(([k, v]) => `${v} en ${CARAC[k]}`).join(', ');
  $('caracs').innerHTML = [
    `<li><b>Points :</b> ${pts}, plus les parchemins 100 partout</li>`,
    `<li><b>Force</b> ${nf(s.fo)} · <b>Intelligence</b> ${nf(s.int)} · <b>Chance</b> ${nf(s.cha)} · <b>Agilité</b> ${nf(s.agi)}</li>`,
    `<li><b>Dommages</b> : Terre ${s.doT}, Feu ${s.doF}, Eau ${s.doE}, Air ${s.doA}, Neutre ${s.doN}</li>`,
    rp ? `<li><b>Résistances %</b> : ${NOMS_RES.map(([k, n]) => `${n} <span class="${rp[k] < 0 ? 'malus' : ''}">${pct(rp[k])}</span>`).join(' · ')} ; moyenne ${pct(rp.moyenne)}, minimum ${pct(rp.min)}</li>` : '',
    `<li><b>Critique</b> ${s.crit} %, <b>Do crit</b> ${s.doCrit}, <b>dommages aux sorts</b> +${s.sorts} %</li>`,
    st.ecartElements && st.ecartElements.includes('/') ? `<li><b>Équilibre entre éléments</b> : ${echap(st.ecartElements)}</li>` : '',
  ].join('');
  $('panoplies').innerHTML = st.panoplies.length ? st.panoplies.map((p) => {
    const [, nom, nb] = /^(.*) (\d+)$/.exec(p), b = OBJ.panoplies[nom]?.bonus[nb] || [];
    return `<div><b>${echap(nom)}</b> <span class="muted">(${nb} objets)</span><div class="muted" style="font-size:13.5px">${b.map(echap).join(' · ') || 'aucun bonus'}</div></div>`;
  }).join('') : '<p class="muted" style="margin:0">Aucune panoplie active.</p>';
}

init().catch((e) => { $('titre').textContent = e.message; });
