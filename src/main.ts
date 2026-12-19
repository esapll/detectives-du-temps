import './styles.css';
import { finish } from './art/kit';
import { THEMES } from './scenes';
import type { Level, Theme } from './types';
import { fanfare, hush, say, voice } from './game/sound';
import { getStars, isNew, migrate, nextScene, saveStars, score, starStr } from './game/stars';
import { mountPuzzle, shuffle } from './game/puzzle';
import { mountInvestigation } from './game/investigate';

// Prépare chaque scène : SVG final + version image pour les pièces du puzzle.
THEMES.forEach((t) => [...t.L, ...t.V].forEach((l) => {
  l.full = finish(l.svg);
  l.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(l.full)}`;
  l.url = `url("${l.src}")`;
}));
migrate(THEMES.map((t) => t.id));

const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T;

const G = {
  n: 3,
  i: 0,
  l: 0,
  t: null as Theme | null,
  lv: null as Level | null,
  errs: 0,
  hints: 0,
  puzzle: null as null | { destroy(): void },
  inv: null as null | ReturnType<typeof mountInvestigation>,
};

function bubble(title: string, txt: string, cls = '') {
  const b = $('#bubble');
  b.className = 'card bubble ' + cls;
  b.innerHTML = '';
  const h = document.createElement('b');
  h.textContent = title;
  b.append(h, document.createTextNode(txt));
  say(title + ' ' + txt);
}

function home() {
  G.puzzle?.destroy();
  // Chaque niveau montre ses deux scènes en vignettes : on touche celle qu'on veut jouer.
  $('#themes').innerHTML = THEMES.map((t, i) =>
    `<div class="th"><div class="tx"><h3>${t.name}</h3><small>${t.era}</small><div class="lv">${[0, 1].map((l) =>
      `<div class="lvr"><span>Niveau ${l + 1}<span class="stars">${starStr(getStars(t.id, l))}</span></span><div class="sc">${([1, 0] as const).map((v) => {
        const lv = (v ? t.V : t.L)[l];
        const name = `${t.name}, niveau ${l + 1}${lv.title ? ', ' + lv.title : ''}`;
        return `<button data-i="${i}" data-l="${l}" data-v="${v}" aria-label="${name}" style='background-image:${lv.url}'>${v && isNew(t.id, l, v) ? '<b class="new">Nouveau</b>' : ''}</button>`;
      }).join('')}</div></div>`).join('')}</div></div></div>`).join('');
  $('#home').hidden = false;
  $('#game').hidden = true;
  $('#ov').hidden = true;
  hush();
}

function start(i: number, l: number, v?: 0 | 1) {
  G.i = i; G.l = l; G.t = THEMES[i];
  // Deux scènes par niveau : on alterne pour qu'en rejouant, les intrus ne soient pas déjà connus.
  G.lv = nextScene(G.t.id, l, v) ? G.t.V[l] : G.t.L[l];
  const t = G.t, lv = G.lv;
  $('#home').hidden = true; $('#game').hidden = false; $('#ov').hidden = true;
  $('#gname').textContent = t.name + (lv.title ? ' · ' + lv.title : '');
  $('#gera').textContent = `${t.era} · Niveau ${l + 1}`;
  $('#st1').className = 'on'; $('#st2').className = '';
  $('#pz').hidden = false; $('#fd').hidden = true; $('#model').hidden = true;
  $('#peek').textContent = 'Voir le modèle';
  $<HTMLImageElement>('#modelimg').src = lv.src!;
  $('#scene').hidden = true; $('#scene').innerHTML = '';
  const board = $('#board');
  board.hidden = false; board.classList.remove('done');
  board.style.setProperty('--img', lv.url!);
  bitmap(lv, board).then((u) => { if (G.lv === lv && u) board.style.setProperty('--img', `url("${u}")`); });
  newPuzzle();
  bubble('Étape 1 : le puzzle', l
    ? "Attention, certaines pièces sont à l'envers ! Touche une pièce, puis le bouton jaune pour la retourner. Glisse les pièces pour les échanger."
    : 'Remets les pièces à leur place. Glisse une pièce sur une autre, ou touche deux pièces pour les échanger.');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Les pièces du puzzle affichent toutes la même scène, agrandie. En SVG (grain, ombres…),
 * le navigateur doit la redessiner dans chaque pièce à chaque toucher : c'est lent sur tablette.
 * On la transforme donc une fois pour toutes en image ordinaire, à la taille du plateau.
 */
const bitmaps = new Map<Level, Map<number, Promise<string | null>>>();
function bitmap(lv: Level, board: HTMLElement): Promise<string | null> {
  const W = Math.min(2400, Math.round((board.clientWidth || 600) * (window.devicePixelRatio || 1)));
  const H = Math.round((W * 3) / 4);
  const byW = bitmaps.get(lv) ?? new Map<number, Promise<string | null>>();
  bitmaps.set(lv, byW);
  let p = byW.get(W);
  if (!p) {
    p = new Promise<string | null>((res) => {
      const img = new Image();
      img.onload = () => {
        try {
          const cv = document.createElement('canvas');
          cv.width = W; cv.height = H;
          cv.getContext('2d')!.drawImage(img, 0, 0, W, H);
          cv.toBlob((b) => res(b ? URL.createObjectURL(b) : null), 'image/jpeg', 0.92);
        } catch { res(null); }
      };
      img.onerror = () => res(null);
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(lv.full!.replace('<svg ', `<svg width="${W}" height="${H}" `))}`;
    });
    byW.set(W, p);
  }
  return p;
}

