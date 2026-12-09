/**
 * Étape 2 : l'enquête. L'image entière s'affiche ; l'enfant touche les objets.
 * - groupe data-a : intrus trouvé (cercle rouge + explication)
 * - groupe data-d : leurre (« ça existait déjà » + explication)
 */
import { NS } from '../art/kit';
import type { Level } from '../types';
import { chime, tone } from './sound';

export interface InvestigateHooks {
  onFound: (k: number, left: number) => void;
  onAgain: (k: number) => void;
  onDecoy: (k: number) => void;
  onMiss: () => void;
}

export function mountInvestigation(host: HTMLElement, lv: Level, level: number, hooks: InvestigateHooks) {
  host.innerHTML = lv.full!;
  const svg = host.querySelector('svg')!;
  // Zones de clic un peu plus grandes que les objets (plus petites au niveau 2).
  svg.querySelectorAll<SVGGElement>('[data-a],[data-d]').forEach((g) => {
    const b = g.getBBox();
    const p = g.hasAttribute('data-a') ? (level ? 7 : 9) : 3;
    const r = document.createElementNS(NS, 'rect');
    r.setAttribute('x', String(b.x - p));
    r.setAttribute('y', String(b.y - p));
    r.setAttribute('width', String(b.width + 2 * p));
    r.setAttribute('height', String(b.height + 2 * p));
    r.setAttribute('fill', 'transparent');
    g.insertBefore(r, g.firstChild);
  });
  const marks = document.createElementNS(NS, 'g');
  marks.setAttribute('pointer-events', 'none');
  svg.appendChild(marks);

  const found = new Set<number>();

  function ring(g: SVGGElement, cls: string, extra = 0) {
    const b = g.getBBox();
    const pad = g.hasAttribute('data-a') ? -2 : -6;
    const e = document.createElementNS(NS, 'ellipse');
    e.setAttribute('cx', String(b.x + b.width / 2));
    e.setAttribute('cy', String(b.y + b.height / 2));
    e.setAttribute('rx', String(Math.max(14, b.width / 2 + 6 + extra + pad)));
    e.setAttribute('ry', String(Math.max(14, b.height / 2 + 6 + extra + pad)));
    e.setAttribute('class', 'ring ' + cls);
    marks.appendChild(e);
    return e;
  }

  svg.addEventListener('click', (e) => {
    const g = (e.target as Element).closest('[data-a],[data-d]') as SVGGElement | null;
    if (!g) { tone(220, 0.1, 'triangle', 0.08); hooks.onMiss(); return; }
    if (g.hasAttribute('data-a')) {
      const k = +g.dataset.a!;
      if (found.has(k)) { hooks.onAgain(k); return; }
      found.add(k);
      ring(g, '');
      chime();
      hooks.onFound(k, 3 - found.size);
    } else {
      const r = ring(g, 'no');
      setTimeout(() => r.remove(), 1200);
      tone(200, 0.18, 'sawtooth', 0.06);
      hooks.onDecoy(+g.dataset.d!);
    }
  });

  return {
    found,
    hint() {
      const k = [0, 1, 2].find((i) => !found.has(i));
      if (k === undefined) return false;
      const r = ring(svg.querySelector(`[data-a="${k}"]`)!, 'hint', level ? 55 : 40);
      setTimeout(() => r.remove(), 3100);
      return true;
    },
  };
}
