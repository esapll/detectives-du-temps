/**
 * Étape 1 : le puzzle.
 * Niveau 1 : on échange les pièces (glisser, ou toucher deux pièces).
 * Niveau 2 : en plus, ~40 % des pièces sont à l'envers et se retournent avec le bouton jaune.
 */
import { chime, tone } from './sound';

export interface PuzzleState {
  n: number;
  flips: boolean;
  order: number[];
  flip: boolean[];
  sel: number | null;
  moves: number;
}

export function shuffle(n: number, flips: boolean): PuzzleState {
  const m = n * n;
  let o: number[];
  do {
    o = [...Array(m).keys()];
    for (let i = m - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [o[i], o[j]] = [o[j], o[i]];
    }
  } while (o.filter((p, i) => p === i).length > 1);
  const flip = o.map(() => false);
  if (flips) {
    [...Array(m).keys()].sort(() => Math.random() - 0.5).slice(0, Math.round(m * 0.4)).forEach((p) => (flip[p] = true));
  }
  return { n, flips, order: o, flip, sel: null, moves: 0 };
}

const ROT = '<svg viewBox="0 0 24 24" fill="none" stroke="#2a1a00" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg>';

export function mountPuzzle(board: HTMLElement, st: PuzzleState, onChange: (left: number) => void, onSolved: () => void) {
  let done = false;
  const isOk = (s: number) => st.order[s] === s && !st.flip[st.order[s]];
  const left = () => st.order.filter((_, s) => !isOk(s)).length;

  // Les pièces sont créées une seule fois ; ensuite on ne change que ce qui bouge
  // (reconstruire tout le plateau à chaque toucher saccade sur tablette).
  let tiles: HTMLElement[] = [];
  function build() {
    const n = st.n;
    board.style.gridTemplateColumns = `repeat(${n},minmax(0,1fr))`;
    board.innerHTML = st.order.map((_, s) => `<div class="tile" data-s="${s}"><div class="pic" style="background-size:${n * 100}% ${n * 100}%"></div></div>`).join('');
    tiles = [...board.querySelectorAll<HTMLElement>('.tile')];
  }

  function render() {
    const n = st.n;
    if (tiles.length !== st.order.length || !tiles[0]?.isConnected) build();
    st.order.forEach((p, s) => {
      const t = tiles[s], pic = t.firstElementChild as HTMLElement, ok = isOk(s);
      const r = Math.floor(p / n), c = p % n;
      const pos = `${(c / (n - 1)) * 100}% ${(r / (n - 1)) * 100}%`;
      if (pic.dataset.p !== String(p)) {
        // nouvelle pièce dans cette case : pas d'animation de retournement parasite
        pic.style.transition = 'none';
        pic.style.backgroundPosition = pos;
        pic.dataset.p = String(p);
        pic.classList.toggle('f', st.flip[p]);
        void pic.offsetWidth;
        pic.style.transition = '';
      } else pic.classList.toggle('f', st.flip[p]);
      t.classList.toggle('ok', ok);
      t.classList.toggle('sel', st.sel === s);
      const want = st.flips && st.sel === s && !ok;
      const rb = t.querySelector('.rot');
      if (want && !rb) t.insertAdjacentHTML('beforeend', `<button class="rot" aria-label="Retourner la pièce">${ROT}</button>`);
      else if (!want && rb) rb.remove();
    });
    onChange(left());
  }

  function check(changed: number[]) {
    const good = changed.filter(isOk);
    render();
    if (good.length) {
      chime();
      good.forEach((s) => { const t = tiles[s]; t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop'); });
    } else tone(330, 0.08, 'triangle', 0.1);
    if (!left() && !done) { done = true; setTimeout(onSolved, 450); }
  }
  const swap = (a: number, b: number) => { [st.order[a], st.order[b]] = [st.order[b], st.order[a]]; st.sel = null; st.moves++; check([a, b]); };
  const turn = (s: number) => { const p = st.order[s]; st.flip[p] = !st.flip[p]; st.moves++; if (isOk(s)) st.sel = null; check([s]); };

  let drag: { t: HTMLElement; s: number; x: number; y: number; dx: number; dy: number; raf: number; moved: boolean } | null = null;
  const ac = new AbortController();
  const opt = { signal: ac.signal };

  board.addEventListener('pointerdown', (e) => {
    const target = e.target as HTMLElement;
    const rb = target.closest('.rot') as HTMLElement | null;
    if (rb) { e.preventDefault(); turn(+rb.parentElement!.dataset.s!); return; }
    const t = target.closest('.tile') as HTMLElement | null;
    if (!t || t.classList.contains('ok')) return;
    e.preventDefault();
    drag = { t, s: +t.dataset.s!, x: e.clientX, y: e.clientY, dx: 0, dy: 0, raf: 0, moved: false };
    try { t.setPointerCapture(e.pointerId); } catch { /* rien */ }
  }, opt);
  board.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) > 8) { drag.moved = true; drag.t.classList.add('drag'); }
    if (drag.moved && !drag.raf) {
      drag.raf = requestAnimationFrame(() => {
        if (!drag) return;
        drag.raf = 0;
        drag.t.style.transform = `translate3d(${drag.dx}px,${drag.dy}px,0) scale(1.04)`;
      });
    }
    drag.dx = dx; drag.dy = dy;
  }, opt);
  board.addEventListener('pointerup', (e) => {
    if (!drag) return;
    const d = drag; drag = null;
    cancelAnimationFrame(d.raf);
    if (d.moved) {
      const u = document.elementFromPoint(e.clientX, e.clientY)?.closest('.tile') as HTMLElement | null;
      d.t.style.transition = 'none'; d.t.style.transform = ''; d.t.classList.remove('drag');
      void d.t.offsetWidth; d.t.style.transition = '';
      if (u && u !== d.t && !u.classList.contains('ok')) swap(d.s, +u.dataset.s!); else render();
      return;
    }
    if (st.sel === null) { st.sel = d.s; tone(440, 0.06); render(); }
    else if (st.sel === d.s) { st.sel = null; render(); }
    else swap(st.sel, d.s);
  }, opt);
  board.addEventListener('pointercancel', () => {
    if (drag) { cancelAnimationFrame(drag.raf); drag.t.style.transform = ''; drag.t.classList.remove('drag'); drag = null; }
  }, opt);
  board.addEventListener('keydown', (e) => {
    const rb = (e.target as HTMLElement).closest('.rot') as HTMLElement | null;
    if (rb && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); turn(+rb.parentElement!.dataset.s!); }
  }, opt);

  render();
  return { render, destroy: () => ac.abort() };
}