function newPuzzle() {
  G.puzzle?.destroy();
  const st = shuffle(G.n, G.l === 1);
  G.puzzle = mountPuzzle($('#board'), st, (left) => {
    $('#moves').textContent = left ? `${left} pièce${left > 1 ? 's' : ''} à placer · ${st.moves} coup${st.moves > 1 ? 's' : ''}` : '';
  }, solved);
}

function solved() {
  $('#board').classList.add('done');
  fanfare();
  bubble('Bravo, le puzzle est fini !',
    `Maintenant, l'enquête : trouve les 3 objets qui n'existaient pas ${G.t!.when}.${G.l ? ' Ils sont bien cachés : regarde partout, même tout petit !' : ''}`, 'good');
  setTimeout(investigate, 1100);
}

function investigate() {
  const lv = G.lv!;
  G.errs = 0; G.hints = 0;
  $('#st1').className = ''; $('#st2').className = 'on';
  $('#pz').hidden = true; $('#fd').hidden = false;
  $('#board').hidden = true;
  const sc = $('#scene'); sc.hidden = false;
  G.inv = mountInvestigation(sc, lv, G.l, {
    onFound(k, left) {
      bubble(left ? `Trouvé ! Encore ${left}.` : 'Les 3 intrus sont trouvés !', lv.a[k].t, 'good');
      slots();
      if (!left) setTimeout(win, 2800);
    },
    onAgain(k) { bubble(lv.a[k].n, ' : déjà trouvé ! ' + lv.a[k].t, 'good'); },
    onDecoy(k) { G.errs++; bubble('Non, ça existait déjà !', lv.d[k], 'bad'); slots(); },
    onMiss() { /* rien : un petit son suffit */ },
  });
  slots();
}

function slots() {
  const lv = G.lv!, found = G.inv?.found || new Set<number>();
  $('#slots').innerHTML = lv.a.map((a, i) => `<div class="slot${found.has(i) ? ' got' : ''}">${found.has(i) ? a.n : '?'}</div>`).join('');
  const p: string[] = [];
  if (G.errs) p.push(`${G.errs} erreur${G.errs > 1 ? 's' : ''}`);
  if (G.hints) p.push(`${G.hints} indice${G.hints > 1 ? 's' : ''}`);
  $('#tries').textContent = p.join(' · ');
}

function win() {
  const k = score(G.hints, G.errs);
  saveStars(G.t!.id, G.l, k);
  fanfare();
  $('#ws').innerHTML = starStr(k);
  $('#wp').textContent = k === 3 ? 'Enquête parfaite ! Tu es un vrai détective du temps.'
    : k === 2 ? 'Très belle enquête ! Essaie sans indice pour gagner 3 étoiles.'
    : "Enquête réussie ! Rejoue pour gagner plus d'étoiles.";
  $('#wnext').textContent = G.l === 0 ? 'Niveau 2' : G.i < THEMES.length - 1 ? 'Époque suivante' : 'Recommencer au début';
  $('#ov').hidden = false;
  say('Bravo détective ! ' + $('#wp').textContent);
}

/* ---------- Événements ---------- */
$('#themes').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest('button[data-l]') as HTMLElement | null;
  if (b) start(+b.dataset.i!, +b.dataset.l!, b.dataset.v === '0' ? 0 : 1);
});
document.querySelectorAll<HTMLButtonElement>('.lvl button').forEach((b) => b.addEventListener('click', () => {
  G.n = +b.dataset.n!;
  document.querySelectorAll('.lvl button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
}));
$('#peek').addEventListener('click', () => {
  const m = $('#model'); m.hidden = !m.hidden;
  $('#peek').textContent = m.hidden ? 'Voir le modèle' : 'Cacher le modèle';
});
$('#reshuf').addEventListener('click', newPuzzle);
$('#hint').addEventListener('click', () => {
  if (G.inv?.hint()) {
    G.hints++;
    bubble('Un indice !', 'Regarde bien dans le cercle jaune : un objet moderne se cache par là.');
    slots();
  }
});
$('#again').addEventListener('click', () => say(voice.last || $('#bubble').textContent || '', true));
$('#voice').addEventListener('click', () => {
  voice.on = !voice.on;
  $('#voice').setAttribute('aria-pressed', String(voice.on));
  $('#voice').textContent = 'Voix : ' + (voice.on ? 'oui' : 'non');
  if (!voice.on) hush();
});
$('#wnext').addEventListener('click', () => (G.l === 0 ? start(G.i, 1) : start((G.i + 1) % THEMES.length, 0)));
$('#whome').addEventListener('click', home);
$('#back').addEventListener('click', home);
try { speechSynthesis.getVoices(); } catch { /* rien */ }

// Accès de test (e2e) : expose les données sans toucher au jeu.
(window as any).__detectives = { THEMES };

home();
