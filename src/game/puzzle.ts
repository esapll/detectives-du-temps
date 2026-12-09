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

  function render() {
    const n = st.n;
    board.style.gridTemplateColumns = `repeat(${n},minmax(0,1fr))`;
    board.innerHTML = st.order.map((p, s) => {
      const r = Math.floor(p / n), c = p % n, ok = isOk(s);
      return `<div class="tile${ok ? ' ok' : ''}${st.sel === s ? ' sel' : ''}" data-s="${s}"><div class="pic${st.flip[p] ? ' f' : ''}" style="background-size:${n * 100}% ${n * 100}%;background-position:${(c / (n - 1)) * 100}% ${(r / (n - 1)) * 100}%"></div>${st.flips && st.sel === s && !ok ? `<button class="rot" aria-label="Retourner la pièce">${ROT}</button>` : ''}</div>`;
    }).join('');
    onChange(left());
  }

  function check(changed: number[]) {
    const good = changed.filter(isOk);
    render();
    if (good.length) {
      chime();
      good.forEach((s) => board.querySelector(`.tile[data-s="${s}"]`)?.classList.add('pop'));
    } else tone(330, 0.08, 'triangle', 0.1);
    if (!left() && !done) { done = true; setTimeout(onSolved, 450); }
  }
  const swap = (a: number, b: number) => { [st.order[a], st.order[b]] = [st.order[b], st.order[a]]; st.sel = null; st.moves++; check([a, b]); };
  const turn = (s: number) => { const p = st.order[s]; st.flip[p] = !st.flip[p]; st.moves++; if (isOk(s)) st.sel = null; check([s]); };

  let drag: { t: HTMLElement; s: number; x: number; y: number; moved: boolean } | null = null;
  const ac = new AbortController();
  const opt = { signal: ac.signal };

  board.addEventListener('pointerdown', (e) => {
    const target = e.target as HTMLElement;
    const rb = target.closest('.rot') as HTMLElement | null;
    if (rb) { e.preventDefault(); turn(+rb.parentElement!.dataset.s!); return; }
    const t = target.closest('.tile') as HTMLElement | null;
    if (!t || t.classList.contains('ok')) return;
    e.preventDefault();
    drag = { t, s: +t.dataset.s!, x: e.clientX, y: e.clientY, moved: false };
    try { t.setPointerCapture(e.pointerId); } catch { /* rien */ }
  }, opt);
  board.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) > 8) { drag.moved = true; drag.t.classList.add('drag'); }
    if (drag.moved) drag.t.style.transform = `translate(${dx}px,${dy}px) scale(1.04)`;
  }, opt);
  board.addEventListener('pointerup', (e) => {
    if (!drag) return;
    const d = drag; drag = null;
    if (d.moved) {
      const u = document.elementFromPoint(e.clientX, e.clientY)?.closest('.tile') as HTMLElement | null;
      d.t.style.transform = ''; d.t.classList.remove('drag');
      if (u && u !== d.t && !u.classList.contains('ok')) swap(d.s, +u.dataset.s!); else render();
      return;
    }
    if (st.sel === null) { st.sel = d.s; tone(440, 0.06); render(); }
    else if (st.sel === d.s) { st.sel = null; render(); }
    else swap(st.sel, d.s);
  }, opt);
  board.addEventListener('pointercancel', () => {
    if (drag) { drag.t.style.transform = ''; drag.t.classList.remove('drag'); drag = null; }
  }, opt);
  board.addEventListener('keydown', (e) => {
    const rb = (e.target as HTMLElement).closest('.rot') as HTMLElement | null;
    if (rb && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); turn(+rb.parentElement!.dataset.s!); }
  }, opt);

  render();
  return { render, destroy: () => ac.abort() };
}
