import { describe, expect, it } from 'vitest';
import { THEMES } from '../src/scenes';

const count = (svg: string, attr: 'a' | 'd', k: number) =>
  (svg.match(new RegExp(`<g data-${attr}="${k}"`, 'g')) || []).length;

describe('scènes', () => {
  it('les identifiants d’époque sont uniques', () => {
    const ids = THEMES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('chaque niveau a deux scènes différentes', () => {
    for (const t of THEMES) {
      expect(t.V, t.id).toHaveLength(2);
      [0, 1].forEach((l) => expect(t.V[l].svg, `${t.id} niveau ${l + 1}`).not.toBe(t.L[l].svg));
    }
  });

  for (const t of THEMES) {
    [...t.L, ...t.V].forEach((lv, j) => {
      const l = j % 2;
      describe(`${t.name} · niveau ${l + 1} · scène ${j < 2 ? 1 : 2}`, () => {
        it('a exactement 3 intrus, chacun dessiné une fois', () => {
          expect(lv.a).toHaveLength(3);
          [0, 1, 2].forEach((k) => expect(count(lv.svg, 'a', k)).toBe(1));
          expect(count(lv.svg, 'a', 3)).toBe(0);
        });
        it('chaque leurre a son explication et inversement', () => {
          lv.d.forEach((_, k) => expect(count(lv.svg, 'd', k), `leurre ${k}`).toBe(1));
          expect(count(lv.svg, 'd', lv.d.length)).toBe(0);
        });
        it('les textes ne sont pas vides', () => {
          lv.a.forEach((a) => { expect(a.n.length).toBeGreaterThan(1); expect(a.t.length).toBeGreaterThan(20); });
          lv.d.forEach((d) => expect(d.length).toBeGreaterThan(20));
        });
      });
    });
  }
});
